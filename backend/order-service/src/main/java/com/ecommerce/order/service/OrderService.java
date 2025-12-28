package com.ecommerce.order.service;

import com.ecommerce.order.dto.OrderLineItemsDto;
import com.ecommerce.order.dto.OrderRequest;
import com.ecommerce.order.event.OrderPlaceEvent;
import com.ecommerce.order.model.Order;
import com.ecommerce.order.model.OrderLineItems;
import com.ecommerce.order.repository.OrderRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    public String placeOrder(OrderRequest orderRequest) {
        Order order = new Order();
        order.setOrderNumber(UUID.randomUUID().toString());

        List<OrderLineItems> orderLineItems = orderRequest.getOrderLineItemsDtoList()
                .stream()
                .map(this::mapToDto)
                .toList();

        order.setOrderLineItemsList(orderLineItems);

        orderRepository.save(order);
        log.info("Order {} placed successfully", order.getId());

        // Send Event to Kafka
        try {
            OrderPlaceEvent event = new OrderPlaceEvent(order.getOrderNumber(),
                    orderRequest.getOrderLineItemsDtoList());
            String message = objectMapper.writeValueAsString(event);
            kafkaTemplate.send("order-created", message);
            log.info("Sent order-created event for Order ID {}", order.getId());
        } catch (JsonProcessingException e) {
            log.error("Failed to send order event", e);
        } catch (Exception e) {
            log.error("Exception occurred while sending event: ", e);
        }

        return "Order Placed Successfully";
    }

    private OrderLineItems mapToDto(OrderLineItemsDto orderLineItemsDto) {
        OrderLineItems orderLineItems = new OrderLineItems();
        orderLineItems.setPrice(orderLineItemsDto.getPrice());
        orderLineItems.setQuantity(orderLineItemsDto.getQuantity());
        orderLineItems.setSkuCode(orderLineItemsDto.getSkuCode());
        return orderLineItems;
    }

    public List<Order> getAllOrder() {
        return orderRepository.findAll();
    }
}
