package com.jagannath.jaggugpt.controller;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;



@Component
public class JagguController extends TextWebSocketHandler {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final String GEMINI_URL =
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=";

    @Override
    protected void handleTextMessage(
            WebSocketSession session,
            TextMessage message) throws Exception {

        String input = message.getPayload().trim();

        System.out.println("Original user input: " + input);

        String response = callGeminiForAnswer(input);

        session.sendMessage(new TextMessage(response));
    }

    private String callGeminiForAnswer(String input) {

        try {
            RestTemplate restTemplate = new RestTemplate();

            String jsonPayload =
                    "{\"contents\":[{\"parts\":[{\"text\":\"" + input + "\"}]}]}";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<String> entity =
                    new HttpEntity<>(jsonPayload, headers);

            String url = GEMINI_URL + apiKey;

            ResponseEntity<String> response =
                    restTemplate.exchange(
                            url,
                            HttpMethod.POST,
                            entity,
                            String.class
                    );

            return response.getBody();

        } catch (Exception e) {
            e.printStackTrace();
            return "Sorry! Something went wrong: " + e.getMessage();
        }
    }
}

