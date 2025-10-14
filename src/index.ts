import logger from "./utils/logger";

logger.info({ message: "Logger initialized", data: { user: "admin" } });
logger.warn({ message: "This is a warning message", data: { user: "admin" } });
logger.error({ message: "This is an error message", data: { errorCode: 123, user: "admin" } });
logger.transaction({ message: "Transaction completed", data: { transactionId: "abc-123", user: "admin" } });