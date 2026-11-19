package com.aiassistant.ai_employee_assistant.dto;

public class ChatResponse {

    private String message;
    private String response;

    public ChatResponse(String message, String response) {
        this.message = message;
        this.response = response;
    }

    public String getMessage() {
        return message;
    }

    public String getResponse() {
        return response;
    }
}