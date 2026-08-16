package com.wasazo.inquiry.service;

import com.wasazo.inquiry.domain.Inquiry;
import com.wasazo.inquiry.dto.InquiryRequest;
import com.wasazo.inquiry.event.InquiryCreatedEvent;
import com.wasazo.inquiry.repository.InquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InquiryService {

    private final InquiryRepository inquiryRepository;
    private final ApplicationEventPublisher eventPublisher;

    /**
     * Returns an empty Optional when the honeypot field was filled in (a bot
     * submission): nothing is persisted and no notification fires, but the
     * caller should still respond with 2xx so the bot gets no signal.
     */
    @Transactional
    public Optional<Inquiry> createInquiry(InquiryRequest request) {
        if (request.getHoneypot() != null && !request.getHoneypot().isBlank()) {
            return Optional.empty();
        }

        Inquiry inquiry = new Inquiry();
        inquiry.setName(request.getName());
        inquiry.setPhone(request.getPhone());
        inquiry.setEmail(request.getEmail());
        inquiry.setServiceType(request.getService());
        inquiry.setPropertyType(request.getPropertyType());
        inquiry.setArea("other".equals(request.getArea()) ? request.getAreaOther() : request.getArea());
        inquiry.setMessage(request.getMessage());
        inquiry.setSourcePage(request.getSourcePage());

        if (request.getPreferredDateTime() != null && !request.getPreferredDateTime().isBlank()) {
            inquiry.setPreferredDateTime(LocalDateTime.parse(request.getPreferredDateTime()));
        }

        Inquiry saved = inquiryRepository.save(inquiry);
        eventPublisher.publishEvent(new InquiryCreatedEvent(saved));
        return Optional.of(saved);
    }
}
