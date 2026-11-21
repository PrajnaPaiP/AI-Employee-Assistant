
package com.aiassistant.ai_employee_assistant.service;
import com.aiassistant.ai_employee_assistant.entity.ChatMessage;
import com.aiassistant.ai_employee_assistant.repository.ChatMessageRepository;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class AiChatService {
    private final ChatMessageRepository chatMessageRepository;
    private final ChatClient chatClient;

    public AiChatService(
            ChatMessageRepository chatMessageRepository,
            ChatClient.Builder chatClientBuilder) {

        this.chatMessageRepository = chatMessageRepository;
        this.chatClient = chatClientBuilder.build();
    }
    public String generateResponse(String message) {

        if (message == null || message.isBlank()) {
            return "Please enter a message.";
        }

                    String response = chatClient.prompt()
                            .system("""
                        You are an AI Employee Assistant.
                        Help users with employee-related tasks,
                        project summaries, professional email drafts,
                        task suggestions, and work-related questions.
                        Provide clear, professional and helpful responses.
                        """)
                            .user(message)
                            .call()
                            .content();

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
