package com.aiassistant.ai_employee_assistant.controller;

import com.aiassistant.ai_employee_assistant.dto.ChatRequest;
import com.aiassistant.ai_employee_assistant.dto.ChatResponse;
import com.aiassistant.ai_employee_assistant.service.AiChatService;

import org.springframework.web.bind.annotation.*;
import com.aiassistant.ai_employee_assistant.entity.ChatMessage;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;
import java.util.UUID;
@RestController
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:3000"
})
@RequestMapping("/api/ai")
public class AiChatController {

    private final AiChatService aiChatService;

    public AiChatController(AiChatService aiChatService) {
        this.aiChatService = aiChatService;
    }

    @PostMapping("/chat")
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {
        String conversationId = request.getConversationId();

        if (conversationId == null || conversationId.isBlank()) {
            conversationId = UUID.randomUUID().toString();
        }
        String response = aiChatService.generateResponse(request.getMessage(), conversationId);

        return new ChatResponse(
                request.getMessage(),
                response,
                conversationId
        );
    }
    @GetMapping("/history")
    public java.util.List<ChatMessage> getChatHistory() {
        return aiChatService.getChatHistory();
    }
    @GetMapping("/conversations/{conversationId}")
    public List<ChatMessage> getConversationMessages(
            @PathVariable String conversationId) {

        return aiChatService.getConversationMessages(conversationId);
    }

    @DeleteMapping("/conversations/{conversationId}")
    public String deleteConversation(
            @PathVariable String conversationId) {

        aiChatService.deleteConversation(conversationId);
        return "Conversation deleted successfully.";
    }
    @DeleteMapping("/history/{id}")
    public String deleteChat(@PathVariable Long id) {
        aiChatService.deleteChat(id);
        return "Chat deleted successfully.";
    }
    @DeleteMapping("/history")
    public String clearChatHistory() {
        aiChatService.clearChatHistory();
        return "All chat history deleted successfully.";
    }
}