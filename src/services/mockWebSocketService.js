// filepath: c:\Users\qxz3g6k\Desktop\repos\vuka-app\src\services\mockWebSocketService.js
// A tiny mock WebSocket-like service for local dev that emits events periodically.
// Usage: const ws = connectMockWebSocket(handler); ws.close();

const defaultSample = [
  { type: 'activity', text: 'Community cleanup started at Riverside Park', time: 'Just now' },
  { type: 'activity', text: '10 volunteers joined the food drive', time: '2m' },
  { type: 'task', text: 'New task: Tree planting in Zone 4', time: '5m', meta: { taskId: 'tree-plant-4' } },
  { type: 'fund', text: 'Fundraiser reached 75% of goal', time: '10m' },
  { type: 'activity', text: 'Local shelter needs blankets', time: '12m' },
];

export function connectMockWebSocket(onMessage) {
  let closed = false;
  let index = 0;
  const intervalMs = 4000;

  // Immediately send a few initial messages
  const initial = defaultSample.slice(0, 3).map((s, i) => ({ ...s, id: Date.now() + i }));
  setTimeout(() => {
    if (!closed && typeof onMessage === 'function') {
      onMessage({ data: JSON.stringify({ initial, type: 'batch' }) });
    }
  }, 200);

  const interval = setInterval(() => {
    if (closed) return;
    const item = defaultSample[index % defaultSample.length];
    const payload = { ...item, id: Date.now() };
    if (typeof onMessage === 'function') {
      onMessage({ data: JSON.stringify(payload) });
    }
    index += 1;
  }, intervalMs);

  return {
    close() {
      closed = true;
      clearInterval(interval);
    },
    send(msg) {
      // Echo back after a short delay to simulate server ack
      setTimeout(() => {
        if (!closed && typeof onMessage === 'function') {
          onMessage({ data: JSON.stringify({ echo: msg, id: Date.now() }) });
        }
      }, 300);
    }
  };
}

