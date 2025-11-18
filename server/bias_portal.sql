-- Check if table created successfully
SELECT COUNT(*) FROM students;

-- View first 5 records
SELECT * FROM students LIMIT 5;

-- Run the summary query
SELECT 
    preferred_course,
    COUNT(*) as total_students,
    COUNT(CASE WHEN status = 'Completed' THEN 1 END) as completed,
    COUNT(CASE WHEN status = 'In Progress' THEN 1 END) as in_progress,
    COUNT(CASE WHEN status = 'Waiting' THEN 1 END) as waiting
FROM students 
GROUP BY preferred_course
ORDER BY total_students DESC;