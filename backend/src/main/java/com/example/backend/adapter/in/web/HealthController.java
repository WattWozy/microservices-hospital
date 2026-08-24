package com.example.backend.adapter.in.web;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public Map<String, String> hello() {
        return Map.of(
                "service", "backend",
                "status", "ok",
                "message", "Hospital backend is running"
        );
    }
}
