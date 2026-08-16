package com.wasazo.inquiry.event;

import com.wasazo.inquiry.domain.Inquiry;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.event.EventListener;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

/**
 * Sends an SMS/WhatsApp alert via MSG91 on every new inquiry. Runs async and
 * independently of {@link EmailNotificationListener} so a provider outage
 * never blocks the API response or the email channel.
 *
 * MSG91 was chosen as the default provider (over Twilio/WhatsApp Cloud API)
 * for India-first DLT compliance and simpler onboarding for domestic SMS/WhatsApp
 * volume; swap the request shape below if a different provider is chosen later.
 */
@Component
@Slf4j
public class WhatsAppNotificationListener {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${wasazo.notifications.msg91.auth-key:}")
    private String authKey;

    @Value("${wasazo.notifications.msg91.template-id:}")
    private String templateId;

    @Value("${wasazo.notifications.whatsapp.to}")
    private String notificationPhone;

    private static final String MSG91_URL = "https://control.msg91.com/api/v5/flow/";

    @Async
    @EventListener
    public void onInquiryCreated(InquiryCreatedEvent event) {
        if (authKey == null || authKey.isBlank()) {
            log.warn("MSG91 auth key not configured; skipping WhatsApp/SMS notification for inquiry {}",
                event.inquiry().getId());
            return;
        }

        Inquiry inquiry = event.inquiry();
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("authkey", authKey);

            Map<String, Object> payload = Map.of(
                "template_id", templateId,
                "recipients", new Object[] {
                    Map.of(
                        "mobiles", "91" + notificationPhone,
                        "name", inquiry.getName(),
                        "phone", inquiry.getPhone(),
                        "service", inquiry.getServiceType() != null ? inquiry.getServiceType().toString() : "-"
                    )
                }
            );

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);
            restTemplate.exchange(MSG91_URL, HttpMethod.POST, request, String.class);
        } catch (RestClientException ex) {
            log.error("Failed to send WhatsApp/SMS notification for inquiry {}", inquiry.getId(), ex);
        }
    }
}
