package com.example.backend;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")   // allow React frontend during local development
public class MessageController {

    private final MessageRepository repository;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public MessageController(MessageRepository repository, KafkaTemplate<String, String> kafkaTemplate) {
        this.repository = repository;
        this.kafkaTemplate = kafkaTemplate;
    }

    @GetMapping("/messages")
    public List<Message> getAll() {
        return repository.findAll();
    }

    @PostMapping("/messages")
    public Message create(@RequestBody Map<String, String> body) {
        String content = body.getOrDefault("content", "empty");
        Message msg = repository.save(new Message(content));

        // Publish event to Kafka so metrics service (and others) can react
        kafkaTemplate.send("message-events", "created", content);

        return msg;
    }

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("service", "backend", "status", "ok");
    }
}
