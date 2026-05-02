import React, { useState, useEffect, useMemo } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  Alert,
  Snackbar,
} from "@mui/material";
import NotificationItem from "../components/Notification";
import { fetchNotifications } from "../services/api";
import { Log } from "../services/logger";
import PriorityNotificationHeap from "../../../priority_inbox";

const Home = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [typeFilter, setTypeFilter] = useState("");

  const [readIds, setReadIds] = useState(() => {
    const saved = localStorage.getItem("read_notifications");
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  useEffect(() => {
    Log("frontend", "info", "page", "Home page loaded");
    loadNotifications();
  }, [limit, page, typeFilter]);

  const loadNotifications = async () => {
    setLoading(true);
    setError(null);
    Log(
      "frontend",
      "info",
      "api",
      `Fetching notifications - Page: ${page}, Limit: ${limit}, Type: ${typeFilter}`,
    );
    try {
      const data = await fetchNotifications(limit, page, typeFilter);

      setNotifications(data.notifications || []);
      Log("frontend", "debug", "api", "Notifications fetched successfully");
    } catch (err) {
      setError("Failed to fetch notifications");
      Log(
        "frontend",
        "error",
        "api",
        "Error fetching notifications: " + err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    Log(
      "frontend",
      "info",
      "component",
      `Switched to tab ${newValue === 0 ? "All" : "Priority"}`,
    );
  };

  const handleFilterChange = (filterName, value) => {
    Log("frontend", "info", "state", `Changed ${filterName} to ${value}`);
    if (filterName === "type") setTypeFilter(value);
    if (filterName === "limit") setLimit(value);
  };

  const handleRead = (id) => {
    const newReadIds = new Set(readIds).add(id);
    setReadIds(newReadIds);
    localStorage.setItem("read_notifications", JSON.stringify([...newReadIds]));
    Log("frontend", "info", "state", `Marked notification ${id} as read`);
  };

  const priorityNotifications = useMemo(() => {
    const topN = 5;
    const heap = new PriorityNotificationHeap(topN);

    notifications.forEach((notif) => {
      if (!readIds.has(notif.ID)) {
        heap.insert(notif);
      }
    });
    return heap.getTopNotifications();
  }, [notifications, readIds]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography variant="h4" fontWeight="bold" color="primary">
          Campus Connect
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
          <Tab label="All Notifications" />
          <Tab label="Priority Inbox" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Type</InputLabel>
            <Select
              value={typeFilter}
              label="Type"
              onChange={(e) => handleFilterChange("type", e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Placement">Placement</MenuItem>
              <MenuItem value="Result">Result</MenuItem>
              <MenuItem value="Event">Event</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Limit</InputLabel>
            <Select
              value={limit}
              label="Limit"
              onChange={(e) => handleFilterChange("limit", e.target.value)}
            >
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="text"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Prev Page
          </Button>
          <Button variant="text" onClick={() => setPage((p) => p + 1)}>
            Next Page
          </Button>
        </Box>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box>
          {activeTab === 0 ? (
            notifications.length > 0 ? (
              notifications.map((notif) => (
                <NotificationItem
                  key={notif.ID}
                  notification={notif}
                  isUnread={!readIds.has(notif.ID)}
                  onRead={handleRead}
                />
              ))
            ) : (
              <Typography color="text.secondary" textAlign="center">
                No notifications found.
              </Typography>
            )
          ) : priorityNotifications.length > 0 ? (
            priorityNotifications.map((notif) => (
              <NotificationItem
                key={notif.ID}
                notification={notif}
                isUnread={!readIds.has(notif.ID)}
                onRead={handleRead}
              />
            ))
          ) : (
            <Typography color="text.secondary" textAlign="center">
              No unread priority notifications.
            </Typography>
          )}
        </Box>
      )}
    </Container>
  );
};

export default Home;
