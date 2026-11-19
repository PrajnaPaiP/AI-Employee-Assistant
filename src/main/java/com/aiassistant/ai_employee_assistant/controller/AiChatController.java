package com.aiassistant.ai_employee_assistant.controller;

import com.aiassistant.ai_employee_assistant.dto.ChatRequest;
import com.aiassistant.ai_employee_assistant.service.AiChatService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AiChatController {

    private final AiChatService aiChatService;

    public AiChatController(AiChatService aiChatService) {
        this.aiChatService = aiChatService;
    }

    @PostMapping("/chat")
    public String chat(@RequestBody ChatRequest request) {

        return aiChatService.generateResponse(request.getMessage());
    }
}