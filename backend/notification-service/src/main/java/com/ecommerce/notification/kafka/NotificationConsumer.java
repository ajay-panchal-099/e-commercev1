package com.ecommerce.notification.kafka;

import com.ecommerce.notification.dto.OrderEvent;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationConsumer {

    private final com.ecommerce.notification.service.EmailService emailService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "order-created", groupId = "notification-group")
    public void consumeOrderCreatedEvent(String message) {
        log.info("Consuming order-created event for notification: {}", message);
        try {
            OrderEvent orderEvent = objectMapper.readValue(message, OrderEvent.class);
            emailService.sendEmail(orderEvent.getOrderNumber());
        } catch (JsonProcessingException e) {
            log.error("Error processing order event", e);
        }
    }
}
