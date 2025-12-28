package com.ecommerce.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PaymentEvent {
    private String orderNumber;
    private PaymentStatus paymentStatus;

    public enum PaymentStatus {
        APPROVED, REJECTED
    }
}
