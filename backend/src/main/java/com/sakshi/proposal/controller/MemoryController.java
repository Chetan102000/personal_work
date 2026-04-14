package com.sakshi.proposal.controller;

import com.sakshi.proposal.dto.CreateMemoryRequest;
import com.sakshi.proposal.dto.MemoryDto;
import com.sakshi.proposal.service.MemoryService;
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
@RequestMapping("/api/memories")
public class MemoryController {
  private final MemoryService memoryService;

  public MemoryController(MemoryService memoryService) {
    this.memoryService = memoryService;
  }

  @GetMapping
  public List<MemoryDto> getAll() {
    return memoryService.getAll();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public MemoryDto create(@Valid @RequestBody CreateMemoryRequest req) {
    return memoryService.create(req);
  }
}

