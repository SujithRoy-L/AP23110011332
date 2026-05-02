import axios from "axios";
import { getAccessToken } from "./auth";

const API_BASE_URL = "/api/evaluation-service";

export const fetchNotifications = async (
  limit = 10,
  page = 1,
  notificationType = "",
) => {
  const token = getAccessToken();
  if (!token) {
    throw new Error("No access token available");
  }

  try {
    const params = new URLSearchParams();
    if (limit) params.append("limit", limit);
    if (page) params.append("page", page);
    if (notificationType) params.append("notification_type", notificationType);

    const url = `${API_BASE_URL}/notifications?${params.toString()}`;
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Failed to fetch notifications:", error);
    throw error;
  }
};
