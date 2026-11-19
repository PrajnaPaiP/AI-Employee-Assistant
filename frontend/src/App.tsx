
import { useState, useEffect } from "react";
import {
  Box,
  Button,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
interface Message {
  id: number;
  chatId: number;
  text: string;
  sender: "user" | "assistant";
}

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
  // Load chat history
  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/ai/history"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch chat history");
        }

        const data = await response.json();

        const historyMessages: Message[] = data.flatMap(
          (chat: any) => [
            {
  id: chat.id * 2,
  chatId: chat.id,
  text: chat.userMessage,
  sender: "user" as const,
},
{
  id: chat.id * 2 + 1,
  chatId: chat.id,
  text: chat.assistantResponse,
  sender: "assistant" as const,
},
          ]
        );

        setMessages(historyMessages);
      } catch (error) {
        console.error("History Error:", error);
      }
    };

    fetchChatHistory();
  }, []);

  // Send message

const handleSend = async () => {
  setLoading(true);
  if (!message.trim()) return;

  const userMessage = message;
  setMessage("");
  setError("");
  try {
    const response = await fetch(
      "http://localhost:8080/api/ai/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to send message");
    }

    // Fetch updated database history
    const historyResponse = await fetch(
      "http://localhost:8080/api/ai/history"
    );

    if (!historyResponse.ok) {
      throw new Error("Failed to load updated history");
    }

    const data = await historyResponse.json();

    const historyMessages: Message[] = data.flatMap(
      (chat: any) => [
        {
          id: chat.id * 2,
          chatId: chat.id,
          text: chat.userMessage,
          sender: "user" as const,
        },
        {
          id: chat.id * 2 + 1,
          chatId: chat.id,
          text: chat.assistantResponse,
          sender: "assistant" as const,
        },
      ]
    );

    setMessages(historyMessages);
  } catch (error) {
    console.error("Chat Error:", error);
  setError("Unable to connect to the assistant. Please try again.");
  } finally {
  setLoading(false);
}
};

const handleDeleteChat = async (chatId: number) => {
  try {
    const response = await fetch(
      `http://localhost:8080/api/ai/history/${chatId}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete chat");
    }

    // Reload chat history after deletion
    const historyResponse = await fetch(
      "http://localhost:8080/api/ai/history"
    );

    const data = await historyResponse.json();

    const historyMessages: Message[] = data.flatMap(
      (chat: any) => [
        {
          id: chat.id * 2,
          text: chat.userMessage,
          sender: "user" as const,
        },
        {
          id: chat.id * 2 + 1,
          text: chat.assistantResponse,
          sender: "assistant" as const,
        },
      ]
    );

    setMessages(historyMessages);
  } catch (error) {
    console.error("Delete Error:", error);
  }
};


const handleClearHistory = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to delete all chat history?"
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      "http://localhost:8080/api/ai/history",
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to clear chat history");
    }

    setMessages([]);
  } catch (error) {
    console.error("Clear History Error:", error);
  }
};

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      <Box sx={{ width: 260, bgcolor: "#202123", color: "white", p: 2 }}>
        <Typography variant="h6">
          AI Employee Assistant
        </Typography>

        <Button
  startIcon={<AddIcon />}
  variant="outlined"
  fullWidth
  sx={{ mt: 3, color: "white", borderColor: "gray" }}
  onClick={() => setMessages([])}
>
  New Chat
</Button>

<Button
  startIcon={<DeleteOutlinedIcon />}
  variant="outlined"
  fullWidth
  color="error"
  sx={{ mt: 2 }}
  onClick={handleClearHistory}
>
  Clear All History
</Button>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          bgcolor: "#f7f7f8",
          p: 3,
        }}
      >
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {messages.length === 0 ? (
            <Box sx={{ textAlign: "center", mt: 15 }}>
              <SmartToyOutlinedIcon sx={{ fontSize: 55 }} />
              <Typography variant="h4">
                AI Employee Assistant
              </Typography>
              <Typography sx={{ mt: 1, color: "gray" }}>
                How can I help you today?
              </Typography>
            </Box>
          ) : (
            messages.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  justifyContent:
                    item.sender === "user"
                      ? "flex-end"
                      : "flex-start",
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1,
                    maxWidth: "75%",
                    bgcolor:
                      item.sender === "user"
                        ? "#dbeafe"
                        : "#ffffff",
                    p: 2,
                    borderRadius: 2,
                    boxShadow: 1,
                  }}
                >
                  {item.sender === "assistant" && (
                    <SmartToyOutlinedIcon color="primary" />
                  )}

                  <Typography sx={{ whiteSpace: "pre-wrap" }}>
                    {item.text}
                  </Typography>
                    {item.sender === "assistant" && (
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteChat(item.chatId)}
                      >
                        <DeleteOutlinedIcon fontSize="small" />
                      </IconButton>
                    )}
                  {item.sender === "user" && (
                    <PersonOutlinedIcon color="action" />
                  )}
                </Box>
              </Box>
            ))
          )}{loading && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    bgcolor: "#fff",
                    p: 2,
                    borderRadius: 2,
                    boxShadow: 1,
                  }}
                >
                  <SmartToyOutlinedIcon color="primary" />
                  <Typography>Assistant is thinking...</Typography>
                </Box>
              </Box>
          )}{error && (
            <Box sx={{ mb: 2 }}>
              <Typography color="error">
                {error}
              </Typography>
            </Box>
      )}
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            width: "80%",
            mx: "auto",
          }}
        >
          <TextField
  fullWidth
  value={message}
  onChange={(e) => {
    setMessage(e.target.value);
    setError("");
  }}
  placeholder="Type your message..."
  disabled={loading}
/>

          <IconButton
  color="primary"
  onClick={handleSend}
  disabled={loading}
>
  <SendIcon />
</IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default App;
