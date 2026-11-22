
package com.aiassistant.ai_employee_assistant.service;
import com.aiassistant.ai_employee_assistant.entity.ChatMessage;
import com.aiassistant.ai_employee_assistant.repository.ChatMessageRepository;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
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
    public String generateResponse(String message, String conversationId) {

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
                    chatMessage.setConversationId(conversationId);
                    chatMessage.setUserMessage(message);
                    chatMessage.setAssistantResponse(response);

                    chatMessageRepository.save(chatMessage);

                    return response;
                }
    public List<ChatMessage> getChatHistory() {
        return chatMessageRepository.findByOrderByCreatedAtDesc();
    }

    public List<ChatMessage> getConversationMessages(
            String conversationId) {

        return chatMessageRepository
                .findByConversationIdOrderByCreatedAtAsc(conversationId);
    }
    @Transactional
    public void deleteConversation(String conversationId) {
        chatMessageRepository.deleteByConversationId(conversationId);
    }

    public void deleteChat(Long id) {
        chatMessageRepository.deleteById(id);
    }
    public void clearChatHistory() {
        chatMessageRepository.deleteAll();
    }
}
