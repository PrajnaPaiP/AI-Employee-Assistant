
package com.aiassistant.ai_employee_assistant.service;
import com.aiassistant.ai_employee_assistant.entity.ChatMessage;
import com.aiassistant.ai_employee_assistant.repository.ChatMessageRepository;
import org.springframework.stereotype.Service;

@Service
public class AiChatService {
    private final ChatMessageRepository chatMessageRepository;

    public AiChatService(ChatMessageRepository chatMessageRepository) {
        this.chatMessageRepository = chatMessageRepository;
    }
    public String generateResponse(String message) {

        if (message == null || message.isBlank()) {
            return "Please enter a message.";
        }

        String prompt = message.toLowerCase().trim();
        String response;
        if (prompt.contains("summarize")) {
            response = "Summary: This is a sample employee project update. "
                    + "The team is working on assigned tasks and tracking progress.";
        } else if (prompt.contains("email")) {
            response = "Subject: Project Update\n\n"
                    + "Hello Team,\n\n"
                    + "Here is the latest project update. "
                    + "Please review the progress and share your feedback.\n\n"
                    + "Regards";
        } else {
            response = "I received your message: " + message
                    + "\nI can help with summaries, email drafts, and task suggestions.";
        }

        ChatMessage chatMessage = new ChatMessage();
        chatMessage.setUserMessage(message);
        chatMessage.setAssistantResponse(response);

        chatMessageRepository.save(chatMessage);

        return response;
    }
    public java.util.List<ChatMessage> getChatHistory() {
        return chatMessageRepository.findAll(
                org.springframework.data.domain.Sort.by(
                        org.springframework.data.domain.Sort.Direction.DESC,
                        "createdAt"
                )
        );
    }
    public void deleteChat(Long id) {
        chatMessageRepository.deleteById(id);
    }
    public void clearChatHistory() {
        chatMessageRepository.deleteAll();
    }
}
