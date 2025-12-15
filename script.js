// ==============================================
// LAB 3: INTERACTIVE JAVASCRIPT FEATURES
// Modern Design Version
// ==============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeAllFeatures();
});

function initializeAllFeatures() {
    setupThemeToggle();
    setupJobTitleEditor();
    setupSkillsToggle();
    setupCharacterCounter();
    setupFormValidation();
    displayCurrentDate();
    setupTimeBasedGreeting();
    setupPhotoChanger();
    setupFontSizeAdjuster();
    setupSkillsSearch();
}

// TASK A: THEME TOGGLE (Dark/Light Mode)
function setupThemeToggle() {
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;
    
    themeBtn.addEventListener('click', function() {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            themeBtn.textContent = '🌙 Toggle Dark Mode';
        } else {
            themeBtn.textContent = '☀️ Toggle Light Mode';
        }
    });
}

// TASK B: EDIT JOB TITLE
function setupJobTitleEditor() {
    const editJobBtn = document.getElementById('editJobBtn');
    const jobTitle = document.getElementById('jobTitle');
    
    editJobBtn.addEventListener('click', function() {
        const currentTitle = jobTitle.textContent;
        const newTitle = prompt('Enter your new job title:', currentTitle);
        
        if (newTitle !== null && newTitle.trim() !== '') {
            jobTitle.textContent = newTitle;
        } else if (newTitle !== null && newTitle.trim() === '') {
            alert('Job title cannot be empty!');
        }
    });
}

// TASK C: SHOW/HIDE SKILLS
function setupSkillsToggle() {
    const toggleSkillsBtn = document.getElementById('toggleSkillsBtn');
    const skillsSection = document.getElementById('skillsSection');
    let isVisible = true;
    
    toggleSkillsBtn.addEventListener('click', function() {
        if (isVisible) {
            skillsSection.style.display = 'none';
            toggleSkillsBtn.textContent = '👁️ Show Skills';
            isVisible = false;
        } else {
            skillsSection.style.display = 'block';
            toggleSkillsBtn.textContent = '👁️ Hide Skills';
            isVisible = true;
        }
    });
}

// TASK D: CHARACTER COUNTER
function setupCharacterCounter() {
    const msgBox = document.getElementById('msgBox');
    const counter = document.getElementById('counter');
    const maxLength = msgBox.getAttribute('maxlength');
    
    msgBox.addEventListener('keyup', function() {
        const remaining = maxLength - msgBox.value.length;
        counter.textContent = remaining;
        
        if (remaining < 20) {
            counter.style.color = '#ff4757';
            counter.style.fontWeight = 'bold';
        } else if (remaining < 50) {
            counter.style.color = '#ffa502';
            counter.style.fontWeight = 'bold';
        } else {
            counter.style.color = '#888';
            counter.style.fontWeight = 'normal';
        }
    });
}

// TASK E: FORM VALIDATION
function setupFormValidation() {
    window.validateForm = function() {
        const nameField = document.getElementById('nameField');
        const emailField = document.getElementById('emailField');
        const msgBox = document.getElementById('msgBox');
        
        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const message = msgBox.value.trim();
        
        if (name === '') {
            alert('Please enter your name!');
            nameField.focus();
            return false;
        }
        
        if (email === '') {
            alert('Please enter your email address!');
            emailField.focus();
            return false;
        }
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address!');
            emailField.focus();
            return false;
        }
        
        if (message === '') {
            alert('Please enter a message!');
            msgBox.focus();
            return false;
        }
        
        alert('✅ Message sent successfully!\n\nThank you for reaching out, ' + name + '!');
        return false;
    };
}

// TASK F: DISPLAY CURRENT DATE
function displayCurrentDate() {
    const dateDisplay = document.getElementById('dateDisplay');
    const today = new Date();
    
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    const formattedDate = today.toLocaleDateString('en-US', options);
    dateDisplay.textContent = 'Today is ' + formattedDate;
}

// TASK G (EXTRA 1): TIME-BASED GREETING
function setupTimeBasedGreeting() {
    const greeting = document.getElementById('greeting');
    const currentHour = new Date().getHours();
    let greetingMessage = '';
    
    if (currentHour >= 5 && currentHour < 12) {
        greetingMessage = '☀️ Good Morning! Ready to code?';
    } else if (currentHour >= 12 && currentHour < 18) {
        greetingMessage = '🌤️ Good Afternoon! Keep building!';
    } else if (currentHour >= 18 && currentHour < 22) {
        greetingMessage = '🌙 Good Evening! Almost done for today?';
    } else {
        greetingMessage = '🌃 Burning the midnight oil?';
    }
    
    greeting.textContent = greetingMessage;
}

// EXTRA FEATURE 2: PHOTO CHANGER
function setupPhotoChanger() {
    const changePhotoBtn = document.getElementById('changePhotoBtn');
    const profileImg = document.getElementById('profileImg');
    
    const photos = [
        'https://via.placeholder.com/180/667eea/ffffff?text=Photo+1',
        'https://via.placeholder.com/180/764ba2/ffffff?text=Photo+2',
        'https://via.placeholder.com/180/f093fb/ffffff?text=Photo+3',
        'https://via.placeholder.com/180/4facfe/ffffff?text=Photo+4',
        'https://via.placeholder.com/180/43e97b/ffffff?text=Photo+5'
    ];
    
    let currentPhotoIndex = 0;
    
    changePhotoBtn.addEventListener('click', function() {
        currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
        profileImg.src = photos[currentPhotoIndex];
        
        profileImg.style.transform = 'scale(0.85)';
        setTimeout(function() {
            profileImg.style.transform = 'scale(1)';
        }, 250);
    });
}

// EXTRA FEATURE 3: FONT SIZE ADJUSTER
function setupFontSizeAdjuster() {
    const fontSizeUpBtn = document.getElementById('fontSizeUp');
    const fontSizeDownBtn = document.getElementById('fontSizeDown');
    const body = document.body;
    
    fontSizeUpBtn.addEventListener('click', function() {
        body.classList.remove('font-small');
        body.classList.add('font-large');
    });
    
    fontSizeDownBtn.addEventListener('click', function() {
        body.classList.remove('font-large');
        body.classList.add('font-small');
    });
}

// EXTRA FEATURE 4: SKILLS SEARCH
function setupSkillsSearch() {
    const searchInput = document.getElementById('skillSearch');
    const skillsList = document.getElementById('skillsList');
    const skills = skillsList.getElementsByTagName('li');
    
    searchInput.addEventListener('keyup', function() {
        const searchTerm = searchInput.value.toLowerCase();
        
        for (let i = 0; i < skills.length; i++) {
            const skillText = skills[i].textContent.toLowerCase();
            
            if (skillText.includes(searchTerm)) {
                skills[i].classList.remove('hidden');
            } else {
                skills[i].classList.add('hidden');
            }
        }
    });
}

console.log('🚀 Lab 3: Modern Profile loaded successfully!');
console.log('✓ All features initialized');