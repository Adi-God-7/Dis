// Global variables to store user session data
let currentUser = null
let userRole = null

// Function to show login section and hide registration section
function showLogin() {
  // Hide registration section
  document.getElementById("registerSection").style.display = "none"
  // Show login section
  document.getElementById("loginSection").style.display = "block"

  // Update navigation button states
  document.querySelectorAll(".auth-nav-btn").forEach((btn) => btn.classList.remove("active"))
  document.querySelector(".auth-nav-btn").classList.add("active")
}

// Function to show registration section and hide login section
function showRegister() {
  // Hide login section
  document.getElementById("loginSection").style.display = "none"
  // Show registration section
  document.getElementById("registerSection").style.display = "block"

  // Update navigation button states
  document.querySelectorAll(".auth-nav-btn").forEach((btn) => btn.classList.remove("active"))
  document.querySelectorAll(".auth-nav-btn")[1].classList.add("active")
}

// Function to redirect to citizen dashboard without login (browse only mode)
function stayLogout() {
  // Set session storage to indicate browse-only mode
  sessionStorage.setItem("browseOnly", "true")
  // Redirect to citizen dashboard for browsing hospitals
  window.location.href = "citizen-dashboard.html"
}

// Function to show appropriate registration form based on selected role
function showRoleForm(role) {
  // Hide all role registration forms first
  document.querySelectorAll(".role-register-form").forEach((form) => {
    form.style.display = "none"
  })

  // Show the selected role's registration form
  if (role === "hospital") {
    document.getElementById("hospitalRegForm").style.display = "block"
  } else if (role === "ngo") {
    document.getElementById("ngoRegForm").style.display = "block"
  } else if (role === "citizen") {
    document.getElementById("citizenRegForm").style.display = "block"
  }
}

// Function to handle login form submission
document.getElementById("loginForm").addEventListener("submit", (e) => {
  // Prevent default form submission
  e.preventDefault()

  // Get login credentials from form
  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  // Validate input fields
  if (!email || !password) {
    alert("Please fill in all required fields")
    return
  }

  // Simulate login authentication (replace with actual backend call)
  authenticateUser(email, password)
})

// Function to simulate user authentication (replace with actual backend integration)
function authenticateUser(email, password) {
  // Mock user database (replace with actual backend call)
  const mockUsers = [
    { email: "hospital@test.com", password: "test123", role: "hospital", name: "City General Hospital" },
    { email: "ngo@test.com", password: "test123", role: "ngo", name: "Relief Aid Organization" },
    { email: "citizen@test.com", password: "test123", role: "citizen", name: "John Doe" },
  ]

  // Find user in mock database
  const user = mockUsers.find((u) => u.email === email && u.password === password)

  if (user) {
    // Store user session data
    currentUser = user
    userRole = user.role

    // Store in session storage for persistence across pages
    sessionStorage.setItem("currentUser", JSON.stringify(user))
    sessionStorage.setItem("userRole", user.role)
    sessionStorage.setItem("isLoggedIn", "true")

    // Redirect to appropriate dashboard based on user role
    redirectToDashboard(user.role)
  } else {
    // Show error message for invalid credentials
    alert("Invalid email or password. Please try again.")
  }
}

// Function to redirect user to appropriate dashboard after successful login
function redirectToDashboard(role) {
  // Redirect based on user role
  switch (role) {
    case "hospital":
      window.location.href = "hospital-dashboard.html"
      break
    case "ngo":
      window.location.href = "ngo-dashboard.html"
      break
    case "citizen":
      window.location.href = "citizen-dashboard.html"
      break
    default:
      // Fallback to main page if role is not recognized
      window.location.href = "index.html"
  }
}

// Function to handle hospital registration form submission
document.addEventListener("DOMContentLoaded", () => {
  // Hospital registration form handler
  const hospitalForm = document.querySelector("#hospitalRegForm form")
  if (hospitalForm) {
    hospitalForm.addEventListener("submit", (e) => {
      e.preventDefault()
      registerHospital()
    })
  }

  // NGO registration form handler
  const ngoForm = document.querySelector("#ngoRegForm form")
  if (ngoForm) {
    ngoForm.addEventListener("submit", (e) => {
      e.preventDefault()
      registerNGO()
    })
  }

  // Citizen registration form handler
  const citizenForm = document.querySelector("#citizenRegForm form")
  if (citizenForm) {
    citizenForm.addEventListener("submit", (e) => {
      e.preventDefault()
      registerCitizen()
    })
  }
})

// Function to handle hospital registration
function registerHospital() {
  // Get all hospital registration form data
  const hospitalData = {
    name: document.getElementById("hospitalName").value,
    email: document.getElementById("hospitalEmail").value,
    address: document.getElementById("hospitalAddress").value,
    city: document.getElementById("hospitalCity").value,
    phone: document.getElementById("hospitalPhone").value,
    capacity: document.getElementById("hospitalCapacity").value,
    specialties: Array.from(document.getElementById("hospitalSpecialties").selectedOptions).map(
      (option) => option.value,
    ),
    password: document.getElementById("hospitalPassword").value,
    confirmPassword: document.getElementById("hospitalConfirmPassword").value,
    role: "hospital",
  }

  // Validate required fields
  if (
    !hospitalData.name ||
    !hospitalData.email ||
    !hospitalData.address ||
    !hospitalData.city ||
    !hospitalData.phone ||
    !hospitalData.capacity ||
    !hospitalData.password
  ) {
    alert("Please fill in all required fields")
    return
  }

  // Validate password confirmation
  if (hospitalData.password !== hospitalData.confirmPassword) {
    alert("Passwords do not match")
    return
  }

  // Simulate registration (replace with actual backend call)
  console.log("Hospital registration data:", hospitalData)
  alert("Hospital registration successful! Please login with your credentials.")

  // Switch to login form after successful registration
  showLogin()
}

// Function to handle NGO registration
function registerNGO() {
  // Get all NGO registration form data
  const ngoData = {
    name: document.getElementById("ngoName").value,
    email: document.getElementById("ngoEmail").value,
    regNumber: document.getElementById("ngoRegNumber").value,
    phone: document.getElementById("ngoPhone").value,
    address: document.getElementById("ngoAddress").value,
    operationalArea: document.getElementById("ngoOperationalArea").value,
    type: document.getElementById("ngoType").value,
    resources: document.getElementById("ngoResources").value,
    password: document.getElementById("ngoPassword").value,
    confirmPassword: document.getElementById("ngoConfirmPassword").value,
    role: "ngo",
  }

  // Validate required fields
  if (
    !ngoData.name ||
    !ngoData.email ||
    !ngoData.phone ||
    !ngoData.address ||
    !ngoData.operationalArea ||
    !ngoData.type ||
    !ngoData.password
  ) {
    alert("Please fill in all required fields")
    return
  }

  // Validate password confirmation
  if (ngoData.password !== ngoData.confirmPassword) {
    alert("Passwords do not match")
    return
  }

  // Simulate registration (replace with actual backend call)
  console.log("NGO registration data:", ngoData)
  alert("Organization registration successful! Please login with your credentials.")

  // Switch to login form after successful registration
  showLogin()
}

// Function to handle citizen registration
function registerCitizen() {
  // Get all citizen registration form data
  const citizenData = {
    firstName: document.getElementById("citizenFirstName").value,
    lastName: document.getElementById("citizenLastName").value,
    email: document.getElementById("citizenEmail").value,
    phone: document.getElementById("citizenPhone").value,
    address: document.getElementById("citizenAddress").value,
    city: document.getElementById("citizenCity").value,
    emergencyContact: document.getElementById("citizenEmergencyContact").value,
    emergencyPhone: document.getElementById("citizenEmergencyPhone").value,
    password: document.getElementById("citizenPassword").value,
    confirmPassword: document.getElementById("citizenConfirmPassword").value,
    role: "citizen",
  }

  // Validate required fields
  if (
    !citizenData.firstName ||
    !citizenData.lastName ||
    !citizenData.email ||
    !citizenData.phone ||
    !citizenData.city ||
    !citizenData.password
  ) {
    alert("Please fill in all required fields")
    return
  }

  // Validate password confirmation
  if (citizenData.password !== citizenData.confirmPassword) {
    alert("Passwords do not match")
    return
  }

  // Simulate registration (replace with actual backend call)
  console.log("Citizen registration data:", citizenData)
  alert("Account registration successful! Please login with your credentials.")

  // Switch to login form after successful registration
  showLogin()
}

// Function to check if user is already logged in when page loads
window.addEventListener("load", () => {
  // Check if user is already logged in
  const isLoggedIn = sessionStorage.getItem("isLoggedIn")
  const storedUser = sessionStorage.getItem("currentUser")

  if (isLoggedIn === "true" && storedUser) {
    // Parse stored user data
    currentUser = JSON.parse(storedUser)
    userRole = currentUser.role

    // Show option to go to dashboard directly
    const loginSection = document.getElementById("loginSection")
    if (loginSection) {
      const alreadyLoggedInDiv = document.createElement("div")
      alreadyLoggedInDiv.className = "already-logged-in"
      alreadyLoggedInDiv.innerHTML = `
                <p>Welcome back, ${currentUser.name}!</p>
                <button onclick="redirectToDashboard('${userRole}')" class="auth-btn">Go to Dashboard</button>
                <button onclick="logout()" class="auth-btn secondary">Logout</button>
            `
      loginSection.appendChild(alreadyLoggedInDiv)
    }
  }
})

// Function to handle user logout
function logout() {
  // Clear all session data
  sessionStorage.removeItem("currentUser")
  sessionStorage.removeItem("userRole")
  sessionStorage.removeItem("isLoggedIn")
  sessionStorage.removeItem("browseOnly")

  // Reset global variables
  currentUser = null
  userRole = null

  // Redirect to main page
  window.location.href = "index.html"
}
