package com.wasazo.inquiry.event;

import com.wasazo.inquiry.domain.Inquiry;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.MailException;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

/**
 * Sends a notification email on every new inquiry. Runs async and independently
 * of {@link WhatsAppNotificationListener} so an SMTP failure never blocks the
 * API response or prevents the WhatsApp/SMS channel from firing.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class EmailNotificationListener {

    private final JavaMailSender mailSender;

    @org.springframework.beans.factory.annotation.Value("${wasazo.notifications.email.to}")
    private String notificationRecipient;

    @org.springframework.beans.factory.annotation.Value("${wasazo.notifications.email.from}")
    private String fromAddress;

    @Async
    @EventListener
    public void onInquiryCreated(InquiryCreatedEvent event) {
        Inquiry inquiry = event.inquiry();
        try {
            SimpleMailMessage mailMessage = new SimpleMailMessage();
            mailMessage.setFrom(fromAddress);
            mailMessage.setTo(notificationRecipient);
            mailMessage.setSubject("New WASAZO Inquiry from " + inquiry.getName());
            mailMessage.setText(buildBody(inquiry));
            mailSender.send(mailMessage);
        } catch (MailException ex) {
            log.error("Failed to send inquiry notification email for inquiry {}", inquiry.getId(), ex);
        }
    }

    private String buildBody(Inquiry inquiry) {
        return """
            New inquiry received:

            Name: %s
            Phone: %s
            Email: %s
            Service: %s
            Property Type: %s
            Area: %s
            Preferred Date/Time: %s
            Message: %s
            Source Page: %s
            """.formatted(
                inquiry.getName(),
                inquiry.getPhone(),
                inquiry.getEmail() != null ? inquiry.getEmail() : "-",
                inquiry.getServiceType() != null ? inquiry.getServiceType() : "-",
                inquiry.getPropertyType(),
                inquiry.getArea(),
                inquiry.getPreferredDateTime() != null ? inquiry.getPreferredDateTime() : "-",
                inquiry.getMessage() != null ? inquiry.getMessage() : "-",
                inquiry.getSourcePage()
        );
    }
}
