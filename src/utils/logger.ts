import fs from "fs";
import path from "path";

interface methodParams{
  level: string;
  message: string;
  data?: any;
}


class Logger {
  private logDir: string;

  constructor() {
    this.logDir = path.join(process.cwd(), "logs");
    this.ensureLogDirectoryExists();
  }

  ensureLogDirectoryExists() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  getLogFilePath() {
    const date = new Date();
    // Changed format to YYYY-MM-DD
    const fileName = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}.json`;
    return path.join(this.logDir, fileName);
  }

  createLogObject({level, message, data = null}: methodParams) {
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" });
    const logObject: { timestamp: string; level: string; message: string; data?: any } = {
      timestamp,
      level,
      message,
    };

    if (data !== null && data !== undefined) {
      logObject.data = data;
    }

    return logObject;
  }

  writeLog({level, message, data = null}: methodParams) {
    try {
      const logFilePath = this.getLogFilePath();
      const logObject = this.createLogObject({ level, message, data });

      // Read existing logs or create empty array
      let logs = [];
      if (fs.existsSync(logFilePath)) {
        try {
          const fileContent = fs.readFileSync(logFilePath, "utf8");
          if (fileContent.trim()) {
            logs = JSON.parse(fileContent);
          }
        } catch (parseError) {
          console.error("Error parsing existing log file, creating new array:", parseError);
          logs = [];
        }
      }

      // Add new log object
      logs.push(logObject);

      // Write back to file
      fs.writeFileSync(logFilePath, JSON.stringify(logs, null, 2));

      // Also log to console in development
      if (process.env.NODE_ENV === "development") {
        const formattedMessage = `[${logObject.timestamp}] [${logObject.level}] ${logObject.message}`;
        console.log(logObject.data ? `${formattedMessage}\n${JSON.stringify(logObject.data, null, 2)}` : formattedMessage);
      }
    } catch (error) {
      console.error("Error writing to log file:", error);
    }
  }

  info({message, data = null}: {message: string, data?: any}) {
    this.writeLog({level: "INFO", message, data});
  }

  warn({message, data = null}: {message: string, data?: any}) {
    this.writeLog({level: "WARN", message, data});
  }

  error({message, data = null}: {message: string, data?: any}) {
    this.writeLog({level: "ERROR", message, data});
  }

  transaction({message, data = null}: {message: string, data?: any}) {
    this.writeLog({level: "TRANSACTION", message, data});
  }
}

// Create a singleton instance
const logger = new Logger();
export default logger;
