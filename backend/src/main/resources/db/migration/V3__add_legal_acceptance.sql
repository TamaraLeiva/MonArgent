-- Legal acceptance tracking for Terms and Privacy Policy.
ALTER TABLE users
    ADD COLUMN terms_accepted_at DATETIME(6) NULL,
    ADD COLUMN privacy_accepted_at DATETIME(6) NULL,
    ADD COLUMN terms_version VARCHAR(20) NULL,
    ADD COLUMN privacy_version VARCHAR(20) NULL;

ALTER TABLE verification_codes
    ADD COLUMN terms_accepted_at DATETIME(6) NULL,
    ADD COLUMN privacy_accepted_at DATETIME(6) NULL,
    ADD COLUMN terms_version VARCHAR(20) NULL,
    ADD COLUMN privacy_version VARCHAR(20) NULL;
