package com.sakshi.proposal.service;

import com.sakshi.proposal.domain.ProposalResponse;
import com.sakshi.proposal.dto.CreateResponseRequest;
import com.sakshi.proposal.dto.ResponseDto;
import com.sakshi.proposal.repository.ProposalResponseRepository;
import java.time.Instant;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ResponseService {
  private final ProposalResponseRepository responseRepository;

  public ResponseService(ProposalResponseRepository responseRepository) {
    this.responseRepository = responseRepository;
  }

  @Transactional
  public ResponseDto create(CreateResponseRequest req) {
    ProposalResponse resp = new ProposalResponse();
    resp.setAnswer(req.answer());
    resp.setTimestamp(Instant.now());
    ProposalResponse saved = responseRepository.save(resp);
    return new ResponseDto(saved.getId(), saved.getAnswer(), saved.getTimestamp());
  }
}

