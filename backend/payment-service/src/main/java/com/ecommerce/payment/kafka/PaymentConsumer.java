package com.ecommerce.payment.kafka;

import com.ecommerce.payment.dto.OrderEvent;
import com.ecommerce.payment.dto.PaymentEvent;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentConsumer {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "order-created", groupId = "payment-group")
    public void consumeOrderCreatedEvent(String message) {
        log.info("Consuming order-created event: {}", message);
        try {
            OrderEvent orderEvent = objectMapper.readValue(message, OrderEvent.class);
            // Simulate payment processing
            processPayment(orderEvent);
        } catch (JsonProcessingException e) {
            log.error("Error processing order event", e);
        }
    }

    private void processPayment(OrderEvent orderEvent) {
        // Simulate processing time
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Create Payment Event
        PaymentEvent paymentEvent = PaymentEvent.builder()
                .orderNumber(orderEvent.getOrderNumber())
                .paymentStatus(PaymentEvent.PaymentStatus.APPROVED) // Mocking validation
                .build();

        try {
            String json = objectMapper.writeValueAsString(paymentEvent);
            kafkaTemplate.send("payment-completed", json);
            log.info("Payment processed for Order {}. Status: APPROVED", orderEvent.getOrderNumber());
        } catch (JsonProcessingException e) {
            log.error("Error sending payment event", e);
        }
    }
}
