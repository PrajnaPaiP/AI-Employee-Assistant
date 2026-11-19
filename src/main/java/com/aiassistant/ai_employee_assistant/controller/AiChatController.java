package com.aiassistant.ai_employee_assistant.controller;

import com.aiassistant.ai_employee_assistant.dto.ChatRequest;
import com.aiassistant.ai_employee_assistant.dto.ChatResponse;
import com.aiassistant.ai_employee_assistant.service.AiChatService;

import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/ai")
public class AiChatController {

    private final AiChatService aiChatService;

    public AiChatController(AiChatService aiChatService) {
        this.aiChatService = aiChatService;
    }

    @PostMapping("/chat")
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {

        String response = aiChatService.generateResponse(request.getMessage());

        return new ChatResponse(
                request.getMessage(),
                response
        );
    }
}