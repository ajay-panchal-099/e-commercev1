package com.ecommerce.notification.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

@Service
@Slf4j
public class EmailService {

    @Async
    public CompletableFuture<String> sendEmail(String orderNumber) {
        log.info("Starting email sending for Order {}", orderNumber);
        try {
            Thread.sleep(1000); // Simulate delay
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        log.info("Email sent for Order {}", orderNumber);
        return CompletableFuture.completedFuture("Email Sent");
    }
}
