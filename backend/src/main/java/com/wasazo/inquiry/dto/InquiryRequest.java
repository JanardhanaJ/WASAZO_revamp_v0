package com.wasazo.inquiry.dto;

import com.wasazo.inquiry.domain.PropertyType;
import com.wasazo.inquiry.domain.ServiceType;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

/**
 * Mirrors the Zod schema in lib/validation/inquirySchema.ts field-for-field.
 * Server-side validation must not simply trust the client.
 */
@Getter
@Setter
public class InquiryRequest {

    @NotBlank
    @Size(min = 3, max = 100)
    private String name;

    @NotBlank
    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter a valid 10-digit Indian mobile number.")
    private String phone;

    @Email
    private String email;

    private ServiceType service;

    @NotNull
    private PropertyType propertyType;

    @NotBlank
    @Pattern(
        regexp = "^(north-bengaluru|east-bengaluru|south-bengaluru|central-west-bengaluru|other)$",
        message = "Invalid area."
    )
    private String area;

    @Size(max = 120)
    private String areaOther;

    private String preferredDateTime;

    @Size(max = 1000)
    private String message;

    /** Honeypot field: must stay empty. Populated values indicate a bot submission. */
    @Size(max = 0, message = "Spam detected.")
    private String honeypot;

    @NotBlank
    private String sourcePage;

    @AssertTrue(message = "Please tell us your locality.")
    public boolean isAreaOtherProvidedWhenNeeded() {
        return !"other".equals(area) || (areaOther != null && !areaOther.isBlank());
    }
}
