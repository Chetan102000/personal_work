package com.sakshi.proposal.controller;

import com.sakshi.proposal.dto.CreateResponseRequest;
import com.sakshi.proposal.dto.ResponseDto;
import com.sakshi.proposal.service.ResponseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/responses")
public class ResponseController {
  private final ResponseService responseService;

  public ResponseController(ResponseService responseService) {
    this.responseService = responseService;
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ResponseDto create(@Valid @RequestBody CreateResponseRequest req) {
    return responseService.create(req);
  }
}

