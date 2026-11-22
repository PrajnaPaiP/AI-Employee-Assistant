
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  TextField,
  Typography,
  Divider,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";

interface ChatRecord {
  id: number;
  conversationId: string | null;
  userMessage: string;
  assistantResponse: string;
  createdAt: string;
}

interface Conversation {
  id: string;
  title: string;
  records: ChatRecord[];
}

const API_URL = "http://localhost:8080/api/ai";

function App() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<ChatRecord[]>([]);
  const [messages, setMessages] = useState<ChatRecord[]>([]);
  const [selectedConversationId, setSelectedConversationId] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all chat history
  const loadHistory = async () => {
    const response = await fetch(`${API_URL}/history`);

    if (!response.ok) {
      throw new Error("Failed to load chat history");
    }

    const data: ChatRecord[] = await response.json();
    setHistory(data);
    return data;
  };

  useEffect(() => {
    loadHistory().catch((error) => {
      console.error("History Error:", error);
    });
  }, []);

  // Group messages into conversations
  const grouped: Record<string, ChatRecord[]> = {};

  history.forEach((chat) => {
    const key = chat.conversationId ?? `legacy-${chat.id}`;

    if (!grouped[key]) {
      grouped[key] = [];
    }

    grouped[key].push(chat);
  });

  const conversations: Conversation[] = Object.entries(grouped)
    .map(([id, records]) => ({
      id,
      title:
        records[0].userMessage.length > 32
          ? records[0].userMessage.substring(0, 32) + "..."
          : records[0].userMessage,
      records,
    }))
    .sort(
      (a, b) =>
        new Date(b.records[0].createdAt).getTime() -
        new Date(a.records[0].createdAt).getTime()
    );

  // Start a new chat
  const handleNewChat = () => {
    setSelectedConversationId(null);
    setMessages([]);
    setMessage("");
    setError("");
  };

  // Select an existing conversation
  const handleSelectConversation = async (conversationId: string) => {
    setLoading(true);
    setError("");

    try {
      setSelectedConversationId(conversationId);

      // Handle records created before conversation IDs were added
      if (conversationId.startsWith("legacy-")) {
        const legacyMessages = history.filter(
          (chat) => `legacy-${chat.id}` === conversationId
        );

        setMessages(legacyMessages);
        return;
      }

      const response = await fetch(
        `${API_URL}/conversations/${encodeURIComponent(conversationId)}`
      );

      if (!response.ok) {
        throw new Error("Failed to load conversation");
      }

      const data: ChatRecord[] = await response.json();
      setMessages(data);
    } catch (error) {
      console.error("Conversation Error:", error);
      setError("Unable to load this conversation.");
    } finally {
      setLoading(false);
    }
  };

  // Send message
  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessage("");
    setLoading(true);
    setError("");

    try {
      const conversationId =
        selectedConversationId?.startsWith("legacy-")
          ? null
          : selectedConversationId;
console.log("Sending conversation ID:", conversationId);
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          conversationId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();
      console.log("Received conversation ID:", data.conversationId);

      // Store the generated conversation ID
      setSelectedConversationId(data.conversationId);

      // Fetch messages for the active conversation
      const conversationResponse = await fetch(
        `${API_URL}/conversations/${encodeURIComponent(
          data.conversationId
        )}`
      );

      if (!conversationResponse.ok) {
        throw new Error("Failed to load conversation");
      }

      const conversationData: ChatRecord[] =
        await conversationResponse.json();

      setMessages(conversationData);

      await loadHistory();
    } catch (error) {
      console.error("Chat Error:", error);
      setError("Unable to connect to the assistant. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete one conversation
  const handleDeleteConversation = async (
    conversationId: string
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmed) return;

    try {
      const url = conversationId.startsWith("legacy-")
        ? `${API_URL}/history/${conversationId.replace("legacy-", "")}`
        : `${API_URL}/conversations/${encodeURIComponent(conversationId)}`;

      const response = await fetch(url, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete conversation");
      }

      if (selectedConversationId === conversationId) {
        handleNewChat();
      }

      await loadHistory();
    } catch (error) {
      console.error("Delete Error:", error);
      setError("Unable to delete this conversation.");
    }
  };

  // Clear all history
  const handleClearHistory = async () => {
    if (history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all chat history?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/history`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to clear history");
      }

      setHistory([]);
      handleNewChat();
    } catch (error) {
      console.error("Clear History Error:", error);
      setError("Unable to clear chat history.");
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>

      {/* Sidebar */}
      <Box
        sx={{
          width: 280,
          flexShrink: 0,
          bgcolor: "#202123",
          color: "white",
          p: 2,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          AI Employee Assistant
        </Typography>

        <Button
          startIcon={<AddIcon />}
          variant="outlined"
          fullWidth
          onClick={handleNewChat}
          sx={{
            color: "white",
            borderColor: "gray",
            justifyContent: "flex-start",
            mb: 2,
          }}
        >
          New Chat
        </Button>

        <Divider sx={{ bgcolor: "gray", mb: 2 }} />

        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Chat History
        </Typography>

        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {conversations.map((conversation) => (
            <Box
              key={conversation.id}
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 1,
                bgcolor:
                  selectedConversationId === conversation.id
                    ? "#343541"
                    : "transparent",
                borderRadius: 1,
              }}
            >
              <Button
                fullWidth
                onClick={() =>
                  handleSelectConversation(conversation.id)
                }
                sx={{
                  color: "white",
                  textTransform: "none",
                  justifyContent: "flex-start",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                }}
              >
                {conversation.title}
              </Button>

              <IconButton
                size="small"
                sx={{ color: "#ef7777" }}
                onClick={() =>
                  handleDeleteConversation(conversation.id)
                }
              >
                <DeleteOutlinedIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}

          {conversations.length === 0 && (
            <Typography
              variant="body2"
              sx={{ color: "gray", mt: 2 }}
            >
              No conversations yet.
            </Typography>
          )}
        </Box>

        <Button
          startIcon={<DeleteOutlinedIcon />}
          color="error"
          variant="outlined"
          fullWidth
          onClick={handleClearHistory}
          sx={{ mt: 2 }}
        >
          Clear All History
        </Button>
      </Box>

      {/* Main Chat Area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          bgcolor: "#f7f7f8",
          p: 3,
          minWidth: 0,
        }}
      >
        <Typography variant="h5" sx={{ mb: 2 }}>
          AI Employee Assistant
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {/* Messages */}
        <Box sx={{ flex: 1, overflowY: "auto", p: 1 }}>
          {messages.length === 0 && !loading ? (
            <Box sx={{ textAlign: "center", mt: 15 }}>
              <SmartToyOutlinedIcon
                sx={{ fontSize: 55, color: "#1976d2" }}
              />

              <Typography variant="h4">
                How can I help you today?
              </Typography>

              <Typography sx={{ mt: 1, color: "gray" }}>
                Ask me about employee tasks, project updates,
                summaries, and professional emails.
              </Typography>
            </Box>
          ) : (
            messages.map((item) => (
              <Box key={item.id} sx={{ mb: 3 }}>
                {/* User message */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      maxWidth: "75%",
                      bgcolor: "#dbeafe",
                      p: 2,
                      borderRadius: 2,
                    }}
                  >
                    <Typography sx={{ whiteSpace: "pre-wrap" }}>
                      {item.userMessage}
                    </Typography>
                    <PersonOutlinedIcon color="action" />
                  </Box>
                </Box>

                {/* Assistant response */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      maxWidth: "75%",
                      bgcolor: "white",
                      p: 2,
                      borderRadius: 2,
                      boxShadow: 1,
                    }}
                  >
                    <SmartToyOutlinedIcon color="primary" />

                    <Typography sx={{ whiteSpace: "pre-wrap" }}>
                      {item.assistantResponse}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))
          )}

          {loading && (
            <Typography sx={{ color: "gray", mb: 2 }}>
              Assistant is thinking...
            </Typography>
          )}

          {error && (
            <Typography color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}
        </Box>

        {/* Message Input */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            width: "85%",
            mx: "auto",
          }}
        >
          <TextField
            fullWidth
            multiline
            maxRows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void handleSend();
              }
            }}
            placeholder="Type your message..."
            disabled={loading}
          />

          <IconButton
            color="primary"
            onClick={handleSend}
            disabled={loading || !message.trim()}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default App;
