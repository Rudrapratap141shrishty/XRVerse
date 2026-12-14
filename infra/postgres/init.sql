CREATE TABLE IF NOT EXISTS xr_projects (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    description TEXT,
    experience_type VARCHAR(20) NOT NULL CHECK (experience_type IN ('VR', 'AR', 'MIXED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO xr_projects (name, description, experience_type)
SELECT 'XRVerse Demo', 'Starter project record', 'MIXED'
WHERE NOT EXISTS (SELECT 1 FROM xr_projects WHERE name = 'XRVerse Demo');
