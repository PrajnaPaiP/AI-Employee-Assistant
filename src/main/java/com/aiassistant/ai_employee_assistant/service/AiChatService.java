
package com.aiassistant.ai_employee_assistant.service;

import org.springframework.stereotype.Service;

@Service
public class AiChatService {

    public String generateResponse(String message) {

        if (message == null || message.isBlank()) {
            return "Please enter a message.";
        }

        String prompt = message.toLowerCase().trim();

        if (prompt.contains("summarize")) {
            return "Summary: This is a sample employee project update. "
                    + "The team is working on assigned tasks and tracking progress.";
        }

        if (prompt.contains("email")) {
            return "Subject: Project Update\n\n"
                    + "Hello Team,\n\n"
                    + "Here is the latest project update. "
                    + "Please review the progress and share your feedback.\n\n"
                    + "Regards";
        }

        if (prompt.contains("task")) {
            return "Suggested tasks:\n"
                    + "1. Review pending work.\n"
                    + "2. Update project progress.\n"
                    + "3. Complete assigned tasks.";
        }

        return "I received your message: " + message
                + "\nI can help with summaries, email drafts, and task suggestions.";
    }
}
