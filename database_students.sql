-- BIAS Portal Student Database
-- Complete student records for PostgreSQL

CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    class10_institute VARCHAR(100) NOT NULL,
    class10_stream VARCHAR(50) NOT NULL,
    class10_board VARCHAR(50) NOT NULL,
    class10_percentage DECIMAL(5,2) NOT NULL,
    class10_year INTEGER NOT NULL,
    class12_institute VARCHAR(100) NOT NULL,
    class12_stream VARCHAR(50) NOT NULL,
    class12_board VARCHAR(50) NOT NULL,
    class12_percentage DECIMAL(5,2) NOT NULL,
    class12_year INTEGER NOT NULL,
    preferred_course VARCHAR(100) NOT NULL,
    has_jee BOOLEAN DEFAULT FALSE,
    jee_roll_number VARCHAR(20),
    jee_year INTEGER,
    jee_percentile DECIMAL(5,2),
    allocated_course VARCHAR(100),
    counsellor_assigned VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Waiting',
    password VARCHAR(100) NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert 25 student records
INSERT INTO students (student_id, first_name, last_name, email, phone, class10_institute, class10_stream, class10_board, class10_percentage, class10_year, class12_institute, class12_stream, class12_board, class12_percentage, class12_year, preferred_course, has_jee, jee_roll_number, jee_year, jee_percentile, allocated_course, counsellor_assigned, status) VALUES

('BIAS123456', 'Rahul', 'Sharma', 'rahul.sharma@gmail.com', '9876543210', 'Delhi Public School', 'Science', 'CBSE', 85.60, 2020, 'Modern School Delhi', 'PCM', 'CBSE', 88.40, 2022, 'B.Tech CSE', TRUE, 'JEE2022001', 2022, 85.67, 'B.Tech CSE', 'Prof. Rajesh Kumar', 'In Progress'),

('BIAS789012', 'Priya', 'Patel', 'priya.patel@gmail.com', '9876543211', 'Kendriya Vidyalaya', 'Science', 'CBSE', 82.30, 2020, 'KV Gandhinagar', 'PCM', 'CBSE', 84.20, 2022, 'B.Tech ECE', TRUE, 'JEE2022002', 2022, 78.45, 'B.Tech ECE', 'Dr. Kavita Joshi', 'In Progress'),

('BIAS345678', 'Amit', 'Kumar', 'amit.kumar@gmail.com', '9876543212', 'DAV Public School', 'Commerce', 'CBSE', 78.90, 2020, 'DAV College', 'Commerce', 'CBSE', 79.60, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Not Assigned', 'Waiting'),

('BIAS901234', 'Sneha', 'Gupta', 'sneha.gupta@gmail.com', '9876543213', 'Ryan International', 'Science', 'CBSE', 89.20, 2020, 'Ryan International', 'PCM', 'CBSE', 91.80, 2022, 'B.Tech CSE', TRUE, 'JEE2022003', 2022, 92.34, 'B.Tech CSE', 'Not Assigned', 'Waiting'),

('BIAS567890', 'Vikash', 'Singh', 'vikash.singh@gmail.com', '9876543214', 'St. Xaviers School', 'Science', 'ICSE', 86.70, 2020, 'St. Xaviers College', 'PCM', 'ISC', 87.90, 2022, 'B.Tech ECE', TRUE, 'JEE2022004', 2022, 81.23, 'B.Tech ECE', 'Dr. Priya Sharma', 'Completed'),

('BIAS234567', 'Anita', 'Rao', 'anita.rao@gmail.com', '9876543215', 'Navodaya Vidyalaya', 'Arts', 'CBSE', 75.40, 2020, 'Government College', 'Arts', 'State Board', 76.80, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Not Assigned', 'Waiting'),

('BIAS678901', 'Rohit', 'Verma', 'rohit.verma@gmail.com', '9876543216', 'Army Public School', 'Science', 'CBSE', 88.50, 2020, 'APS Delhi Cantt', 'PCM', 'CBSE', 89.70, 2022, 'B.Tech CSE', TRUE, 'JEE2022005', 2022, 87.56, 'B.Tech CSE', 'Mr. Vikram Singh', 'In Progress'),

('BIAS012345', 'Kavya', 'Nair', 'kavya.nair@gmail.com', '9876543217', 'Chinmaya Vidyalaya', 'Science', 'CBSE', 83.60, 2020, 'Chinmaya College', 'PCB', 'CBSE', 85.30, 2022, 'B.Tech ECE', FALSE, NULL, NULL, NULL, 'B.Tech ECE', 'Not Assigned', 'Waiting'),

('BIAS456789', 'Arjun', 'Reddy', 'arjun.reddy@gmail.com', '9876543218', 'Bharatiya Vidya Bhavan', 'Science', 'State Board', 87.20, 2020, 'Intermediate College', 'MPC', 'State Board', 88.90, 2022, 'B.Tech CSE', TRUE, 'JEE2022006', 2022, 89.12, 'B.Tech CSE', 'Dr. Meera Gupta', 'Completed'),

('BIAS890123', 'Meera', 'Joshi', 'meera.joshi@gmail.com', '9876543219', 'Vidya Mandir', 'Science', 'CBSE', 84.80, 2020, 'Vidya Mandir Sr. Sec', 'PCM', 'CBSE', 86.40, 2022, 'B.Tech ECE', TRUE, 'JEE2022007', 2022, 83.67, 'B.Tech ECE', 'Prof. Arjun Patel', 'In Progress'),

('BIAS321654', 'Karan', 'Malhotra', 'karan.malhotra@gmail.com', '9876543220', 'DPS Gurgaon', 'Commerce', 'CBSE', 77.30, 2020, 'DPS Gurgaon', 'Commerce', 'CBSE', 78.90, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Not Assigned', 'Waiting'),

('BIAS654987', 'Pooja', 'Agarwal', 'pooja.agarwal@gmail.com', '9876543221', 'Convent of Jesus & Mary', 'Science', 'CBSE', 90.10, 2020, 'Jesus & Mary College', 'PCM', 'CBSE', 92.60, 2022, 'B.Tech CSE', TRUE, 'JEE2022008', 2022, 94.23, 'B.Tech CSE', 'Dr. Priya Sharma', 'Completed'),

('BIAS987321', 'Siddharth', 'Jain', 'siddharth.jain@gmail.com', '9876543222', 'Bal Bharati Public School', 'Science', 'CBSE', 85.90, 2020, 'Bal Bharati Sr. Sec', 'PCM', 'CBSE', 87.20, 2022, 'B.Tech ECE', TRUE, 'JEE2022009', 2022, 84.78, 'B.Tech ECE', 'Mr. Rohit Verma', 'In Progress'),

('BIAS147258', 'Riya', 'Kapoor', 'riya.kapoor@gmail.com', '9876543223', 'Modern Public School', 'Arts', 'CBSE', 74.60, 2020, 'Modern College', 'Humanities', 'CBSE', 76.20, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Not Assigned', 'Waiting'),

('BIAS258369', 'Harsh', 'Agrawal', 'harsh.agrawal@gmail.com', '9876543224', 'Springdales School', 'Science', 'CBSE', 86.40, 2020, 'Springdales College', 'PCM', 'CBSE', 88.10, 2022, 'B.Tech CSE', TRUE, 'JEE2022010', 2022, 86.89, 'B.Tech CSE', 'Not Assigned', 'Waiting'),

('BIAS369147', 'Divya', 'Sinha', 'divya.sinha@gmail.com', '9876543225', 'La Martiniere Girls School', 'Science', 'ICSE', 88.70, 2020, 'La Martiniere College', 'PCM', 'ISC', 90.30, 2022, 'B.Tech ECE', TRUE, 'JEE2022011', 2022, 88.45, 'B.Tech ECE', 'Dr. Sunita Agarwal', 'Completed'),

('BIAS741852', 'Nikhil', 'Bansal', 'nikhil.bansal@gmail.com', '9876543226', 'Amity International', 'Commerce', 'CBSE', 79.80, 2020, 'Amity University', 'Commerce', 'CBSE', 81.40, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Prof. Rajesh Kumar', 'In Progress'),

('BIAS852963', 'Shreya', 'Mishra', 'shreya.mishra@gmail.com', '9876543227', 'Mount Carmel School', 'Science', 'CBSE', 87.30, 2020, 'Mount Carmel College', 'PCM', 'CBSE', 89.60, 2022, 'B.Tech CSE', TRUE, 'JEE2022012', 2022, 87.92, 'B.Tech CSE', 'Not Assigned', 'Waiting'),

('BIAS963741', 'Varun', 'Chopra', 'varun.chopra@gmail.com', '9876543228', 'Blue Bells Public School', 'Science', 'CBSE', 84.20, 2020, 'Blue Bells Sr. Sec', 'PCM', 'CBSE', 86.80, 2022, 'B.Tech ECE', TRUE, 'JEE2022013', 2022, 82.34, 'B.Tech ECE', 'Dr. Kavita Joshi', 'Completed'),

('BIAS159357', 'Tanvi', 'Bhatt', 'tanvi.bhatt@gmail.com', '9876543229', 'Sardar Patel Vidyalaya', 'Arts', 'CBSE', 76.90, 2020, 'Sardar Patel College', 'Humanities', 'CBSE', 78.50, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Not Assigned', 'Waiting'),

('BIAS357951', 'Akash', 'Tiwari', 'akash.tiwari@gmail.com', '9876543230', 'Rajkiya Pratibha Vikas Vidyalaya', 'Science', 'CBSE', 89.60, 2020, 'RPVV Delhi', 'PCM', 'CBSE', 91.20, 2022, 'B.Tech CSE', TRUE, 'JEE2022014', 2022, 90.67, 'B.Tech CSE', 'Mr. Vikram Singh', 'In Progress'),

('BIAS951753', 'Nisha', 'Pandey', 'nisha.pandey@gmail.com', '9876543231', 'Loreto Convent', 'Science', 'ICSE', 85.40, 2020, 'Loreto College', 'PCB', 'ISC', 87.60, 2022, 'B.Tech ECE', FALSE, NULL, NULL, NULL, 'B.Tech ECE', 'Not Assigned', 'Waiting'),

('BIAS753159', 'Rohan', 'Saxena', 'rohan.saxena@gmail.com', '9876543232', 'Vasant Valley School', 'Commerce', 'CBSE', 80.70, 2020, 'Vasant Valley College', 'Commerce', 'CBSE', 82.30, 2022, 'BCA', FALSE, NULL, NULL, NULL, 'BCA', 'Dr. Meera Gupta', 'Completed'),

('BIAS486273', 'Isha', 'Kulkarni', 'isha.kulkarni@gmail.com', '9876543233', 'Cathedral & John Connon', 'Science', 'ICSE', 88.90, 2020, 'Cathedral College', 'PCM', 'ISC', 90.70, 2022, 'B.Tech CSE', TRUE, 'JEE2022015', 2022, 89.78, 'B.Tech CSE', 'Not Assigned', 'Waiting'),

('BIAS273486', 'Yash', 'Mehta', 'yash.mehta@gmail.com', '9876543234', 'Bombay Scottish School', 'Science', 'CBSE', 86.80, 2020, 'Bombay Scottish College', 'PCM', 'CBSE', 88.50, 2022, 'B.Tech ECE', TRUE, 'JEE2022016', 2022, 85.91, 'B.Tech ECE', 'Prof. Arjun Patel', 'In Progress');

-- Summary Query
SELECT 
    preferred_course,
    COUNT(*) as total_students,
    COUNT(CASE WHEN status = 'Completed' THEN 1 END) as completed,
    COUNT(CASE WHEN status = 'In Progress' THEN 1 END) as in_progress,
    COUNT(CASE WHEN status = 'Waiting' THEN 1 END) as waiting
FROM students 
GROUP BY preferred_course
ORDER BY total_students DESC;