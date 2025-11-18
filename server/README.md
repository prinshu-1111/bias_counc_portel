# BIAS Portal Backend Setup

## Step 1: Install Dependencies
```bash
cd server
npm install
```

## Step 2: Setup PostgreSQL Database
1. Open pgAdmin
2. Create new database called `bias_portal`
3. Run the SQL commands from `database.sql` file

## Step 3: Configure Database Connection
1. Open `server.js`
2. Change line 15: Replace `'your_password'` with your PostgreSQL password
3. Make sure database name is `bias_portal`

## Step 4: Start Server
```bash
npm start
```
Server will run on http://localhost:3000

## Step 5: Update Frontend
The JavaScript files need to be updated to use API calls instead of localStorage.

## API Endpoints:
- POST `/api/register` - Student registration
- POST `/api/login` - Student login  
- GET `/api/counsellors` - Get all counsellors
- GET `/api/students` - Get all students (admin)

## Database Tables:
1. **users** - Login credentials
2. **student_details** - Student information
3. **counsellors** - Counsellor data