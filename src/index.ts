import log from "./services/logService";

function firstLog() {
  try {
    log.info('Application started');
    log.info("This is an info message", { additional: "data" });
    log.warn("This is a warning message");
    log.transaction("User purchased item", { itemId: Math.random() * 1000, amount: Math.random() * 100 });
    throw new Error("Something went wrong");
  } catch (error) {
    log.error("Tracing execution flow",  error );
  }
}

function secondLog() { 
  try {
    throw new Error("Another unexpected error");
  } catch (error) {
    log.debug("An unexpected error occurred", error);
  }
}

function thirdLog() { 
  try {
    throw new Error("Another unexpected error");
  } catch (error) {
    log.trace("An unexpected error occurred", error);
  }
}

function fourthLog() { 
  try {
    throw new Error("A fatal error");
  } catch (error) {
    console.log(error)
    log.fatal("A fatal error occurred, shutting down", error);
  }
}

firstLog();
// secondLog();
// thirdLog();
// fourthLog();