import axios from "axios";
import { getAccessToken } from "./auth";

const LOG_URL = "/api/evaluation-service/logs";

const VALID_STACKS = ["frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_PACKAGES = ["api", "component", "hook", "page", "state", "style"];

export const Log = async (stack, level, pkg, message) => {
  try {

    if (!VALID_STACKS.includes(stack))
      throw new Error(`Invalid stack: ${stack}`);
    if (!VALID_LEVELS.includes(level))
      throw new Error(`Invalid level: ${level}`);
    if (!VALID_PACKAGES.includes(pkg))
      throw new Error(`Invalid package: ${pkg}`);

    const token = getAccessToken();
    if (!token) {
      console.warn(
        "Logger: No access token available. Call authenticate() first.",
      );
      return;
    }

    const payload = {
      stack,
      level,
      package: pkg,
      message,
    };

    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    axios.post(LOG_URL, payload, { headers }).catch((err) => {
      console.error("Logger API request failed:", err.message);
    });
  } catch (error) {
    console.error("Logger validation error:", error.message);
  }
};
