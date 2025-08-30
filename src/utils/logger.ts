/**
 * Logger Utility
 *
 * This module provides a configured logger instance for the application.
 * It uses the pino library for logging and configures a pretty-printed output stream.
 */
import pino from 'pino';
import pretty from 'pino-pretty';

/**
 * Configures the logging stream with pretty-printed output.
 * @type {Object}
 */
const stream = pretty({
  colorize: true,
  translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
  ignore: 'pid,hostname',
});

/**
 * Configured logger instance for the application.
 * @type {pino.Logger}
 */
export const logger = pino(stream);