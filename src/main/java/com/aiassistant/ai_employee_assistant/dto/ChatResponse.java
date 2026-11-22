package com.aiassistant.ai_employee_assistant.dto;

public class ChatResponse {

    private String message;
    private String response;
    private String conversationId;

    public ChatResponse(String message, String response, String conversationId) {
        this.message = message;
        this.response = response;
        this.conversationId = conversationId;
    }

    public String getMessage() {
        return message;
    }

    public String getResponse() {
        return response;
    }
    public String getConversationId() {
        return conversationId;
    }
}