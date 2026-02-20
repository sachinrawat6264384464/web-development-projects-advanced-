package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/")
    public String home() {
        return "Spring Boot successfully running 🚀";
    }

    @GetMapping("/api/hello")
    public String hello() {
        return "Hello API from Spring Boot";
    }
}
