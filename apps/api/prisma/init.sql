-- Initialize the buzzly database
CREATE DATABASE buzzly_db;

-- Connect to the database
\c buzzly_db;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create initial schemas
CREATE SCHEMA IF NOT EXISTS public;

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE buzzly_db TO buzzly_user;
GRANT ALL PRIVILEGES ON SCHEMA public TO buzzly_user;
