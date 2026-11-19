
package com.aiassistant.ai_employee_assistant.repository;

import com.aiassistant.ai_employee_assistant.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChatMessageRepository
        extends JpaRepository<ChatMessage, Long> {
}
