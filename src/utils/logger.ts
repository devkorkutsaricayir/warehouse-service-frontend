type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: unknown;
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 100;

  private formatMessage(level: LogLevel, message: string, data?: unknown): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      data,
    };
  }

  private addLog(entry: LogEntry): void {
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Console output (can be disabled in production)
    if (import.meta.env.DEV) {
      const consoleMethod = entry.level === 'error' ? 'error' : entry.level === 'warn' ? 'warn' : 'log';
      console[consoleMethod](`[${entry.level.toUpperCase()}] ${entry.message}`, entry.data || '');
    }
  }

  info(message: string, data?: unknown): void {
    this.addLog(this.formatMessage('info', message, data));
  }

  warn(message: string, data?: unknown): void {
    this.addLog(this.formatMessage('warn', message, data));
  }

  error(message: string, data?: unknown): void {
    this.addLog(this.formatMessage('error', message, data));
  }

  debug(message: string, data?: unknown): void {
    if (import.meta.env.DEV) {
      this.addLog(this.formatMessage('debug', message, data));
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }
}

export const logger = new Logger();
