import log from "./services/logService";

try {
  log.info("This is an info message", { additional: "data" });
  log.warn("This is a warning message");
  log.transaction("User purchased item", { itemId: 123, amount: 49.99 });
  throw new Error("Something went wrong");
} catch (error) {
  log.error("An unexpected error occurred", error);
}