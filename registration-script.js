// Global variable to store selected user role during registration
let selectedRole = ""

/**
 * Shows the registration form for the specified user type
 * Hides the main registration section and displays the appropriate form
 * @param {string} role - The user role ('hospital', 'ngo', or 'citizen')
 */
function showRegistrationForm(role) {
  // Store the selected role for later use
  selectedRole = role

  // Hide the main registration section with role selection buttons
  document.getElementById("registrationSection").style.display = "none"

  // Show the registration forms container
  document.getElementById("registrationForms").style.display = "block"

  // Hide all registration forms first
  document.getElementById("hospitalRegForm").style.display = "none"
  document.getElementById("ngoRegForm").style.display = "none"
  document.getElementById("citizenRegForm").style.display = "none"

  // Show the specific form based on selected role
  if (role === "hospital") {
    document.getElementById("hospitalRegForm").style.display = "block"
  } else if (role === "ngo") {
    document.getElementById("ngoRegForm").style.display = "block"
  } else if (role === "citizen") {
    document.getElementById("citizenRegForm").style.display = "block"
  }
}

/**
 * Shows the main registration section with role selection buttons
 * Hides all registration forms and returns to the main selection screen
 */
function showRegistrationSection() {
  // Show the main registration section
  document.getElementById("registrationSection").style.display = "block"

  // Hide the registration forms container
  document.getElementById("registrationForms").style.display = "none"

  // Reset the selected role
  selectedRole = ""
}

/**
 * Handles user registration for the specified role
 * Collects form data, validates it, and processes the registration
 * @param {string} role - The user role being registered
 */
function registerUser(role) {
  // Get the appropriate form based on role
  let form
  if (role === "hospital") {
    form = document.getElementById("hospitalRegForm")
  } else if (role === "ngo") {
    form = document.getElementById("ngoRegForm")
  } else if (role === "citizen") {
    form = document.getElementById("citizenRegForm")
  }

  // Get all input fields from the form
  const inputs = form.querySelectorAll("input")
  const userData = {}

  // Collect data from all input fields
  inputs.forEach((input) => {
    if (input.placeholder && input.value) {
      // Use placeholder as key and input value as data
      userData[input.placeholder.toLowerCase().replace(/\s+/g, "_")] = input.value
    }
  })

  // Basic validation - check if all required fields are filled
  let isValid = true
  inputs.forEach((input) => {
    if (input.required && !input.value.trim()) {
      isValid = false
      input.style.borderColor = "#ff4444" // Highlight empty required fields
    } else {
      input.style.borderColor = "#ddd" // Reset border color for valid fields
    }
  })

  // If validation fails, show error message
  if (!isValid) {
    alert("Please fill in all required fields.")
    return
  }

  // Password confirmation validation
  const passwordInputs = Array.from(inputs).filter((input) => input.type === "password")

  if (passwordInputs.length >= 2) {
    if (passwordInputs[0].value !== passwordInputs[1].value) {
      alert("Passwords do not match.")
      return
    }
  }

  // Store user data in localStorage (in real app, this would be sent to backend)
  const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]")

  // Create user object with role and registration data
  const newUser = {
    id: Date.now().toString(), // Simple ID generation (use proper UUID in production)
    role: role,
    registrationDate: new Date().toISOString(),
    ...userData,
  }

  // Add new user to the users array
  users.push(newUser)

  // Save updated users array to localStorage
  localStorage.setItem("registeredUsers", JSON.stringify(users))

  // Show success message
  alert(`${role.charAt(0).toUpperCase() + role.slice(1)} registration successful! Your ID is: ${newUser.id}`)

  // Redirect to appropriate dashboard based on role
  setTimeout(() => {
    if (role === "hospital") {
      window.location.href = "hospital-dashboard.html"
    } else if (role === "ngo") {
      window.location.href = "ngo-dashboard.html"
    } else if (role === "citizen") {
      window.location.href = "citizen-dashboard.html"
    }
  }, 2000)
}

/**
 * Initialize the registration page when DOM is loaded
 * Sets up any necessary event listeners or initial state
 */
document.addEventListener("DOMContentLoaded", () => {
  // Show the main registration section by default
  showRegistrationSection()

  // Add any additional initialization code here
  console.log("Registration page initialized")
})
