-- Disable email confirmation for development
-- This allows users to sign up without verifying their email

-- Update auth.config to disable email confirmation
INSERT INTO auth.config (key, value)
VALUES ('mailer_autoconfirm', 'true')
ON CONFLICT (key) DO UPDATE SET value = 'true';

-- Also disable double confirmation for email changes
INSERT INTO auth.config (key, value)
VALUES ('double_confirm_changes', 'false')
ON CONFLICT (key) DO UPDATE SET value = 'false';
