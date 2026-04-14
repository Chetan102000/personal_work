package com.sakshi.proposal.service;

import com.sakshi.proposal.domain.Memory;
import com.sakshi.proposal.dto.CreateMemoryRequest;
import com.sakshi.proposal.dto.MemoryDto;
import com.sakshi.proposal.repository.MemoryRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MemoryService {
  private final MemoryRepository memoryRepository;

  public MemoryService(MemoryRepository memoryRepository) {
    this.memoryRepository = memoryRepository;
  }

  @Transactional(readOnly = true)
  public List<MemoryDto> getAll() {
    return memoryRepository.findAll(Sort.by(Sort.Direction.DESC, "id")).stream()
        .map(m -> new MemoryDto(m.getId(), m.getImageUrl(), m.getDescription()))
        .toList();
  }

  @Transactional
  public MemoryDto create(CreateMemoryRequest req) {
    Memory memory = new Memory();
    memory.setImageUrl(req.imageUrl());
    memory.setDescription(req.description());
    Memory saved = memoryRepository.save(memory);
    return new MemoryDto(saved.getId(), saved.getImageUrl(), saved.getDescription());
  }
}

