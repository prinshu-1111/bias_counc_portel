-- Create database (run this in pgAdmin first)
-- CREATE DATABASE bias_portal;

-- Create tables
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    user_type VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_details (
    student_id VARCHAR(20) PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    class10_institute VARCHAR(255),
    class10_stream VARCHAR(100),
    class10_board VARCHAR(100),
    class10_percentage DECIMAL(5,2),
    class10_year INTEGER,
    class12_institute VARCHAR(255),
    class12_stream VARCHAR(100),
    class12_board VARCHAR(100),
    class12_percentage DECIMAL(5,2),
    class12_year INTEGER,
    jee_roll_number VARCHAR(50),
    jee_year INTEGER,
    jee_percentile VARCHAR(50),
    preferred_branch VARCHAR(50),
    academic_year INTEGER,
    roll_number VARCHAR(50),
    is_lateral_entry BOOLEAN DEFAULT FALSE,
    diploma_degree_name VARCHAR(255),
    diploma_branch VARCHAR(255),
    diploma_percentage DECIMAL(5,2),
    year_of_completion INTEGER,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE counsellors (
    counsellor_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(255),
    experience VARCHAR(50),
    status VARCHAR(20) DEFAULT 'available',
    current_activity TEXT,
    active_students INTEGER DEFAULT 0
);

-- Insert sample counsellors
CREATE TABLE counseling_results (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(20) REFERENCES student_details(student_id) UNIQUE,
    allocated_course VARCHAR(255),
    recommendation VARCHAR(255),
    message TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO counsellors (name, specialty, experience, status, current_activity, active_students) VALUES
('Dr. Sarah Wilson', 'Academic Guidance', '8 years', 'available', 'Available for new sessions', 0),
('Prof. Michael Chen', 'Career Counselling', '12 years', 'busy', 'In session with student', 3),
('Dr. Priya Sharma', 'Mental Health', '6 years', 'available', 'Reviewing student profiles', 0),
('Mr. David Brown', 'Technical Skills', '10 years', 'busy', 'Conducting group session', 5),
('Dr. Lisa Johnson', 'Academic Planning', '9 years', 'busy', 'In session with student', 2),
('Prof. Raj Patel', 'Industry Guidance', '15 years', 'available', 'Preparing session materials', 0),
('Dr. Emily Davis', 'Personal Development', '7 years', 'available', 'Available for new sessions', 0),
('Mr. James Miller', 'Skill Assessment', '11 years', 'busy', 'Evaluating student assessments', 4),
('Dr. Anita Kumar', 'Career Planning', '5 years', 'offline', 'Off duty', 0),
('Prof. Robert Taylor', 'Academic Support', '13 years', 'offline', 'Off duty', 0);