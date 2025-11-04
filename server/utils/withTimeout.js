const HttpError = require('./httpError');

async function withTimeout(task, { timeoutMs, timeoutMessage, metadata } = {}) {
  const controller = new AbortController();
  let timedOut = false;
  let timer = null;

  if (Number.isFinite(timeoutMs) && timeoutMs > 0) {
    timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
  }

  try {
    const result = await task(controller);
    return result;
  } catch (error) {
    if (timedOut || error?.name === 'AbortError') {
      throw new HttpError(504, timeoutMessage || 'Upstream request timed out', {
        timeoutMs,
        ...(metadata || {}),
      });
    }
    throw error;
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

module.exports = withTimeout;
