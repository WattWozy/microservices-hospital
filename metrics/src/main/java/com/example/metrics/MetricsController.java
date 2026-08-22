package com.example.metrics;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class MetricsController {

    private final MessageCounter messageCounter;

    public MetricsController(MessageCounter messageCounter) {
        this.messageCounter = messageCounter;
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        return Map.of(
                "service", "metrics",
                "messagesProcessed", messageCounter.get(),
                "status", "ok"
        );
    }

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("service", "metrics", "status", "ok");
    }
}
