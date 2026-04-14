package com.sakshi.proposal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateMemoryRequest(
    @NotBlank @Size(max = 1000) String imageUrl,
    @Size(max = 500) String description) {}

