package com.pawwalk.health;

import java.time.Instant;

public record HealthResponse(String status, String database, Instant timestamp) {
}
