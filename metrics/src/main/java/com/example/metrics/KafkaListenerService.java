package com.example.metrics;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaListenerService {

    private final MessageCounter messageCounter;

    public KafkaListenerService(MessageCounter messageCounter) {
        this.messageCounter = messageCounter;
    }

    @KafkaListener(topics = "message-events", groupId = "metrics-group")
    public void onMessageEvent(String content) {
        System.out.println("Metrics service received Kafka event: " + content);
        messageCounter.increment();
    }
}
