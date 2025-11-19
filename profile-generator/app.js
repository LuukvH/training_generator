// Store the user's selections
const selections = {
    mobiliteit: null,
    loop: null,
    core: null,
    kracht: null
};

// Store profiles data
let profilesData = null;

// Get all focus buttons
const focusButtons = document.querySelectorAll('.focus-btn');
const resultSection = document.getElementById('resultSection');
const profileNameEl = document.getElementById('profileName');
const profileDescriptionEl = document.getElementById('profileDescription');
const resetBtn = document.getElementById('resetBtn');

// Load profiles data
fetch('profiles.json')
    .then(response => response.json())
    .then(data => {
        profilesData = data.profiles;
    })
    .catch(error => console.error('Error loading profiles:', error));

// Add click event to all focus buttons
focusButtons.forEach(button => {
    button.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        const value = parseInt(this.getAttribute('data-value'));
        
        // Remove active class from other buttons in the same category
        const categoryButtons = document.querySelectorAll(`[data-category="${category}"]`);
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Store the selection
        selections[category] = value;
        
        // Check if all selections are made
        if (allSelectionsComplete()) {
            displayProfile();
        }
    });
});

// Reset button functionality
resetBtn.addEventListener('click', function() {
    // Clear all selections
    selections.mobiliteit = null;
    selections.loop = null;
    selections.core = null;
    selections.kracht = null;
    
    // Remove active class from all buttons
    focusButtons.forEach(btn => btn.classList.remove('active'));
    
    // Hide result section
    resultSection.style.display = 'none';
});

// Check if all categories have a selection
function allSelectionsComplete() {
    return selections.mobiliteit !== null &&
           selections.loop !== null &&
           selections.core !== null &&
           selections.kracht !== null;
}

// Calculate unique profile number
function calculateProfileNumber() {
    // Each category can have values 1, 2, or 3
    // We'll use a base-3 system to create unique numbers
    // Formula: mobiliteit * 27 + loop * 9 + core * 3 + kracht
    // This creates unique numbers from 40 to 120
    
    const profileNumber = 
        (selections.mobiliteit - 1) * 27 +
        (selections.loop - 1) * 9 +
        (selections.core - 1) * 3 +
        (selections.kracht - 1) + 1;
    
    return profileNumber;
}

// Display the profile results
function displayProfile() {
    const profileNumber = calculateProfileNumber();
    
    console.log('Profile Number:', profileNumber); // Debug log
    console.log('Profiles Data:', profilesData); // Debug log
    
    // Update profile name and description
    if (profilesData && profilesData[profileNumber]) {
        profileNameEl.textContent = profilesData[profileNumber].name;
        profileDescriptionEl.textContent = profilesData[profileNumber].description;
    } else {
        profileNameEl.textContent = 'Profiel niet gevonden';
        profileDescriptionEl.textContent = 'Probeer opnieuw te laden';
    }
    
    // Show the result section
    resultSection.style.display = 'block';
    
    // Smooth scroll to results
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Optional: Save profile to localStorage
function saveProfile(profileNumber) {
    const profile = {
        number: profileNumber,
        selections: {...selections},
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('trainingProfile', JSON.stringify(profile));
}

// Optional: Load saved profile
function loadSavedProfile() {
    const saved = localStorage.getItem('trainingProfile');
    if (saved) {
        const profile = JSON.parse(saved);
        return profile;
    }
    return null;
}
