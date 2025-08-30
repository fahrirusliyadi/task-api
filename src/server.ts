/**
 * Server configuration.
 * @module server
 */
import app from './app';
import { logger } from './utils/logger';

/**
 * Port number for the server.
 * @type {number}
 */
const port = 3000;

/**
 * Start the server and listen on the specified port.
 */
app.listen(port, () => {
  logger.info(`Server is running on http://localhost:${port}`);
});