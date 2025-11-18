// Chatbot functionality
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbot.style.display = chatbot.style.display === 'flex' ? 'none' : 'flex';
}

function sendMessage() {
    const input = document.getElementById('chatbot-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    const message = input.value.trim();
    
    if (message) {
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'user-message';
        userMessage.innerHTML = `<p>${message}</p>`;
        messagesContainer.appendChild(userMessage);
        
        // Clear input
        input.value = '';
        
        // Add bot response after delay
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'bot-message';
            botMessage.innerHTML = `<p>${getBotResponse(message)}</p>`;
            messagesContainer.appendChild(botMessage);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 1000);
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

function getBotResponse(message) {
    const responses = {
        'hello': 'Hello! Welcome to BIAS Portal. How can I assist you today?',
        'courses': 'We offer B.Tech in CSE, ECE, and EE. ME, IT, and Civil are proposed for future.',
        'eligibility': 'Eligibility: Regular B.Tech - 12th with PCM (60%+). JEE candidates get priority. Lateral Entry - Diploma in relevant field (60%+). Age limit: 17-25 years.',
        'counsellor': 'Our counsellors: Dr. Sarah Johnson (Academic), Prof. Michael Chen (Career), Dr. Priya Sharma (Mental Health), Mr. Rajesh Kumar (Technical), Dr. Lisa Anderson (Research), Prof. Amit Patel (Industry), Dr. Emily Davis (Student Affairs), Mr. Vikram Singh (Placement), Dr. Maria Garcia (International), Prof. David Wilson (Innovation).',
        'jee': 'JEE candidates get higher priority for B.Tech admissions. Non-JEE candidates are also accepted but with lower priority.',
        'lateral': 'Lateral Entry: For diploma holders. Direct admission to 2nd year B.Tech. Requires 60%+ in diploma with relevant branch.',
        'fees': 'Fee structure varies by course. Contact our admission office at +91 11 2345 6789 for detailed fee information.',
        'placement': 'We have 95% placement rate with top companies. Our placement cell provides training and job assistance.',
        'hostel': 'Hostel facilities available for both boys and girls with modern amenities and 24/7 security.',
        'scholarship': 'Merit-based scholarships available for top performers. Financial aid for economically weaker sections.',
        'admission': 'Apply through our student signup page. Submit documents, appear for counselling, and get course allocation based on merit.',
        'counselling': 'Services: Academic guidance, career counselling, mental health support, and group sessions.',
        'contact': 'Contact: +91 11 2345 6789, counselling@bias.edu.in, Birla Institute Campus, Tech City, India - 110001',
        'default': 'Ask me about: eligibility, counsellors, courses, JEE, lateral entry, fees, placement, hostel, scholarship, or admission process!'
    };
    
    const lowerMessage = message.toLowerCase();
    for (let key in responses) {
        if (lowerMessage.includes(key)) {
            return responses[key];
        }
    }
    return responses.default;
}

// Allow Enter key to send message
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatbot-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Testimonial slider functionality
let currentTestimonial = 1;

function changeSlide(direction) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentTestimonial - 1].classList.remove('active');
    dots[currentTestimonial - 1].classList.remove('active');
    
    currentTestimonial += direction;
    
    if (currentTestimonial > slides.length) {
        currentTestimonial = 1;
    } else if (currentTestimonial < 1) {
        currentTestimonial = slides.length;
    }
    
    slides[currentTestimonial - 1].classList.add('active');
    dots[currentTestimonial - 1].classList.add('active');
}

function currentSlide(n) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentTestimonial - 1].classList.remove('active');
    dots[currentTestimonial - 1].classList.remove('active');
    
    currentTestimonial = n;
    
    slides[currentTestimonial - 1].classList.add('active');
    dots[currentTestimonial - 1].classList.add('active');
}

// Auto-advance testimonials
setInterval(() => {
    changeSlide(1);
}, 5000);

// Mobile navigation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
});