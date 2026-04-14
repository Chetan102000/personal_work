package com.sakshi.proposal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record CreateResponseRequest(
    @NotBlank
        @Pattern(regexp = "YES|NO", message = "answer must be YES or NO")
        String answer) {}

