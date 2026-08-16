package com.wasazo.inquiry.service;

import com.wasazo.inquiry.domain.Inquiry;
import com.wasazo.inquiry.repository.InquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InquiryQueryService {

    private final InquiryRepository inquiryRepository;

    public List<Inquiry> listAll() {
        return inquiryRepository.findAll();
    }
}
