// Seat availability data
const seatAvailability = {
    'B.Tech CSE': { total: 180, occupied: 9, available: 171 },
    'B.Tech ECE': { total: 30, occupied: 8, available: 22 },
    'MCA': { total: 30, occupied: 0, available: 30 },
    'BCA': { total: 30, occupied: 8, available: 22 },
    'B.Tech CSE (LE)': { total: 10, occupied: 0, available: 10 },
    'B.Tech ECE (LE)': { total: 10, occupied: 0, available: 10 }
};

// Counsellors data with current activities
const counsellors = [
    { name: "Dr. Priya Sharma", specialty: "Academic Guidance", status: "available", activity: "Available for video calls", students: 0, mode: "Video Call" },
    { name: "Prof. Rajesh Kumar", specialty: "Career Counselling", status: "busy", activity: "Video session with BIAS123456", students: 3, mode: "Video Call" },
    { name: "Dr. Sunita Agarwal", specialty: "Mental Health", status: "available", activity: "Available for offline meetings", students: 0, mode: "Offline" },
    { name: "Mr. Vikram Singh", specialty: "Technical Skills", status: "busy", activity: "Offline group session", students: 5, mode: "Offline" },
    { name: "Dr. Kavita Joshi", specialty: "Academic Planning", status: "busy", activity: "Video session with BIAS789012", students: 2, mode: "Video Call" },
    { name: "Prof. Arjun Patel", specialty: "Industry Guidance", status: "available", activity: "Preparing video materials", students: 0, mode: "Video Call" },
    { name: "Dr. Meera Gupta", specialty: "Personal Development", status: "available", activity: "Available for offline sessions", students: 0, mode: "Offline" },
    { name: "Mr. Rohit Verma", specialty: "Skill Assessment", status: "busy", activity: "Online assessment review", students: 4, mode: "Video Call" },
    { name: "Dr. Neha Malhotra", specialty: "Career Planning", status: "offline", activity: "Off duty", students: 0, mode: "Video Call" },
    { name: "Prof. Sanjay Tiwari", specialty: "Academic Support", status: "offline", activity: "Off duty", students: 0, mode: "Offline" }
];

// Sample students data - 25 random students
const studentsData = [
    { id: "BIAS123456", name: "Rahul Sharma", branch: "CSE", status: "In Progress", counsellor: "Prof. Rajesh Kumar" },
    { id: "BIAS789012", name: "Priya Patel", branch: "ECE", status: "In Progress", counsellor: "Dr. Kavita Joshi" },
    { id: "BIAS345678", name: "Amit Kumar", branch: "BCA", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS901234", name: "Sneha Gupta", branch: "CSE", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS567890", name: "Vikash Singh", branch: "ECE", status: "Completed", counsellor: "Dr. Priya Sharma" },
    { id: "BIAS234567", name: "Anita Rao", branch: "BCA", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS678901", name: "Rohit Verma", branch: "CSE", status: "In Progress", counsellor: "Mr. Vikram Singh" },
    { id: "BIAS012345", name: "Kavya Nair", branch: "ECE", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS456789", name: "Arjun Reddy", branch: "CSE", status: "Completed", counsellor: "Dr. Meera Gupta" },
    { id: "BIAS890123", name: "Meera Joshi", branch: "ECE", status: "In Progress", counsellor: "Prof. Arjun Patel" },
    { id: "BIAS321654", name: "Karan Malhotra", branch: "BCA", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS654987", name: "Pooja Agarwal", branch: "CSE", status: "Completed", counsellor: "Dr. Priya Sharma" },
    { id: "BIAS987321", name: "Siddharth Jain", branch: "ECE", status: "In Progress", counsellor: "Mr. Rohit Verma" },
    { id: "BIAS147258", name: "Riya Kapoor", branch: "BCA", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS258369", name: "Harsh Agrawal", branch: "CSE", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS369147", name: "Divya Sinha", branch: "ECE", status: "Completed", counsellor: "Dr. Sunita Agarwal" },
    { id: "BIAS741852", name: "Nikhil Bansal", branch: "BCA", status: "In Progress", counsellor: "Prof. Rajesh Kumar" },
    { id: "BIAS852963", name: "Shreya Mishra", branch: "CSE", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS963741", name: "Varun Chopra", branch: "ECE", status: "Completed", counsellor: "Dr. Kavita Joshi" },
    { id: "BIAS159357", name: "Tanvi Bhatt", branch: "BCA", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS357951", name: "Akash Tiwari", branch: "CSE", status: "In Progress", counsellor: "Mr. Vikram Singh" },
    { id: "BIAS951753", name: "Nisha Pandey", branch: "ECE", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS753159", name: "Rohan Saxena", branch: "BCA", status: "Completed", counsellor: "Dr. Meera Gupta" },
    { id: "BIAS486273", name: "Isha Kulkarni", branch: "CSE", status: "Waiting", counsellor: "Not Assigned" },
    { id: "BIAS273486", name: "Yash Mehta", branch: "ECE", status: "In Progress", counsellor: "Prof. Arjun Patel" }
];

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                // Remove active class from all links and sections
                navLinks.forEach(l => l.classList.remove('active'));
                contentSections.forEach(s => s.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Show corresponding section
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
            }
        });
    });
    
    loadStudentsTable();
    loadCounsellorsAdmin();
    updateStats();
    loadSeatsAvailability();
});

// Load students table
function loadStudentsTable() {
    const tableBody = document.getElementById('studentsTableBody');
    
    tableBody.innerHTML = studentsData.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.branch}</td>
            <td>
                <span class="status-badge status-${student.status.toLowerCase().replace(' ', '-')}">
                    ${student.status}
                </span>
            </td>
            <td>${student.counsellor}</td>
        </tr>
    `).join('');
}

// Load counsellors for admin view
function loadCounsellorsAdmin() {
    const counsellorsList = document.getElementById('adminCounsellorsList');
    
    counsellorsList.innerHTML = counsellors.map(counsellor => `
        <div class="counsellor-card">
            <div class="counsellor-header">
                <div class="counsellor-avatar">
                    ${counsellor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                    <h4>${counsellor.name}</h4>
                    <p class="status-${counsellor.status}">${counsellor.status.toUpperCase()}</p>
                </div>
            </div>
            <p><strong>Specialty:</strong> ${counsellor.specialty}</p>
            <p><strong>Mode:</strong> <span style="color: ${counsellor.mode === 'Video Call' ? '#10b981' : '#f59e0b'}; font-weight: 600;">${counsellor.mode}</span></p>
            <p><strong>Current Activity:</strong> ${counsellor.activity}</p>
            <p><strong>Active Students:</strong> ${counsellor.students}</p>
            <div style="margin-top: 1rem;">
                <button class="pay-btn" onclick="assignStudent('${counsellor.name}')" 
                        ${counsellor.status !== 'available' ? 'disabled' : ''}>
                    ${counsellor.status === 'available' ? 'Assign Student' : 'Busy'}
                </button>
            </div>
        </div>
    `).join('');
}

// Update dashboard statistics
function updateStats() {
    // Calculate real-time stats
    const totalStudents = studentsData.length;
    const activeCounsellors = counsellors.filter(c => c.status !== 'offline').length;
    const queueStudents = studentsData.filter(s => s.status === 'In Queue').length;
    const completedStudents = studentsData.filter(s => s.status === 'Completed').length;
    
    // Update the stats in overview section
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 4) {
        statNumbers[0].textContent = totalStudents;
        statNumbers[1].textContent = `${activeCounsellors}/10`;
        statNumbers[2].textContent = queueStudents;
        statNumbers[3].textContent = completedStudents;
    }
}

// Assign student to counsellor
function assignStudent(counsellorName) {
    const waitingStudents = studentsData.filter(s => s.status === 'Waiting');
    
    if (waitingStudents.length > 0) {
        const student = waitingStudents[0];
        student.counsellor = counsellorName;
        student.status = 'In Progress';
        
        // Update counsellor status
        const counsellor = counsellors.find(c => c.name === counsellorName);
        if (counsellor) {
            counsellor.status = 'busy';
            counsellor.activity = `${counsellor.mode === 'Video Call' ? 'Video' : 'Offline'} session with ${student.id}`;
            counsellor.students += 1;
        }
        
        // Update seat allocation
        const seatAllocated = updateSeatAllocation(student.branch);
        const seatMessage = seatAllocated ? ' - Seat allocated!' : ' - No seats available!';
        
        alert(`Student ${student.name} (${student.id}) assigned to ${counsellorName} for ${counsellor.mode} counselling${seatMessage}`);
        
        // Refresh displays
        loadStudentsTable();
        loadCounsellorsAdmin();
        updateStats();
    } else {
        alert('No students waiting for counselling at the moment.');
    }
}

// Load seats availability
function loadSeatsAvailability() {
    const seatsGrid = document.getElementById('seatsGrid');
    if (!seatsGrid) return;
    
    seatsGrid.innerHTML = Object.entries(seatAvailability).map(([course, data]) => {
        const percentage = ((data.total - data.available) / data.total * 100).toFixed(1);
        const statusColor = data.available > 10 ? '#10b981' : data.available > 5 ? '#f59e0b' : '#ef4444';
        
        return `
            <div style="border: 2px solid ${statusColor}; border-radius: 12px; padding: 1.5rem; background: white; margin-bottom: 1rem;">
                <h4 style="margin: 0 0 1rem 0; color: #1f2937;">${course}</h4>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Total:</span><strong>${data.total}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Occupied:</span><strong style="color: #ef4444;">${data.occupied}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                    <span>Available:</span><strong style="color: ${statusColor};">${data.available}</strong>
                </div>
                <div style="background: #f3f4f6; border-radius: 8px; height: 8px; overflow: hidden;">
                    <div style="background: ${statusColor}; height: 100%; width: ${percentage}%; transition: width 0.3s;"></div>
                </div>
                <p style="margin: 0.5rem 0 0 0; font-size: 0.8rem; color: #6b7280;">${percentage}% filled</p>
            </div>
        `;
    }).join('');
}

// Update seat when student gets counselling
function updateSeatAllocation(studentBranch) {
    const branchMapping = {
        'CSE': 'B.Tech CSE',
        'ECE': 'B.Tech ECE', 
        'BCA': 'BCA'
    };
    
    const course = branchMapping[studentBranch];
    if (course && seatAvailability[course] && seatAvailability[course].available > 0) {
        seatAvailability[course].occupied += 1;
        seatAvailability[course].available -= 1;
        loadSeatsAvailability();
        return true;
    }
    return false;
}

// Auto-refresh data every 30 seconds
setInterval(() => {
    updateStats();
    loadSeatsAvailability();
}, 30000);