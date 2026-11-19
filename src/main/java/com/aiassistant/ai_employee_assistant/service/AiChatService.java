package com.aiassistant.ai_employee_assistant.service;

import org.springframework.stereotype.Service;

@Service
public class AiChatService {

    public String generateResponse(String message) {

        return "AI Assistant received your message: " + message;
    }
}