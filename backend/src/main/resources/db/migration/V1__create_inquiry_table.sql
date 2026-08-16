CREATE TABLE inquiries (
    id                UUID PRIMARY KEY,
    name              VARCHAR(100) NOT NULL,
    phone             VARCHAR(20)  NOT NULL,
    email             VARCHAR(255),
    service_type      VARCHAR(60),
    property_type     VARCHAR(30)  NOT NULL,
    area              VARCHAR(120) NOT NULL,
    preferred_datetime TIMESTAMP,
    message           TEXT,
    status            VARCHAR(20)  NOT NULL DEFAULT 'NEW',
    source_page       VARCHAR(255),
    created_at        TIMESTAMPTZ  NOT NULL,
    updated_at        TIMESTAMPTZ  NOT NULL
);

CREATE INDEX idx_inquiries_created_at ON inquiries (created_at DESC);
CREATE INDEX idx_inquiries_status ON inquiries (status);
