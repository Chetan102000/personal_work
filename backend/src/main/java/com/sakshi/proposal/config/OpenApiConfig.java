package com.sakshi.proposal.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
  @Bean
  public OpenAPI proposalOpenApi() {
    return new OpenAPI()
        .info(
            new Info()
                .title("Sakshi Proposal API")
                .description("Backend APIs for memories, messages, and proposal responses.")
                .version("v1"));
  }
}

