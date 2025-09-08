export const loggingMiddleware = (action, state) => {
  window.__customLogs = window.__customLogs || [];
  window.__customLogs.push({
    timestamp: new Date().toISOString(),
    action,
    stateSnapshot: JSON.parse(JSON.stringify(state))
  });
};
