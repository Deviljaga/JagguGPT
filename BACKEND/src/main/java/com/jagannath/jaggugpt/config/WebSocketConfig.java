package com.jagannath.jaggugpt.config;

import com.jagannath.jaggugpt.controller.JagguController;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    private final JagguController jagguController;

    public WebSocketConfig(JagguController jagguController) {
        this.jagguController = jagguController;
    }

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
            registry.addHandler(jagguController,"/chat").setAllowedOrigins("*");
    }
}
