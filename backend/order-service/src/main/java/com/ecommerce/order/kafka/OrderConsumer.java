package com.ecommerce.order.kafka;

import com.ecommerce.order.dto.PaymentEvent;
import com.ecommerce.order.repository.OrderRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderConsumer {

    private final OrderRepository orderRepository;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "payment-completed", groupId = "order-group")
    public void consumePaymentEvent(String message) {
        log.info("Consuming payment-completed event: {}", message);
        try {
            PaymentEvent paymentEvent = objectMapper.readValue(message, PaymentEvent.class);
            // In a real app, update order status here. For now just logging.
            log.info("Order {} payment status: {}", paymentEvent.getOrderNumber(), paymentEvent.getPaymentStatus());
        } catch (JsonProcessingException e) {
            log.error("Error processing payment event", e);
        }
    }
}
