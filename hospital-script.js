// Check authentication
window.addEventListener("load", () => {
  const userRole = localStorage.getItem("userRole")
  if (!userRole || userRole !== "hospital") {
    window.location.href = "index.html"
    return
  }
})

function logout() {
  localStorage.removeItem("userRole")
  localStorage.removeItem("username")
  window.location.href = "index.html"
}

function updateBeds() {
  // Simulate updating bed status
  alert(
    "Bed status update form would open here. In a real system, this would connect to the hospital management system.",
  )

  // Simulate real-time update
  setTimeout(() => {
    // Update some values to show dynamic nature
    const bedItems = document.querySelectorAll(".bed-item")
    bedItems.forEach((item) => {
      const countSpan = item.querySelector(".count")
      const indicator = item.querySelector(".status-indicator")

      // Simulate random updates
      if (Math.random() > 0.7) {
        const currentCount = countSpan.textContent.split("/")
        const available = Number.parseInt(currentCount[0])
        const total = Number.parseInt(currentCount[1])

        // Randomly increase or decrease available beds
        const change = Math.random() > 0.5 ? 1 : -1
        const newAvailable = Math.max(0, Math.min(total, available + change))

        countSpan.textContent = `${newAvailable}/${total}`

        // Update indicator color based on availability
        const percentage = newAvailable / total
        indicator.className = "status-indicator " + (percentage > 0.6 ? "green" : percentage > 0.3 ? "yellow" : "red")
      }
    })

    showNotification("Bed status updated successfully!", "success")
  }, 1000)
}

function updateMedicines() {
  alert(
    "Medicine stock update form would open here. In a real system, this would connect to the pharmacy management system.",
  )

  setTimeout(() => {
    showNotification("Medicine stock updated successfully!", "success")
  }, 1000)
}

function updateStaff() {
  alert(
    "Staff availability update form would open here. In a real system, this would connect to the HR management system.",
  )

  setTimeout(() => {
    showNotification("Staff availability updated successfully!", "success")
  }, 1000)
}

function scrollToRequest() {
  document.getElementById("request-section").scrollIntoView({
    behavior: "smooth",
  })
}

// Function to handle unified requests that both NGOs and hospitals can see
function raiseUnifiedRequest() {
  // Get form values from the unified request form
  const requestType = document.getElementById("requestType").value
  const quantity = document.getElementById("requestQuantity").value
  const urgency = document.getElementById("urgency").value
  const notes = document.getElementById("requestNotes").value

  // Validate required fields
  if (!requestType || !quantity || !urgency) {
    alert("Please fill in all required fields")
    return
  }

  // Create request data object for backend integration
  const requestData = {
    type: requestType,
    quantity: quantity,
    urgency: urgency,
    notes: notes,
    timestamp: new Date().toISOString(),
    hospitalId: "hospital_001", // This would be dynamic from user session
    hospitalName: "Current Hospital", // This would be dynamic from user session
    requestId: generateRequestId(), // Generate unique ID for tracking
    status: "pending", // Initial status
    visibleTo: ["ngo", "hospital"], // Both NGOs and hospitals can see this request
  }

  console.log("Raising unified request:", requestData)

  // Clear the form after submission
  document.getElementById("requestType").value = ""
  document.getElementById("requestQuantity").value = ""
  document.getElementById("urgency").value = "low"
  document.getElementById("requestNotes").value = ""

  // Show success notification
  showNotification(
    "Supply request sent successfully! Both NGOs and nearby hospitals can now see your request.",
    "success",
  )

  // Add to alerts section to show it's been processed
  setTimeout(() => {
    addNewAlert(
      "info",
      "Request Submitted",
      `Your request for ${quantity} ${requestType} has been sent to all available suppliers and is being processed.`,
    )
  }, 2000)

  // In a real system, this would make an API call to save the request
  // Example: await fetch('/api/requests', { method: 'POST', body: JSON.stringify(requestData) })
}

// Function to supply resources to requesting hospitals
function supplyToHospital(hospitalId, resourceType, quantity) {
  // Get hospital name for display
  const hospitalNames = {
    "city-general": "City General Hospital",
    "metro-medical": "Metro Medical Center",
    "regional-emergency": "Regional Emergency Hospital",
  }

  const hospitalName = hospitalNames[hospitalId] || "Unknown Hospital"

  // Show confirmation dialog
  const confirmed = confirm(`Supply ${quantity} ${resourceType} to ${hospitalName}?`)

  if (confirmed) {
    // Create supply response data for backend integration
    const supplyData = {
      requestingHospitalId: hospitalId,
      requestingHospitalName: hospitalName,
      supplyingHospitalId: "hospital_001", // Current hospital ID
      supplyingHospitalName: "Current Hospital", // Current hospital name
      resourceType: resourceType,
      quantity: quantity,
      timestamp: new Date().toISOString(),
      status: "approved",
      estimatedDeliveryTime: "2 hours", // This would be calculated based on distance
    }

    console.log("Supplying resources:", supplyData)

    // Show success notification
    showNotification(`Successfully agreed to supply ${quantity} ${resourceType} to ${hospitalName}`, "success")

    // Add alert about the supply commitment
    setTimeout(() => {
      addNewAlert(
        "info",
        "Supply Commitment Made",
        `You have committed to supply ${quantity} ${resourceType} to ${hospitalName}. Delivery will be arranged within 2 hours.`,
      )
    }, 1000)

    // In a real system, this would make an API call to update the request status
    // Example: await fetch('/api/supply-response', { method: 'POST', body: JSON.stringify(supplyData) })
  }
}

// Function to decline requests from other hospitals
function declineRequest(requestId) {
  // Show confirmation dialog
  const confirmed = confirm("Are you sure you want to decline this request?")

  if (confirmed) {
    // Create decline response data for backend integration
    const declineData = {
      requestId: requestId,
      decliningHospitalId: "hospital_001", // Current hospital ID
      decliningHospitalName: "Current Hospital", // Current hospital name
      timestamp: new Date().toISOString(),
      status: "declined",
      reason: "Resources not available", // This could be from a form
    }

    console.log("Declining request:", declineData)

    // Show notification
    showNotification("Request declined", "info")

    // Remove the request item from the UI (simulate real-time update)
    const requestElement = event.target.closest(".request-item")
    if (requestElement) {
      requestElement.style.opacity = "0.5"
      requestElement.style.pointerEvents = "none"

      // Add declined status
      const statusSpan = document.createElement("span")
      statusSpan.className = "request-status declined"
      statusSpan.textContent = "Declined"
      statusSpan.style.cssText = "color: #f44336; font-weight: bold; margin-left: 10px;"
      requestElement.querySelector(".request-header").appendChild(statusSpan)
    }

    // In a real system, this would make an API call to update the request status
    // Example: await fetch('/api/decline-request', { method: 'POST', body: JSON.stringify(declineData) })
  }
}

function addNewAlert(type, title, message) {
  const alertsList = document.querySelector(".alerts-list")
  const newAlert = document.createElement("div")
  newAlert.className = `alert ${type}`

  const icon = type === "critical" ? "⚠️" : type === "warning" ? "⚡" : "ℹ️"

  newAlert.innerHTML = `
        <span class="alert-icon">${icon}</span>
        <div class="alert-content">
            <p><strong>${title}:</strong> ${message}</p>
            <small>Just now</small>
        </div>
    `

  alertsList.insertBefore(newAlert, alertsList.firstChild)

  // Remove after 10 seconds
  setTimeout(() => {
    newAlert.remove()
  }, 10000)
}

function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#4CAF50" : "#f44336"};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `
  notification.textContent = message

  // Add animation styles
  const style = document.createElement("style")
  style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `
  document.head.appendChild(style)

  document.body.appendChild(notification)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.remove()
    style.remove()
  }, 3000)
}

// Utility function to generate unique request IDs
function generateRequestId() {
  // Generate a unique ID combining timestamp and random number
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Simulate real-time updates
setInterval(() => {
  // Randomly update some metrics to show live data
  if (Math.random() > 0.8) {
    const alerts = [
      { type: "warning", title: "Capacity Alert", message: "ICU approaching 80% capacity" },
      { type: "info", title: "Supply Update", message: "New oxygen cylinders delivered" },
      { type: "critical", title: "Staff Alert", message: "Emergency staff needed in ER" },
    ]

    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)]
    addNewAlert(randomAlert.type, randomAlert.title, randomAlert.message)
  }
}, 30000) // Every 30 seconds


