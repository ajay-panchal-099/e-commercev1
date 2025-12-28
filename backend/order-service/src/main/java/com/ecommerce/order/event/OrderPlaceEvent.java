package com.ecommerce.order.event;

import com.ecommerce.order.dto.OrderLineItemsDto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderPlaceEvent {
    private String orderNumber;
    private List<OrderLineItemsDto> orderLineItems;
}
