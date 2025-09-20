// Check authentication
window.addEventListener("load", () => {
  const userRole = localStorage.getItem("userRole")
  if (!userRole || userRole !== "citizen") {
    window.location.href = "index.html"
    return
  }
})

function logout() {
  localStorage.removeItem("userRole")
  localStorage.removeItem("username")
  window.location.href = "index.html"
}

function searchHospitals() {
  const location = document.getElementById("location").value
  const serviceType = document.getElementById("serviceType").value

  if (!location) {
    alert("Please enter your location")
    return
  }

  // Simulate search with loading
  showNotification("Searching for hospitals...", "info")

  setTimeout(() => {
    // Simulate filtering results based on service type
    filterHospitalsByService(serviceType)
    showNotification("Search completed!", "success")
  }, 2000)
}

function filterHospitalsByService(serviceType) {
  const hospitalCards = document.querySelectorAll(".hospital-card")

  hospitalCards.forEach((card) => {
    const hospitalName = card.querySelector("h4").textContent
    let shouldShow = true

    if (serviceType !== "all") {
      // Simulate service availability based on hospital status
      const availabilityStatus = card.classList.contains("available")
        ? "available"
        : card.classList.contains("limited")
          ? "limited"
          : "unavailable"

      switch (serviceType) {
        case "emergency":
          shouldShow = availabilityStatus !== "unavailable"
          break
        case "icu":
          shouldShow = availabilityStatus === "available"
          break
        case "general":
          shouldShow = availabilityStatus !== "unavailable"
          break
        case "surgery":
          shouldShow = availabilityStatus === "available"
          break
      }
    }

    card.style.display = shouldShow ? "block" : "none"
  })
}

function getDirections(hospitalId) {
  const hospitalNames = {
    hospital1: "City General Hospital",
    hospital2: "Regional Medical Center",
    hospital3: "Community Health Center",
  }

  const hospitalName = hospitalNames[hospitalId]

  // In a real app, this would integrate with Google Maps or similar
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude
        const lng = position.coords.longitude

        // Simulate opening maps application
        const mapsUrl = `https://www.google.com/maps/dir/${lat},${lng}/${hospitalName}`

        if (confirm(`Open directions to ${hospitalName} in your maps app?`)) {
          window.open(mapsUrl, "_blank")
        }
      },
      (error) => {
        alert("Unable to get your location. Please enable location services.")
        console.error("Geolocation error:", error)
      },
    )
  } else {
    alert("Geolocation is not supported by this browser.")
  }
}

function callHospital(hospitalId) {
  const hospitalContacts = {
    hospital1: "+1-555-0101",
    hospital2: "+1-555-0102",
    hospital3: "+1-555-0103",
  }

  const hospitalNames = {
    hospital1: "City General Hospital",
    hospital2: "Regional Medical Center",
    hospital3: "Community Health Center",
  }

  const phoneNumber = hospitalContacts[hospitalId]
  const hospitalName = hospitalNames[hospitalId]

  if (confirm(`Call ${hospitalName} at ${phoneNumber}?`)) {
    // In a real mobile app, this would initiate a phone call
    window.location.href = `tel:${phoneNumber}`
  }
}

function callEmergency(number) {
  const emergencyServices = {
    108: "Emergency Ambulance",
    1078: "Disaster Helpline",
    102: "Medical Emergency",
  }

  const serviceName = emergencyServices[number]

  if (confirm(`Call ${serviceName} (${number})?`)) {
    window.location.href = `tel:${number}`
  }
}

function showNotification(message, type) {
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#4CAF50" : type === "info" ? "#2196F3" : "#f44336"};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `
  notification.textContent = message

  const style = document.createElement("style")
  style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `
  document.head.appendChild(style)

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.remove()
    style.remove()
  }, 3000)
}

// Simulate real-time hospital status updates
setInterval(() => {
  if (Math.random() > 0.8) {
    updateHospitalStatus()
  }
}, 20000) // Every 20 seconds

function updateHospitalStatus() {
  const hospitalCards = document.querySelectorAll(".hospital-card")
  const randomCard = hospitalCards[Math.floor(Math.random() * hospitalCards.length)]

  // Simulate bed availability changes
  const infoRows = randomCard.querySelectorAll(".info-row")
  infoRows.forEach((row) => {
    const label = row.querySelector(".label").textContent
    const valueSpan = row.querySelector(".value")
    const statusDot = row.querySelector(".status-dot")

    if (label.includes("Beds")) {
      const currentValue = valueSpan.textContent
      if (currentValue.includes("available")) {
        const currentCount = Number.parseInt(currentValue)
        const change = Math.random() > 0.5 ? 1 : -1
        const newCount = Math.max(0, currentCount + change)

        valueSpan.textContent = `${newCount} available`

        // Update status dot color
        if (newCount > 10) {
          statusDot.className = "status-dot green"
        } else if (newCount > 5) {
          statusDot.className = "status-dot yellow"
        } else {
          statusDot.className = "status-dot red"
        }
      }
    }
  })

  // Update overall hospital availability status
  updateOverallHospitalStatus(randomCard)
}

function updateOverallHospitalStatus(card) {
  const statusDots = card.querySelectorAll(".status-dot")
  let greenCount = 0
  let yellowCount = 0
  let redCount = 0

  statusDots.forEach((dot) => {
    if (dot.classList.contains("green")) greenCount++
    else if (dot.classList.contains("yellow")) yellowCount++
    else if (dot.classList.contains("red")) redCount++
  })

  const availabilityStatus = card.querySelector(".availability-status")

  if (redCount >= 3) {
    card.className = "hospital-card unavailable"
    availabilityStatus.textContent = "Full"
    availabilityStatus.className = "availability-status unavailable"
  } else if (yellowCount >= 2 || redCount >= 1) {
    card.className = "hospital-card limited"
    availabilityStatus.textContent = "Limited"
    availabilityStatus.className = "availability-status limited"
  } else {
    card.className = "hospital-card available"
    availabilityStatus.textContent = "Available"
    availabilityStatus.className = "availability-status available"
  }
}

// Initialize with current location if available
document.addEventListener("DOMContentLoaded", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        // In a real app, you would reverse geocode to get address
        document.getElementById("location").value = "Current Location (GPS)"
      },
      (error) => {
        console.log("Geolocation not available:", error)
      },
    )
  }
})
