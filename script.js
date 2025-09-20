// Global variable to store the currently selected user role
// This will be used to determine which dashboard to redirect to after login
let selectedRole = ""

/**
 * Function to show specific registration form based on user selection
 * @param {string} type - The type of registration ('hospital', 'ngo', or 'citizen')
 */
function showRegistrationForm(type) {
  // Hide the main registration section
  document.getElementById("registrationSection").style.display = "none"

  // Show the registration forms container
  document.getElementById("registrationForms").style.display = "block"

  // Hide all registration forms first
  document.querySelectorAll(".registration-form").forEach((form) => {
    form.style.display = "none"
  })

  // Show the specific form based on type
  document.getElementById(type + "RegForm").style.display = "block"
}

/**
 * Function to return to main registration section
 */
function showRegistrationSection() {
  // Show the main registration section
  document.getElementById("registrationSection").style.display = "block"

  // Hide the registration forms container
  document.getElementById("registrationForms").style.display = "none"

  // Hide health resource section if visible
  document.getElementById("healthResourceSection").style.display = "none"
}

/**
 * Function to show health resource allocation login section
 */
function showHealthResourceAllocation() {
  // Hide the main registration section
  document.getElementById("registrationSection").style.display = "none"

  // Show the health resource allocation section
  document.getElementById("healthResourceSection").style.display = "block"

  // Hide registration forms if visible
  document.getElementById("registrationForms").style.display = "none"
}

/**
 * Function to handle user registration
 * @param {string} userType - The type of user registering ('hospital', 'ngo', or 'citizen')
 */
function registerUser(userType) {
  // Get form data based on user type
  let formData = {}

  if (userType === "hospital") {
    // Collect hospital registration data
    formData = {
      name: document.querySelector('#hospitalRegForm input[placeholder="Hospital Name"]').value,
      email: document.querySelector('#hospitalRegForm input[placeholder="Email Address"]').value,
      location: document.querySelector('#hospitalRegForm input[placeholder="Location/Address"]').value,
      phone: document.querySelector('#hospitalRegForm input[placeholder="Phone Number"]').value,
      license: document.querySelector('#hospitalRegForm input[placeholder="License Number"]').value,
      beds: document.querySelector('#hospitalRegForm input[placeholder="Total Beds"]').value,
      specializations: document.querySelector('#hospitalRegForm input[placeholder="Specializations"]').value,
      password: document.querySelector('#hospitalRegForm input[placeholder="Create Password"]').value,
      confirmPassword: document.querySelector('#hospitalRegForm input[placeholder="Confirm Password"]').value,
    }
  } else if (userType === "ngo") {
    // Collect NGO registration data
    formData = {
      name: document.querySelector('#ngoRegForm input[placeholder="Organization Name"]').value,
      email: document.querySelector('#ngoRegForm input[placeholder="Email Address"]').value,
      type: document.querySelector('#ngoRegForm input[placeholder="Organization Type"]').value,
      location: document.querySelector('#ngoRegForm input[placeholder="Location/Address"]').value,
      phone: document.querySelector('#ngoRegForm input[placeholder="Phone Number"]').value,
      registration: document.querySelector('#ngoRegForm input[placeholder="Registration Number"]').value,
      services: document.querySelector('#ngoRegForm input[placeholder="Services Provided"]').value,
      password: document.querySelector('#ngoRegForm input[placeholder="Create Password"]').value,
      confirmPassword: document.querySelector('#ngoRegForm input[placeholder="Confirm Password"]').value,
    }
  } else if (userType === "citizen") {
    // Collect citizen registration data
    formData = {
      name: document.querySelector('#citizenRegForm input[placeholder="Full Name"]').value,
      email: document.querySelector('#citizenRegForm input[placeholder="Email Address"]').value,
      phone: document.querySelector('#citizenRegForm input[placeholder="Phone Number"]').value,
      location: document.querySelector('#citizenRegForm input[placeholder="Location/Address"]').value,
      dob: document.querySelector('#citizenRegForm input[placeholder="Date of Birth"]').value,
      emergency: document.querySelector('#citizenRegForm input[placeholder="Emergency Contact"]').value,
      password: document.querySelector('#citizenRegForm input[placeholder="Create Password"]').value,
      confirmPassword: document.querySelector('#citizenRegForm input[placeholder="Confirm Password"]').value,
    }
  }

  // Basic validation
  if (!formData.name || !formData.email || !formData.password) {
    alert("Please fill in all required fields")
    return
  }

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match")
    return
  }

  // In a real application, this data would be sent to a server for processing
  // For now, we'll simulate successful registration
  alert(
    `${userType.charAt(0).toUpperCase() + userType.slice(1)} registration successful! Please login with your credentials.`,
  )

  // Redirect to health resource allocation for login
  showHealthResourceAllocation()
}

/**
 * Function to handle role selection from the health resource allocation page
 * @param {string} role - The role selected by user ('hospital', 'ngo', or 'citizen')
 * This function is called when user clicks on any of the role buttons
 */
function selectRole(role) {
  // Store the selected role in global variable for later use
  selectedRole = role

  // Remove 'selected' class from all role buttons to reset visual state
  // This ensures only one button appears selected at a time
  document.querySelectorAll(".role-btn").forEach((btn) => {
    btn.classList.remove("selected")
  })

  // Add 'selected' class to the clicked button for visual feedback
  // event.target gets the clicked element, closest() finds the parent button
  event.target.closest(".role-btn").classList.add("selected")

  // Show the login form (user ID/password inputs) after role selection
  // Initially hidden with display: none, now made visible
  document.getElementById("loginForm").style.display = "block"
}

/**
 * Function to handle user login process
 * Validates input, stores user data, and redirects to appropriate dashboard
 * This function is called when user clicks the Login button
 */
function login() {
  // Get user ID and password values from input fields
  const userId = document.getElementById("userId").value
  const password = document.getElementById("password").value

  // Validation: Check if both user ID and password are provided
  if (!userId || !password) {
    alert("Please enter both User ID and password")
    return // Exit function if validation fails
  }

  // Validation: Check if user has selected a role
  if (!selectedRole) {
    alert("Please select a role first")
    return // Exit function if no role selected
  }

  // Validation: Check minimum user ID length (basic security measure)
  // In a real application, this would be handled server-side with more robust validation
  if (userId.length < 3) {
    alert("User ID must be at least 3 characters")
    return // Exit function if user ID too short
  }

  // Store user information in browser's localStorage for session management
  // This allows the app to remember the user across page refreshes
  // In a real app, this would be replaced with secure server-side session management
  localStorage.setItem("userRole", selectedRole)
  localStorage.setItem("userId", userId)

  // Redirect user to appropriate dashboard based on their selected role
  switch (selectedRole) {
    case "hospital":
      // Hospital staff get access to resource management dashboard
      window.location.href = "hospital-dashboard.html"
      break
    case "ngo":
      // NGO/Relief agencies get access to coordination and allocation dashboard
      window.location.href = "ngo-dashboard.html"
      break
    case "citizen":
      // General users get access to hospital finder dashboard
      window.location.href = "citizen-dashboard.html"
      break
    default:
      // Fallback for any unexpected role values
      alert("Invalid role selected")
  }
}

/**
 * Function to handle user logout
 * Clears stored user data and redirects to login page
 * This function can be called from any dashboard page
 */
function logout() {
  // Remove user data from localStorage to clear the session
  localStorage.removeItem("userRole")
  localStorage.removeItem("userId")

  // Redirect user back to the main login page
  window.location.href = "index.html"
}

/**
 * Auto-login functionality - runs when page loads
 * Checks if user is already logged in and redirects to appropriate dashboard
 * This prevents users from having to log in repeatedly
 */
window.addEventListener("load", () => {
  // Check if user role is stored in localStorage (indicating previous login)
  const userRole = localStorage.getItem("userRole")

  // Only redirect if user is on the main login page and has a stored role
  if (userRole && (window.location.pathname.includes("index.html") || window.location.pathname === "/")) {
    // User is already logged in, redirect to their appropriate dashboard
    switch (userRole) {
      case "hospital":
        // Redirect hospital staff to their dashboard
        window.location.href = "hospital-dashboard.html"
        break
      case "ngo":
        // Redirect NGO users to their dashboard
        window.location.href = "ngo-dashboard.html"
        break
      case "citizen":
        // Redirect general users to their dashboard
        window.location.href = "citizen-dashboard.html"
        break
    }
  }
})
