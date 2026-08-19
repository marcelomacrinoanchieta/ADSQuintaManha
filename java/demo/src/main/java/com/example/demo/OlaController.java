package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class OlaController {
    @GetMapping("/ola")
    public String ola() {
        return "Olá, mundo!";
    }
}