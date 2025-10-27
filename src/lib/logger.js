const levels = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const enabled = (import.meta.env.VITE_ENABLE_LOGGING ?? 'true') === 'true';

function format(scope, level, message, meta) {
  const ts = new Date().toISOString();
  const base = `[${ts}] [${scope}] ${level.toUpperCase()}: ${message}`;
  return meta ? `${base} ${JSON.stringify(meta)}` : base;
}

export const logger = {
  log(scope, level, message, meta) {
    if (!enabled) return;
    const text = format(scope, level, message, meta);
    switch (level) {
      case 'debug':
        console.debug(text);
        break;
      case 'info':
        console.info(text);
        break;
      case 'warn':
        console.warn(text);
        break;
      case 'error':
        console.error(text);
        break;
      default:
        console.log(text);
    }
  },
  debug(scope, message, meta) {
    this.log(scope, 'debug', message, meta);
  },
  info(scope, message, meta) {
    this.log(scope, 'info', message, meta);
  },
  warn(scope, message, meta) {
    this.log(scope, 'warn', message, meta);
  },
  error(scope, message, meta) {
    this.log(scope, 'error', message, meta);
  },
  levels,
};