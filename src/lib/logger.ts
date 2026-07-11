export function logInfo(message: string, data?: unknown) {
  if (process.env.NODE_ENV !== 'test') {
    console.info(`[INFO] ${message}`, data ?? '');
  }
}

export function logError(message: string, error?: unknown) {
  if (process.env.NODE_ENV !== 'test') {
    console.error(`[ERROR] ${message}`, error ?? '');
  }
}
