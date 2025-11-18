// Counsellors data
const counsellors = [
    { name: "Dr. Sarah Wilson", specialty: "Academic Guidance", status: "available", experience: "8 years" },
    { name: "Prof. Michael Chen", specialty: "Career Counselling", status: "busy", experience: "12 years" },
    { name: "Dr. Priya Sharma", specialty: "Mental Health", status: "available", experience: "6 years" },
    { name: "Mr. David Brown", specialty: "Technical Skills", status: "available", experience: "10 years" },
    { name: "Dr. Lisa Johnson", specialty: "Academic Planning", status: "busy", experience: "9 years" },
    { name: "Prof. Raj Patel", specialty: "Industry Guidance", status: "available", experience: "15 years" },
    { name: "Dr. Emily Davis", specialty: "Personal Development", status: "available", experience: "7 years" },
    { name: "Mr. James Miller", specialty: "Skill Assessment", status: "busy", experience: "11 years" },
    { name: "Dr. Anita Kumar", specialty: "Career Planning", status: "available", experience: "5 years" },
    { name: "Prof. Robert Taylor", specialty: "Academic Support", status: "available", experience: "13 years" }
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
    
    loadStudentData();
    loadCounsellors();
});

// Load student data from localStorage
function loadStudentData() {
    // Get logged-in student name
    const currentStudentName = localStorage.getItem('currentStudentName') || 'Rahul Sharma';
    
    // Find current student data by name
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    let userData = registeredUsers.find(user => `${user.firstName} ${user.lastName}` === currentStudentName);
    
    // Ensure userData has all required fields
    if (userData) {
        userData.averageMarks = userData.averageMarks || '86.89';
        userData.allocatedBranch = userData.allocatedBranch || 'B.Tech CSE';
        userData.preferredBranch = userData.preferredBranch || 'B.Tech CSE';
    } else {
        userData = {
            id: 'BIAS123456',
            firstName: currentStudentName.split(' ')[0] || 'Student',
            lastName: currentStudentName.split(' ')[1] || 'User',
            email: 'student@gmail.com',
            phone: '9876543210',
            averageMarks: '86.89',
            allocatedBranch: 'B.Tech CSE',
            preferredBranch: 'B.Tech CSE'
        };
    }
    
    document.getElementById('studentName').textContent = userData.firstName + ' ' + userData.lastName;
    
    // Load profile details
    const profileDetails = document.getElementById('profileDetails');
    profileDetails.innerHTML = `
        <div class="profile-card">
            <h3>Personal Information</h3>
            <p><strong>Name:</strong> ${userData.firstName} ${userData.lastName}</p>
            <p><strong>Email:</strong> ${userData.email}</p>
            <p><strong>Phone:</strong> ${userData.phone}</p>
            <p><strong>Student ID:</strong> ${userData.id}</p>
            <p><strong>Average Marks:</strong> ${userData.averageMarks}%</p>
            <p><strong>Allocated Branch:</strong> <span style="color: ${userData.allocatedBranch === 'Not Allocated' ? '#dc2626' : '#059669'}; font-weight: 600;">${userData.allocatedBranch}</span></p>
            <p><strong>Preferred Branch:</strong> ${userData.preferredBranch}</p>
        </div>
    `;
}

// Load counsellors
function loadCounsellors() {
    const counsellorsList = document.getElementById('counsellorsList');
    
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
            <p><strong>Experience:</strong> ${counsellor.experience}</p>
            <button class="pay-btn" onclick="bookCounsellor('${counsellor.name}')" 
                    ${counsellor.status === 'busy' ? 'disabled' : ''}>
                ${counsellor.status === 'busy' ? 'Busy' : 'Book Session'}
            </button>
        </div>
    `).join('');
}

// Book counsellor
function bookCounsellor(name) {
    // Store selected counsellor for after payment
    localStorage.setItem('selectedCounsellor', name);
    // Redirect to payment page
    window.location.href = 'payment.html';
}

// Process payment
function processPayment(type) {
    const amount = type === 'basic' ? 2000 : 5000;
    alert(`Processing payment of ₹${amount}. Redirecting to payment gateway...`);
    
    // Simulate payment success
    setTimeout(() => {
        alert('Payment successful! Your counselling session has been booked.');
    }, 2000);
}

// Download student details as TXT file
function downloadStudentDetails() {
    // Get logged-in student name
    const currentStudentName = localStorage.getItem('currentStudentName') || 'Rahul Sharma';
    
    // Find current student data by name
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    let userData = registeredUsers.find(user => `${user.firstName} ${user.lastName}` === currentStudentName);
    
    // If not found, use sample data for demo
    if (!userData) {
        userData = {
            id: 'BIAS123456',
            firstName: 'Piyush',
            lastName: 'Naithani', 
            email: 'piyush.naithani@gmail.com',
            phone: '9876543210',
            class10Institute: 'Delhi Public School',
            class10Stream: 'Science',
            class10Board: 'CBSE',
            class10Percentage: '85.60',
            class10Year: '2020',
            class12Institute: 'Modern School Delhi',
            class12Stream: 'PCM',
            class12Board: 'CBSE', 
            class12Percentage: '88.40',
            class12Year: '2022',
            hasJee: true,
            jeeRollNumber: 'JEE2022001',
            jeeYear: '2022',
            jeePercentile: '85.67',
            preferredBranch: 'B.Tech CSE',
            allocatedBranch: 'B.Tech CSE',
            averageMarks: '86.89',
            registrationDate: new Date().toISOString()
        };
    }
    
    // Create comprehensive student details content
    const studentDetails = `
===============================================
    BIRLA INSTITUTE OF APPLIED SCIENCES
         STUDENT DETAILS REPORT
===============================================

STUDENT INFORMATION:
-------------------
Student ID: ${userData.id}
Name: ${userData.firstName} ${userData.lastName}
Email: ${userData.email}
Phone: ${userData.phone}
Registration Date: ${new Date(userData.registrationDate).toLocaleDateString()}

CLASS 10TH ACADEMIC RECORD:
--------------------------
Institute Name: ${userData.class10Institute}
Stream: ${userData.class10Stream}
Board: ${userData.class10Board}
Percentage/CGPA: ${userData.class10Percentage}%
Passing Year: ${userData.class10Year}

CLASS 12TH ACADEMIC RECORD:
--------------------------
Institute Name: ${userData.class12Institute}
Stream: ${userData.class12Stream}
Board: ${userData.class12Board}
Percentage/CGPA: ${userData.class12Percentage}%
Passing Year: ${userData.class12Year}

JEE EXAMINATION DETAILS:
-----------------------
JEE Appeared: ${userData.hasJee ? 'Yes' : 'No'}
JEE Roll Number: ${userData.jeeRollNumber || 'N/A'}
JEE Exam Year: ${userData.jeeYear || 'N/A'}
JEE Percentile/Rank: ${userData.jeePercentile || 'N/A'}

COURSE PREFERENCE & ALLOCATION:
------------------------------
Preferred Course: ${userData.preferredBranch}
Allocated Course: ${userData.allocatedBranch}
Average Marks: ${userData.averageMarks}%
Lateral Entry: ${userData.isLateralEntry ? 'Yes' : 'No'}

COUNSELLING STATUS:
------------------
Counselling Status: In Progress
Assigned Counsellor: Prof. Rajesh Kumar
Session Mode: Video Call

PAYMENT INFORMATION:
-------------------
Counselling Fee: ₹2,000
Payment Status: Pending

===============================================
Generated on: ${new Date().toLocaleString()}
This is an official document from BIAS Portal
===============================================
    `;
    
    // Create and download TXT file
    const blob = new Blob([studentDetails], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BIAS_Student_Details_${userData.id || 'BIAS123456'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    alert('Student details downloaded successfully!');
}

// Download PDF functionality
function downloadPDF() {
    downloadStudentDetails();
}

// Legacy PDF function
function downloadPDFOld() {
    const userData = JSON.parse(localStorage.getItem('pendingRegistration') || '{}');
    
    // Create PDF content
    const pdfContent = `
BIRLA INSTITUTE OF APPLIED SCIENCES
Student Details Report

Personal Information:
Name: ${userData.firstName} ${userData.lastName || ''}
Email: ${userData.email || 'N/A'}
Phone: ${userData.phone || 'N/A'}
Student ID: ${userData.id || 'N/A'}

Academic Information:
Branch: ${userData.branch || 'N/A'}
Year: ${userData.year || 'N/A'}
Roll Number: ${userData.rollNumber || 'N/A'}

Class 10th Details:
Institute: ${userData.class10Institute || 'N/A'}
Stream: ${userData.class10Stream || 'N/A'}
Board: ${userData.class10Board || 'N/A'}
Percentage: ${userData.class10Percentage || 'N/A'}
Year: ${userData.class10Year || 'N/A'}

Class 12th Details:
Institute: ${userData.class12Institute || 'N/A'}
Stream: ${userData.class12Stream || 'N/A'}
Board: ${userData.class12Board || 'N/A'}
Percentage: ${userData.class12Percentage || 'N/A'}
Year: ${userData.class12Year || 'N/A'}

JEE Details:
Roll Number: ${userData.jeeRollNumber || 'N/A'}
Year: ${userData.jeeYear || 'N/A'}
Percentile/Rank: ${userData.jeePercentile || 'N/A'}

Registration Date: ${userData.registrationDate || 'N/A'}
    `;
    
    // Create and download file
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BIAS_Student_Details_${userData.id || 'Unknown'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}