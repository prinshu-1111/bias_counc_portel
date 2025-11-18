const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'bias_portal',
    password: '0000', // Change this to your PostgreSQL password
    port: 5432,
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error connecting to database:', err);
    } else {
        console.log('Connected to PostgreSQL database');
        release();
    }
});

// Routes

// 1. Student Registration
app.post('/api/register', async (req, res) => {
    try {
        const {
            firstName, lastName, email, phone, signupPassword,
            class10Institute, class10Stream, class10Board, class10Percentage, class10Year,
            class12Institute, class12Stream, class12Board, class12Percentage, class12Year,
            jeeRollNumber, jeeYear, jeePercentile, branch, year, rollNumber
        } = req.body;

        // Check if user already exists
        const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(signupPassword, 10);

        // Create user
        const userResult = await pool.query(
            'INSERT INTO users (email, password, user_type) VALUES ($1, $2, $3) RETURNING id',
            [email, hashedPassword, 'student']
        );

        // Generate student ID
        const studentId = 'BIAS' + Date.now().toString().slice(-6);

        // Create student details
        await pool.query(`
            INSERT INTO student_details (
                student_id, user_id, first_name, last_name, phone,
                class10_institute, class10_stream, class10_board, class10_percentage, class10_year,
                class12_institute, class12_stream, class12_board, class12_percentage, class12_year,
                jee_roll_number, jee_year, jee_percentile, preferred_branch, academic_year, roll_number
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21)
        `, [
            studentId, userResult.rows[0].id, firstName, lastName, phone,
            class10Institute, class10Stream, class10Board, class10Percentage, class10Year,
            class12Institute, class12Stream, class12Board, class12Percentage, class12Year,
            jeeRollNumber, jeeYear, jeePercentile, branch, year, rollNumber
        ]);

        res.json({ success: true, studentId });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// 2. Student Login
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            return res.status(400).json({ error: 'User not found' });
        }

        const user = userResult.rows[0];
        const validPassword = await bcrypt.compare(password, user.password);
        
        if (!validPassword) {
            return res.status(400).json({ error: 'Invalid password' });
        }

        // Get student details
        const studentResult = await pool.query('SELECT * FROM student_details WHERE user_id = $1', [user.id]);
        
        res.json({ 
            success: true, 
            user: { id: user.id, email: user.email, type: user.user_type },
            student: studentResult.rows[0] || null
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// 3. Get Counsellors
app.get('/api/counsellors', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM counsellors ORDER BY counsellor_id');
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching counsellors:', error);
        res.status(500).json({ error: 'Failed to fetch counsellors' });
    }
});

// 4. Course Allocation
app.post('/api/allocate-course', async (req, res) => {
    try {
        const { studentId } = req.body;
        
        const studentResult = await pool.query(`
            SELECT * FROM student_details WHERE student_id = $1
        `, [studentId]);
        
        if (studentResult.rows.length === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        
        const student = studentResult.rows[0];
        const preferredCourse = student.preferred_branch?.toLowerCase() || '';
        const isLateralEntry = student.is_lateral_entry || false;
        
        let allocatedCourse = '';
        let message = '';
        let status = 'eligible';
        
        if (isLateralEntry) {
            // Lateral Entry Logic
            const diplomaBranch = student.diploma_branch?.toLowerCase() || '';
            const diplomaName = student.diploma_degree_name?.toLowerCase() || '';
            const diplomaPercentage = parseFloat(student.diploma_percentage) || 0;
            
            if (preferredCourse.includes('cse-le') || (preferredCourse.includes('cse') && isLateralEntry)) {
                const cseEligible = (
                    diplomaBranch.includes('cs') || diplomaBranch.includes('it') || 
                    diplomaBranch.includes('computer') || diplomaBranch.includes('information') ||
                    diplomaName.includes('bca') || diplomaName.includes('b.sc computer') || diplomaName.includes('b.sc it')
                ) && diplomaPercentage >= 50;
                
                if (cseEligible) {
                    allocatedCourse = 'B.Tech CSE (Lateral Entry)';
                    message = 'You are eligible for Lateral Entry (Direct 2nd Year) in B.Tech CSE.';
                } else {
                    allocatedCourse = 'Not Eligible';
                    message = 'You are not eligible for lateral entry into CSE. Please contact the counseling cell.';
                    status = 'not_eligible';
                }
            } else if (preferredCourse.includes('ece-le') || (preferredCourse.includes('ece') && isLateralEntry)) {
                const eceEligible = (
                    diplomaBranch.includes('ece') || diplomaBranch.includes('electronics') || 
                    diplomaBranch.includes('electrical') || diplomaBranch.includes('communication')
                ) && diplomaPercentage >= 50;
                
                if (eceEligible) {
                    allocatedCourse = 'B.Tech ECE (Lateral Entry)';
                    message = 'You are eligible for Lateral Entry (Direct 2nd Year) in B.Tech ECE.';
                } else {
                    allocatedCourse = 'Not Eligible';
                    message = 'You are not eligible for lateral entry into ECE. Please contact the counseling cell.';
                    status = 'not_eligible';
                }
            } else {
                allocatedCourse = 'Not Eligible';
                message = 'You are not eligible for lateral entry into the selected branch. Please contact the counseling cell.';
                status = 'not_eligible';
            }
        } else {
            // Regular Course Allocation Logic
            const marks12th = parseFloat(student.class12_percentage) || 0;
            const stream = student.class12_stream?.toLowerCase() || '';
            const hasJee = student.has_jee || false;
            
            if (preferredCourse.includes('cse') || preferredCourse.includes('computer')) {
                if (marks12th >= 70 && stream.includes('science')) {
                    if (hasJee) {
                        allocatedCourse = 'B.Tech CSE';
                        message = 'Congratulations! You are eligible for B.Tech CSE with JEE qualification.';
                    } else {
                        allocatedCourse = 'B.Tech CSE (Lower Priority)';
                        message = 'You are eligible for B.Tech CSE but with lower priority (No JEE). Admission subject to availability.';
                        status = 'lower_priority';
                    }
                } else {
                    allocatedCourse = 'BCA';
                    message = 'You did not meet B.Tech requirements. BCA is available.';
                    status = 'alternative';
                }
            } else if (preferredCourse.includes('ece') || preferredCourse.includes('electronics')) {
                if (marks12th >= 65 && stream.includes('science')) {
                    if (hasJee) {
                        allocatedCourse = 'B.Tech ECE';
                        message = 'Congratulations! You are eligible for B.Tech ECE with JEE qualification.';
                    } else {
                        allocatedCourse = 'B.Tech ECE (Lower Priority)';
                        message = 'You are eligible for B.Tech ECE but with lower priority (No JEE). Admission subject to availability.';
                        status = 'lower_priority';
                    }
                } else {
                    allocatedCourse = 'BCA';
                    message = 'You did not meet B.Tech requirements. BCA is available.';
                    status = 'alternative';
                }
            } else if (preferredCourse.includes('bca')) {
                if (marks12th >= 60) {
                    allocatedCourse = 'BCA';
                    message = 'BCA seat allocated successfully.';
                } else {
                    allocatedCourse = 'Not Eligible';
                    message = 'You are not eligible for BCA. Please contact counseling cell.';
                    status = 'not_eligible';
                }
            } else {
                allocatedCourse = 'Not Eligible';
                message = 'You are not eligible for any course. Please contact counseling cell.';
                status = 'not_eligible';
            }
        }
        
        // Save allocation result
        await pool.query(`
            INSERT INTO counseling_results (student_id, allocated_course, recommendation, message, status)
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT (student_id) DO UPDATE SET
            allocated_course = $2, recommendation = $3, message = $4, status = $5
        `, [studentId, allocatedCourse, preferredCourse, message, status]);
        
        res.json({ 
            success: true,
            studentName: `${student.first_name} ${student.last_name}`,
            preferredCourse: student.preferred_branch,
            allocatedCourse,
            message,
            status
        });
    } catch (error) {
        console.error('Course allocation error:', error);
        res.status(500).json({ error: 'Course allocation failed' });
    }
});

// 5. Get Students (for admin)
app.get('/api/students', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT student_id, first_name, last_name, preferred_branch, phone, email 
            FROM student_details 
            JOIN users ON student_details.user_id = users.id 
            ORDER BY registration_date DESC
        `);
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});