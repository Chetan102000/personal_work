package com.sakshi.proposal.service;

import com.sakshi.proposal.domain.LoveMessage;
import com.sakshi.proposal.dto.CreateMessageRequest;
import com.sakshi.proposal.dto.LoveMessageDto;
import com.sakshi.proposal.repository.LoveMessageRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MessageService {
  private final LoveMessageRepository loveMessageRepository;

  public MessageService(LoveMessageRepository loveMessageRepository) {
    this.loveMessageRepository = loveMessageRepository;
  }

  @Transactional(readOnly = true)
  public List<LoveMessageDto> getAll() {
    return loveMessageRepository.findAll(Sort.by(Sort.Direction.DESC, "id")).stream()
        .map(m -> new LoveMessageDto(m.getId(), m.getText()))
        .toList();
  }

  @Transactional
  public LoveMessageDto create(CreateMessageRequest req) {
    LoveMessage msg = new LoveMessage();
    msg.setText(req.text());
    LoveMessage saved = loveMessageRepository.save(msg);
    return new LoveMessageDto(saved.getId(), saved.getText());
  }
}

