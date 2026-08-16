package com.wasazo.inquiry;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class WasazoBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(WasazoBackendApplication.class, args);
    }
}
