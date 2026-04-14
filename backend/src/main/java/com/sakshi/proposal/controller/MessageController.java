package com.sakshi.proposal.controller;

import com.sakshi.proposal.dto.CreateMessageRequest;
import com.sakshi.proposal.dto.LoveMessageDto;
import com.sakshi.proposal.service.MessageService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/messages")
public class MessageController {
  private final MessageService messageService;

  public MessageController(MessageService messageService) {
    this.messageService = messageService;
  }

  @GetMapping
  public List<LoveMessageDto> getAll() {
    return messageService.getAll();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public LoveMessageDto create(@Valid @RequestBody CreateMessageRequest req) {
    return messageService.create(req);
  }
}

