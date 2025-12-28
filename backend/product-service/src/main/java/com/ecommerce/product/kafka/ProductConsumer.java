package com.ecommerce.product.kafka;

import com.ecommerce.product.dto.OrderEvent;
import com.ecommerce.product.service.ProductService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductConsumer {

    private final ProductService productService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "order-created", groupId = "product-group")
    public void consumeOrderCreatedEvent(String message) {
        log.info("Consuming order-created event: {}", message);
        try {
            OrderEvent orderEvent = objectMapper.readValue(message, OrderEvent.class);
            for (OrderEvent.OrderLineItemsDto item : orderEvent.getOrderLineItems()) {
                productService.reduceQuantity(item.getId(), item.getQuantity());
            }
        } catch (JsonProcessingException e) {
            log.error("Error processing order event", e);
        }
    }
}
