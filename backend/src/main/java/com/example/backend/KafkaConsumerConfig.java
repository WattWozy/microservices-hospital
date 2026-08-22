package com.example.backend;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class KafkaConsumerConfig {

    // Example: backend can also listen if needed
    @KafkaListener(topics = "message-events", groupId = "backend-group")
    public void listen(String message) {
        System.out.println("Backend received Kafka event: " + message);
    }
}
