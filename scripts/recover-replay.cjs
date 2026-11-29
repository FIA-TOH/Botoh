// Usage: node scripts/recover-replay.cjs [inspector-port] [output-directory]
// Reads retained Uint8Array candidates without restarting or pausing the target.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const WebSocket = require('ws');

async function main() {
  const port = Number(process.argv[2] || 9229);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid inspector port');
  const output = path.resolve(process.argv[3] || `recovered-replays-${Date.now()}`);
  const response = await fetch(`http://127.0.0.1:${port}/json/list`);
  if (!response.ok) throw new Error(`Inspector HTTP ${response.status}`);
  const targets = await response.json();
  const target = targets.find(t => t.type === 'node' && t.webSocketDebuggerUrl);
  if (!target) throw new Error('No Node inspector target found');
  console.log(`Inspector target: ${target.title}`);
  const socket = new WebSocket(target.webSocketDebuggerUrl, { maxPayload: 16 * 1024 * 1024 });
  await new Promise((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });
  let sequence = 0;
  const pending = new Map();
  socket.on('message', raw => {
    const message = JSON.parse(raw.toString());
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    clearTimeout(request.timer);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });
  socket.on('error', () => {});
  socket.on('close', () => {
    for (const request of pending.values()) {
      clearTimeout(request.timer);
      request.reject(new Error('Inspector connection closed'));
    }
    pending.clear();
  });
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timed out: ${method}`)); }, 60000);
      pending.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function call(objectId, functionDeclaration, args = [], returnByValue = true) {
    const result = await send('Runtime.callFunctionOn', {
      objectId, functionDeclaration, arguments: args.map(value => ({ value })), returnByValue,
      objectGroup: 'replay-recovery',
    });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result;
  }
  try {
    const prototype = await send('Runtime.evaluate', { expression: 'Uint8Array.prototype', objectGroup: 'replay-recovery' });
    const objects = await send('Runtime.queryObjects', { prototypeObjectId: prototype.result.objectId, objectGroup: 'replay-recovery' });
    const candidates = await call(objects.objects.objectId,
      'function() { return this.filter(x => ArrayBuffer.isView(x) && x.byteLength >= 1024 * 1024); }', [], false);
    const metadata = await call(candidates.objectId,
      'function() { return this.map((x, index) => ({ index, bytes: x.byteLength })); }');
    if (!metadata.value.length) {
      console.log('No retained Uint8Array candidates of at least 1 MiB. Check the process and whether the replay was overwritten.');
      return;
    }
    fs.mkdirSync(output, { recursive: true });
    for (const { index, bytes } of metadata.value) {
      const file = path.join(output, `candidate-${index}-${bytes}.hbr2`);
      const fd = fs.openSync(file, 'wx');
      const hash = crypto.createHash('sha256');
      try {
        for (let offset = 0; offset < bytes; offset += 256 * 1024) {
          const chunk = await call(candidates.objectId,
            'function(i, start) { return Buffer.from(this[i].subarray(start, start + 262144)).toString("base64"); }', [index, offset]);
          const data = Buffer.from(chunk.value, 'base64');
          fs.writeFileSync(fd, data);
          hash.update(data);
        }
      } finally { fs.closeSync(fd); }
      console.log(`Saved ${file} | SHA256 ${hash.digest('hex')}`);
    }
    console.log('Candidates only: verify each file in a replay viewer. Duplicate or unrelated buffers may be present.');
  } finally {
    try { await send('Runtime.releaseObjectGroup', { objectGroup: 'replay-recovery' }); }
    finally { socket.close(); }
  }
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
