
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
        if (prompt.contains("summarize")
                || prompt.contains("summary")
                || prompt.contains("overview")) {
            response = "Summary: This is a sample employee project update. "
                    + "The team is working on assigned tasks and tracking progress.";
        } else if (prompt.contains("email")
            || prompt.contains("mail")
            || prompt.contains("draft")) {
            response = "Subject: Project Update\n\n"
                    + "Hello Team,\n\n"
                    + "Here is the latest project update. "
                    + "Please review the progress and share your feedback.\n\n"
                    + "Regards";
        } else if (prompt.contains("task")
            || prompt.contains("assign")
            || prompt.contains("work")
            || prompt.contains("responsibilities")) {
            response = "Here are some suggested tasks for employees:\n\n"
                    + "1. Complete assigned project tasks within deadlines.\n"
                    + "2. Update daily work progress.\n"
                    + "3. Attend team meetings and share updates.\n"
                    + "4. Review and test completed work.\n"
                    + "5. Document completed tasks and report blockers.";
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
