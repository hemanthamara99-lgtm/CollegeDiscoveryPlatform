-- Create database if it doesn't exist
CREATE DATABASE college_platform;

-- Create user for the application
CREATE USER college_user WITH PASSWORD 'college123';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE college_platform TO college_user;

-- Connect to the database
\c college_platform;

-- Grant schema privileges
GRANT ALL ON SCHEMA public TO college_user;

-- Show current users (for verification)
\du
