package com.wasazo.inquiry.dto;

import com.wasazo.inquiry.domain.Inquiry;

import java.time.Instant;
import java.util.UUID;

public record InquiryResponse(
    UUID id,
    String name,
    String phone,
    String email,
    String serviceType,
    String propertyType,
    String area,
    String status,
    String sourcePage,
    Instant createdAt
) {
    public static InquiryResponse from(Inquiry inquiry) {
        return new InquiryResponse(
            inquiry.getId(),
            inquiry.getName(),
            inquiry.getPhone(),
            inquiry.getEmail(),
            inquiry.getServiceType() != null ? inquiry.getServiceType().name() : null,
            inquiry.getPropertyType().name(),
            inquiry.getArea(),
            inquiry.getStatus().name(),
            inquiry.getSourcePage(),
            inquiry.getCreatedAt()
        );
    }
}
