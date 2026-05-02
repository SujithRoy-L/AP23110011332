import axios from "axios";

const AUTH_URL = "/api/evaluation-service/auth";

let _accessToken = null;

export const authenticate = async (
  email,
  name,
  rollNo,
  accessCode,
  clientID,
  clientSecret,
) => {
  try {
    const payload = {
      email,
      name,
      rollNo,
      accessCode,
      clientID,
      clientSecret,
    };

    const response = await axios.post(AUTH_URL, payload);

    if (response.data && response.data.access_token) {
      _accessToken = response.data.access_token;

      if (typeof window !== "undefined") {
        localStorage.setItem("logger_access_token", _accessToken);
      }
      return _accessToken;
    } else {
      throw new Error("No access_token returned");
    }
  } catch (error) {
    console.error(
      "Authentication failed:",
      error?.response?.data || error.message,
    );
    throw error;
  }
};

export const getAccessToken = () => {
  if (_accessToken) return _accessToken;
  if (typeof window !== "undefined") {
    return localStorage.getItem("logger_access_token");
  }
  return null;
};
