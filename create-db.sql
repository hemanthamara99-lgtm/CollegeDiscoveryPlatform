-- Connect to default postgres database first
-- Then create our college_platform database

-- Create the database
CREATE DATABASE college_platform;

-- Create a user with password
CREATE USER college_user WITH PASSWORD 'college123';

-- Grant all privileges
GRANT ALL PRIVILEGES ON DATABASE college_platform TO college_user;

-- Grant schema privileges
GRANT ALL ON SCHEMA public TO college_user;

-- Exit
\q
