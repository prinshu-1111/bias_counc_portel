// Form validation rules
const validationRules = {
    firstName: {
        required: true,
        minLength: 2,
        pattern: /^[a-zA-Z\s]+$/,
        message: 'First name must contain only letters and be at least 2 characters'
    },
    lastName: {
        required: true,
        minLength: 2,
        pattern: /^[a-zA-Z\s]+$/,
        message: 'Last name must contain only letters and be at least 2 characters'
    },
    email: {
        required: true,
        pattern: /^[a-zA-Z][a-zA-Z0-9._%+-]*@gmail\.com$/,
        message: 'Email must be a valid Gmail address without numbers after @ (e.g., student@gmail.com)'
    },
    phone: {
        required: true,
        pattern: /^[0-9]{10}$/,
        message: 'Phone number must be exactly 10 digits'
    },
    schoolName: {
        required: true,
        minLength: 3,
        message: 'School name must be at least 3 characters'
    },
    class10Institute: {
        required: true,
        minLength: 3,
        message: 'Institute name must be at least 3 characters'
    },
    class10Stream: {
        required: true,
        message: 'Stream is required'
    },
    class10Board: {
        required: true,
        message: 'Board is required'
    },
    class10Percentage: {
        required: true,
        message: 'Percentage/CGPA is required'
    },
    class10Year: {
        required: true,
        pattern: /^(19|20)\d{2}$/,
        message: 'Enter valid year (e.g., 2020)'
    },
    class12Institute: {
        required: true,
        minLength: 3,
        message: 'Institute name must be at least 3 characters'
    },
    class12Stream: {
        required: true,
        message: 'Stream is required'
    },
    class12Board: {
        required: true,
        message: 'Board is required'
    },
    class12Percentage: {
        required: true,
        message: 'Percentage/CGPA is required'
    },
    class12Year: {
        required: true,
        pattern: /^(19|20)\d{2}$/,
        message: 'Enter valid year (e.g., 2022)'
    },
    jeeRollNumber: {
        required: true,
        minLength: 5,
        message: 'JEE roll number must be at least 5 characters'
    },
    jeeYear: {
        required: true,
        pattern: /^(19|20)\d{2}$/,
        message: 'Enter valid year (e.g., 2023)'
    },
    jeePercentile: {
        required: true,
        message: 'Percentile/Rank is required'
    },

    branch: {
        required: true,
        message: 'Please select your preferred branch'
    },
    year: {
        required: true,
        message: 'Please select your academic year'
    },
    rollNumber: {
        required: true,
        minLength: 3,
        message: 'Roll number must be at least 3 characters'
    },
    signupPassword: {
        required: true,
        minLength: 8,
        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
        message: 'Password must contain at least 8 characters with uppercase, lowercase, number and special character'
    },
    confirmPassword: {
        required: true,
        message: 'Please confirm your password'
    }
};

// Real-time validation
function setupRealTimeValidation() {
    Object.keys(validationRules).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.addEventListener('blur', () => validateField(fieldName));
            field.addEventListener('input', () => {
                if (fieldName === 'signupPassword') {
                    updatePasswordStrength(field.value);
                }
                if (fieldName === 'confirmPassword') {
                    validatePasswordMatch();
                }
                clearFieldError(fieldName);
            });
        }
    });
}

// Validate individual field
function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const rule = validationRules[fieldName];
    const value = field.value.trim();
    
    if (rule.required && !value) {
        showFieldError(fieldName, 'This field is required');
        return false;
    }
    
    if (value && rule.minLength && value.length < rule.minLength) {
        showFieldError(fieldName, rule.message);
        return false;
    }
    
    if (value && rule.pattern && !rule.pattern.test(value)) {
        showFieldError(fieldName, rule.message);
        return false;
    }
    
    if (fieldName.includes('Percentage')) {
        const marks = parseFloat(value);
        if (isNaN(marks) || marks < 0 || marks > 100) {
            showFieldError(fieldName, 'Marks must be between 0 and 100');
            return false;
        }
    }
    
    if (fieldName === 'email') {
        if (checkUserExists(value)) {
            showFieldError(fieldName, 'User with this email already exists');
            return false;
        }
    }
    
    if (fieldName === 'confirmPassword') {
        return validatePasswordMatch();
    }
    
    showFieldSuccess(fieldName);
    return true;
}



// Password strength meter
function updatePasswordStrength(password) {
    const strengthFill = document.getElementById('strength-fill');
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 12.5;
    if (/[@$!%*?&]/.test(password)) strength += 12.5;
    
    strengthFill.style.width = strength + '%';
    
    if (strength < 50) {
        strengthFill.className = 'strength-fill strength-weak';
    } else if (strength < 75) {
        strengthFill.className = 'strength-fill strength-medium';
    } else {
        strengthFill.className = 'strength-fill strength-strong';
    }
}

// Validate password match
function validatePasswordMatch() {
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (confirmPassword && password !== confirmPassword) {
        showFieldError('confirmPassword', 'Passwords do not match');
        return false;
    } else if (confirmPassword && password === confirmPassword) {
        showFieldSuccess('confirmPassword');
        return true;
    }
    return true;
}

// Signup form with validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signupForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const branch = document.getElementById('branch').value;
            
            // Validate required fields
            if (!firstName || firstName.length < 2) {
                alert('First name must be at least 2 characters');
                return;
            }
            if (!lastName || lastName.length < 2) {
                alert('Last name must be at least 2 characters');
                return;
            }
            if (!email || !email.includes('@')) {
                alert('Please enter a valid email address');
                return;
            }
            if (!phone || phone.length !== 10 || !/^[0-9]+$/.test(phone)) {
                alert('Phone number must be exactly 10 digits');
                return;
            }
            if (!branch) {
                alert('Please select a preferred course');
                return;
            }
            
            // JEE validation for regular courses
            if (branch && !branch.includes('-le')) {
                const hasJee = document.querySelector('input[name="hasJee"]:checked');
                if (!hasJee) {
                    alert('Please specify if you appeared for JEE examination');
                    return;
                }
                if (hasJee.value === 'yes') {
                    const jeeRoll = document.getElementById('jeeRollNumber').value.trim();
                    const jeeYear = document.getElementById('jeeYear').value.trim();
                    const jeePercentile = document.getElementById('jeePercentile').value.trim();
                    
                    if (!jeeRoll || jeeRoll.length < 5) {
                        alert('JEE roll number must be at least 5 characters');
                        return;
                    }
                    if (!jeeYear || !/^20\d{2}$/.test(jeeYear)) {
                        alert('Please enter a valid JEE exam year (e.g., 2023)');
                        return;
                    }
                    if (!jeePercentile) {
                        alert('Please enter JEE percentile or rank');
                        return;
                    }
                }
            }
            
            if (!password || password.length < 8) {
                alert('Password must be at least 8 characters');
                return;
            }
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            const submitBtn = document.getElementById('signupBtn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoading = submitBtn.querySelector('.btn-loading');
            
            // Show loading state
            btnText.style.display = 'none';
            btnLoading.style.display = 'flex';
            submitBtn.disabled = true;
            
            // Simulate processing
            setTimeout(() => {
                alert('Registration successful! Redirecting to login...');
                window.location.href = 'student-login.html?autoLogin=true';
            }, 2000);
        });
    }
});

// Check if user already exists
function checkUserExists(email) {
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return existingUsers.some(user => user.email === email);
}



// Show message function
function showMessage(text, type) {
    document.querySelectorAll('.message').forEach(msg => msg.remove());
    
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    const form = document.querySelector('.auth-form');
    form.insertBefore(message, form.firstChild);
    
    // Scroll to top to show message
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Course allocation function
async function allocateCourse(studentId, userData) {
    try {
        const marks12th = parseFloat(userData.class12Percentage) || 0;
        const stream = userData.class12Stream?.toLowerCase() || '';
        const preferredCourse = userData.preferredBranch?.toLowerCase() || '';
        
        let allocatedCourse = '';
        let message = '';
        let status = 'eligible';
        
        // Course allocation logic
        if (preferredCourse.includes('cse') || preferredCourse.includes('computer')) {
            if (marks12th >= 70 && stream.includes('science')) {
                allocatedCourse = 'B.Tech CSE';
                message = 'Congratulations! You are eligible for B.Tech in Computer Science Engineering.';
            } else {
                allocatedCourse = 'B.Tech ECE';
                message = 'You did not meet the cutoff for CSE. You are eligible for ECE instead.';
                status = 'alternative';
            }
        } else if (preferredCourse.includes('ece') || preferredCourse.includes('electronics')) {
            if (marks12th >= 65 && stream.includes('science')) {
                allocatedCourse = 'B.Tech ECE';
                if (marks12th >= 80) {
                    message = 'You are eligible for B.Tech CSE too. Would you like to reconsider?';
                    status = 'upgrade_available';
                } else {
                    message = 'ECE seat allocated successfully.';
                }
            } else {
                allocatedCourse = 'BCA';
                message = 'You did not meet ECE requirements. BCA is available.';
                status = 'alternative';
            }
        } else {
            if (marks12th >= 60) {
                allocatedCourse = 'BCA';
                if (marks12th >= 80) {
                    message = 'You are eligible for B.Tech too. Would you like to reconsider?';
                    status = 'upgrade_available';
                } else {
                    message = 'BCA seat allocated successfully.';
                }
            } else {
                allocatedCourse = 'Not Eligible';
                message = 'You are not eligible for any course. Please contact counseling cell.';
                status = 'not_eligible';
            }
        }
        
        // Show allocation result modal
        showAllocationModal({
            studentName: `${userData.firstName} ${userData.lastName}`,
            preferredCourse: userData.preferredBranch,
            allocatedCourse,
            message,
            status
        });
        
    } catch (error) {
        console.error('Course allocation error:', error);
        showMessage('Course allocation failed. Please contact support.', 'error');
    }
}

// Show allocation result modal
function showAllocationModal(result) {
    const modal = document.createElement('div');
    modal.className = 'allocation-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header ${result.status}">
                <h3>Course Allocation Result</h3>
                <button class="close-btn" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p><strong>Name:</strong> ${result.studentName}</p>
                <p><strong>Preferred Course:</strong> ${result.preferredCourse}</p>
                <p><strong>Allocated Course:</strong> ${result.allocatedCourse}</p>
                <p><strong>Message:</strong> ${result.message}</p>
            </div>
            <div class="modal-footer">
                ${result.status === 'eligible' ? 
                    '<button class="confirm-btn" onclick="confirmSeat()" style="background: #059669; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 8px; cursor: pointer; margin-right: 1rem;">Confirm Seat</button>' : 
                    ''}
                ${result.status === 'upgrade_available' ? 
                    '<button class="upgrade-btn" onclick="viewRecommendations()" style="background: #f59e0b; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 8px; cursor: pointer; margin-right: 1rem;">View Recommendations</button>' : 
                    ''}
                ${result.status === 'not_eligible' ? 
                    '<button class="counseling-btn" onclick="requestCounseling()" style="background: #dc2626; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 8px; cursor: pointer; margin-right: 1rem;">Request Manual Counseling</button>' : 
                    ''}
                <button class="close-btn-footer" onclick="closeModal()" style="background: #6b7280; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 8px; cursor: pointer;">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .allocation-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        .allocation-modal .modal-content {
            background: white;
            border-radius: 12px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        .allocation-modal .modal-header {
            padding: 1.5rem;
            border-bottom: 1px solid #e5e7eb;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .allocation-modal .modal-header.eligible { background: #dcfce7; }
        .allocation-modal .modal-header.upgrade_available { background: #fef3c7; }
        .allocation-modal .modal-header.alternative { background: #fed7aa; }
        .allocation-modal .modal-header.not_eligible { background: #fecaca; }
        .allocation-modal .modal-body {
            padding: 1.5rem;
        }
        .allocation-modal .modal-body p {
            margin: 0.5rem 0;
        }
        .allocation-modal .modal-footer {
            padding: 1.5rem;
            border-top: 1px solid #e5e7eb;
            text-align: right;
        }
        .allocation-modal .close-btn {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);
}

// Modal action functions
function closeModal() {
    const modal = document.querySelector('.allocation-modal');
    if (modal) {
        modal.remove();
        // Auto-login and redirect to dashboard
        setTimeout(() => {
            showMessage('Redirecting to login...', 'success');
            setTimeout(() => {
                window.location.href = 'student-login.html?autoLogin=true';
            }, 1000);
        }, 500);
    }
}

function confirmSeat() {
    showMessage('Seat confirmed successfully! Redirecting to dashboard...', 'success');
    setTimeout(() => {
        window.location.href = 'student-dashboard.html';
    }, 2000);
}

function viewRecommendations() {
    showMessage('Redirecting to course recommendations...', 'success');
    setTimeout(() => {
        window.location.href = 'student-dashboard.html';
    }, 2000);
}

function requestCounseling() {
    showMessage('Manual counseling request submitted. Redirecting to dashboard...', 'success');
    setTimeout(() => {
        window.location.href = 'student-dashboard.html';
    }, 2000);
}

// Toggle password visibility
function togglePassword(fieldId) {
    const passwordField = document.getElementById(fieldId);
    const toggleBtn = passwordField.parentElement.querySelector('.toggle-password i');
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleBtn.className = 'fas fa-eye-slash';
    } else {
        passwordField.type = 'password';
        toggleBtn.className = 'fas fa-eye';
    }
}