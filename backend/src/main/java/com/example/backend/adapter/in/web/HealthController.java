package com.example.backend.adapter.in.web;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HealthController {

    @GetMapping("/api/hello")
    public Map<String, String> hello() {
        return Map.of(
                "service", "backend",
                "status", "ok",
                "message", "Hospital backend is running"
        );
    }
}
