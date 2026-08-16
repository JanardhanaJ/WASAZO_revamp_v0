package com.wasazo.inquiry.controller;

import com.wasazo.inquiry.domain.Inquiry;
import com.wasazo.inquiry.dto.InquiryRequest;
import com.wasazo.inquiry.dto.InquiryResponse;
import com.wasazo.inquiry.service.InquiryQueryService;
import com.wasazo.inquiry.service.InquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
public class InquiryController {

    private final InquiryService inquiryService;
    private final InquiryQueryService inquiryQueryService;

    @PostMapping
    public ResponseEntity<InquiryResponse> create(@Valid @RequestBody InquiryRequest request) {
        return inquiryService.createInquiry(request)
            .map(inquiry -> ResponseEntity.status(HttpStatus.CREATED).body(InquiryResponse.from(inquiry)))
            // Honeypot-triggered: respond 201 with a synthetic id so bots see a normal success response,
            // without persisting anything or exposing that the submission was silently dropped.
            .orElseGet(() -> ResponseEntity.status(HttpStatus.CREATED)
                .body(new InquiryResponse(UUID.randomUUID(), request.getName(), request.getPhone(),
                    request.getEmail(), null, request.getPropertyType() != null ? request.getPropertyType().name() : null,
                    request.getArea(), "NEW", request.getSourcePage(), java.time.Instant.now())));
    }

    @GetMapping
    public List<InquiryResponse> list() {
        List<Inquiry> inquiries = inquiryQueryService.listAll();
        return inquiries.stream().map(InquiryResponse::from).toList();
    }
}
