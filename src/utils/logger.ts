export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

export interface LogDetails {
  [key: string]: unknown;
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  service_name: string;
  traceId?: string;
  logger_name: string;
  message: string;
  details?: LogDetails;
  stack_trace?: string;
}

const SERVICE_NAME = 'deeply-frontend';
let currentTraceId: string | null = null;

const generateTraceId = (): string => {
  return 'trace_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
};

const formatTimestamp = (): string => {
  return new Date().toISOString();
};

const shouldLog = (level: LogLevel): boolean => {
  const env = import.meta.env.MODE;
  if (env === 'production') {
    return level !== 'DEBUG';
  }
  return true;
};

const createLogEntry = (
  level: LogLevel,
  loggerName: string,
  message: string,
  details?: LogDetails,
  error?: Error
): LogEntry => {
  const entry: LogEntry = {
    timestamp: formatTimestamp(),
    level,
    service_name: SERVICE_NAME,
    logger_name: loggerName,
    message,
  };

  if (currentTraceId) {
    entry.traceId = currentTraceId;
  }

  if (details && Object.keys(details).length > 0) {
    entry.details = details;
  }

  if (error && level === 'ERROR') {
    entry.stack_trace = error.stack;
  }

  return entry;
};

const logToConsole = (entry: LogEntry) => {
  const { level, message, details, stack_trace } = entry;

  const consoleMethod = level === 'ERROR' ? console.error :
                        level === 'WARN' ? console.warn :
                        level === 'DEBUG' ? console.debug :
                        console.log;

  consoleMethod(`[${entry.timestamp}] [${level}] [${entry.logger_name}] ${message}`, details || '');

  if (stack_trace) {
    console.error(stack_trace);
  }
};

export class Logger {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  static setTraceId(traceId: string): void {
    currentTraceId = traceId;
  }

  static generateAndSetTraceId(): string {
    const traceId = generateTraceId();
    currentTraceId = traceId;
    return traceId;
  }

  static clearTraceId(): void {
    currentTraceId = null;
  }

  static getTraceId(): string | null {
    return currentTraceId;
  }

  debug(message: string, details?: LogDetails): void {
    if (!shouldLog('DEBUG')) return;
    const entry = createLogEntry('DEBUG', this.name, message, details);
    logToConsole(entry);
  }

  info(message: string, details?: LogDetails): void {
    if (!shouldLog('INFO')) return;
    const entry = createLogEntry('INFO', this.name, message, details);
    logToConsole(entry);
  }

  warn(message: string, details?: LogDetails, error?: Error): void {
    if (!shouldLog('WARN')) return;
    const entry = createLogEntry('WARN', this.name, message, details, error);
    logToConsole(entry);
  }

  error(message: string, details?: LogDetails, error?: Error): void {
    const entry = createLogEntry('ERROR', this.name, message, details, error);
    logToConsole(entry);
  }

  time<T>(message: string, fn: () => T, details?: LogDetails): T {
    const start = performance.now();
    const traceId = Logger.generateAndSetTraceId();
    
    this.info(`==> ${message}`, { ...details, traceId });

    try {
      const result = fn();
      const duration = Math.round(performance.now() - start);
      this.info(`<== ${message} finished`, { ...details, traceId, success: true, duration_ms: duration });
      return result;
    } catch (error) {
      const duration = Math.round(performance.now() - start);
      this.error(`<== ${message} failed`, { ...details, traceId, success: false, duration_ms: duration }, error as Error);
      throw error;
    } finally {
      Logger.clearTraceId();
    }
  }

  async timeAsync<T>(message: string, fn: () => Promise<T>, details?: LogDetails): Promise<T> {
    const start = performance.now();
    const traceId = Logger.generateAndSetTraceId();
    
    this.info(`==> ${message}`, { ...details, traceId });

    try {
      const result = await fn();
      const duration = Math.round(performance.now() - start);
      this.info(`<== ${message} finished`, { ...details, traceId, success: true, duration_ms: duration });
      return result;
    } catch (error) {
      const duration = Math.round(performance.now() - start);
      this.error(`<== ${message} failed`, { ...details, traceId, success: false, duration_ms: duration }, error as Error);
      throw error;
    } finally {
      Logger.clearTraceId();
    }
  }
}

export const getLogger = (name: string): Logger => {
  return new Logger(name);
};
