package com.xrverse.api;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class HealthControllerTest {
    @LocalServerPort int port;
    @Autowired TestRestTemplate rest;

    @Test
    void healthEndpointReturnsOk() {
        var response = rest.getForObject("http://localhost:" + port + "/api/health", String.class);
        assertThat(response).contains("\"status\":\"ok\"");
    }
}
