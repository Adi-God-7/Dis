// Check authentication
window.addEventListener("load", () => {
  const userRole = localStorage.getItem("userRole")
  if (!userRole || userRole !== "ngo") {
    window.location.href = "index.html"
    return
  }
})

function logout() {
  localStorage.removeItem("userRole")
  localStorage.removeItem("username")
  window.location.href = "index.html"
}

function allocateSupply(hospitalId, resourceType, quantity) {
  const confirmation = confirm(`Allocate ${quantity} ${resourceType} to ${hospitalId}?`)

  if (confirmation) {
    // Simulate allocation process
    const allocationData = {
      hospitalId: hospitalId,
      resourceType: resourceType,
      quantity: quantity,
      timestamp: new Date().toISOString(),
      status: "preparing",
      estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    }

    console.log("Allocating supply:", allocationData)

    // Add to allocation tracker
    addAllocationItem(allocationData)

    // Remove or update the request
    updateRequestStatus(hospitalId, "allocated")

    showNotification("Supply allocation initiated successfully!", "success")
  }
}

function addAllocationItem(data) {
  const allocationList = document.querySelector(".allocation-list")
  const newItem = document.createElement("div")
  newItem.className = "allocation-item"

  const hospitalName = getHospitalName(data.hospitalId)
  const eta = calculateETA(data.estimatedDelivery)

  newItem.innerHTML = `
        <div class="allocation-info">
            <span class="resource">${data.quantity} ${data.resourceType}</span>
            <span class="destination">→ ${hospitalName}</span>
            <span class="status preparing">Preparing</span>
        </div>
        <div class="allocation-progress">
            <div class="progress-bar">
                <div class="progress-fill" style="width: 10%"></div>
            </div>
            <span class="eta">ETA: ${eta}</span>
        </div>
    `

  allocationList.insertBefore(newItem, allocationList.firstChild)

  // Simulate progress updates
  simulateDeliveryProgress(newItem)
}

function simulateDeliveryProgress(item) {
  const progressFill = item.querySelector(".progress-fill")
  const statusSpan = item.querySelector(".status")
  const etaSpan = item.querySelector(".eta")

  let progress = 10
  const interval = setInterval(() => {
    progress += Math.random() * 15

    if (progress >= 100) {
      progress = 100
      statusSpan.textContent = "Delivered"
      statusSpan.className = "status delivered"
      etaSpan.textContent = "Completed"
      clearInterval(interval)
    } else if (progress >= 50) {
      statusSpan.textContent = "In Transit"
      statusSpan.className = "status in-transit"
      etaSpan.textContent = `ETA: ${Math.ceil((100 - progress) * 2)} minutes`
    }

    progressFill.style.width = progress + "%"
  }, 5000) // Update every 5 seconds
}

function getHospitalName(hospitalId) {
  const hospitalNames = {
    hospital1: "City General Hospital",
    hospital2: "Regional Medical Center",
    hospital3: "Community Health Center",
  }
  return hospitalNames[hospitalId] || "Unknown Hospital"
}

function calculateETA(deliveryTime) {
  const now = new Date()
  const delivery = new Date(deliveryTime)
  const diffMinutes = Math.ceil((delivery - now) / (1000 * 60))

  if (diffMinutes < 60) {
    return `${diffMinutes} minutes`
  } else {
    const hours = Math.floor(diffMinutes / 60)
    const minutes = diffMinutes % 60
    return `${hours}h ${minutes}m`
  }
}

function updateRequestStatus(hospitalId, status) {
  const requestItems = document.querySelectorAll(".request-item")
  requestItems.forEach((item) => {
    const hospitalName = item.querySelector(".hospital-name").textContent
    if (hospitalName.includes(getHospitalName(hospitalId))) {
      if (status === "allocated") {
        item.style.opacity = "0.6"
        const actions = item.querySelector(".request-actions")
        actions.innerHTML = '<span style="color: #4CAF50; font-weight: 600;">✓ Allocated</span>'
      }
    }
  })
}

function viewDetails(hospitalId) {
  const hospitalName = getHospitalName(hospitalId)
  const details = getHospitalDetails(hospitalId)

  alert(`Hospital Details: ${hospitalName}\n\n${details}`)
}

function getHospitalDetails(hospitalId) {
  const details = {
    hospital1: `
Location: Downtown District
Capacity: 200 beds
Current Occupancy: 85%
Critical Patients: 45
Staff on Duty: 120
Contact: +1-555-0101`,
    hospital2: `
Location: Regional District
Capacity: 150 beds
Current Occupancy: 92%
Critical Patients: 28
Staff on Duty: 95
Contact: +1-555-0102`,
    hospital3: `
Location: Community District
Capacity: 80 beds
Current Occupancy: 100%
Critical Patients: 15
Staff on Duty: 45
Contact: +1-555-0103`,
  }

  return details[hospitalId] || "Details not available"
}

function showNotification(message, type) {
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

// Hospital data structure for priority calculations
const hospitalData = {
  hospital1: {
    id: "hospital1",
    name: "City General Hospital",
    location: { lat: 40.7128, lng: -74.006 },
    distance: 2.5,
    capacity: 200,
    currentOccupancy: 170,
    resources: {
      oxygen: { current: 50, max: 500, availability: 0.2 },
      beds: { current: 30, max: 200, availability: 0.15 },
      staff: { current: 120, max: 150, availability: 0.8 },
    },
    capabilities: {
      emergency: 1.0,
      icu: 1.0,
      surgery: 0.9,
      general: 1.0,
    },
    utilization: 0.85,
    policyMultiplier: 1.2, // Government hospital gets priority
    criticalPatients: 45,
  },
  hospital2: {
    id: "hospital2",
    name: "Regional Medical Center",
    location: { lat: 40.7589, lng: -73.9851 },
    distance: 5.2,
    capacity: 150,
    currentOccupancy: 138,
    resources: {
      oxygen: { current: 200, max: 400, availability: 0.5 },
      beds: { current: 12, max: 150, availability: 0.08 },
      staff: { current: 95, max: 120, availability: 0.79 },
    },
    capabilities: {
      emergency: 0.9,
      icu: 0.8,
      surgery: 1.0,
      general: 0.9,
    },
    utilization: 0.92,
    policyMultiplier: 1.0,
    criticalPatients: 28,
  },
  hospital3: {
    id: "hospital3",
    name: "Community Health Center",
    location: { lat: 40.6782, lng: -73.9442 },
    distance: 8.1,
    capacity: 80,
    currentOccupancy: 80,
    resources: {
      oxygen: { current: 150, max: 200, availability: 0.75 },
      beds: { current: 0, max: 80, availability: 0.0 },
      staff: { current: 45, max: 60, availability: 0.75 },
    },
    capabilities: {
      emergency: 0.7,
      icu: 0.5,
      surgery: 0.3,
      general: 1.0,
    },
    utilization: 1.0,
    policyMultiplier: 0.8, // Private hospital gets lower priority
    criticalPatients: 15,
  },
}

// Request data structure
const requestData = {
  hospital1: {
    resourceType: "oxygen",
    quantity: 200,
    severity: 0.95, // Critical severity
    urgency: "critical",
    reason: "Current supply will last 6 hours",
  },
  hospital2: {
    resourceType: "beds",
    quantity: 5,
    severity: 0.8, // High severity
    urgency: "high",
    reason: "Overflow of critical patients",
  },
  hospital3: {
    resourceType: "staff",
    quantity: 11,
    severity: 0.6, // Medium severity
    urgency: "medium",
    reason: "Staff shortage due to illness",
  },
}

// Priority calculation weights
const weights = {
  w1: 0.3, // Distance weight
  w2: 0.25, // Availability weight
  w3: 0.2, // Capability weight
  w4: 0.15, // Utilization weight (inverted)
  w5: 0.1, // Policy weight
}

// Priority calculation function based on the provided formula
function calculatePriorityScore(hospitalId, requestType) {
  const hospital = hospitalData[hospitalId]
  const request = requestData[hospitalId]

  if (!hospital || !request) return 0

  // Distance score: closer hospitals get higher priority
  const alpha = 0.1 // Distance decay factor
  const distanceScore = 1 / (1 + alpha * hospital.distance)

  // Resource availability score (0-1)
  const resourceAvailability = hospital.resources[requestType] ? hospital.resources[requestType].availability : 0

  // Capability match score (0-1)
  const capabilityScore = getCapabilityScore(hospital, request)

  // Utilization score (inverted - lower utilization gets higher priority)
  const utilizationScore = 1 - hospital.utilization

  // Policy multiplier
  const policyScore = hospital.policyMultiplier

  // Calculate weighted priority
  const priority =
    weights.w1 * distanceScore +
    weights.w2 * resourceAvailability +
    weights.w3 * capabilityScore +
    weights.w4 * utilizationScore +
    weights.w5 * policyScore

  // Final score includes severity multiplier
  const finalScore = request.severity * priority

  return Math.round(finalScore * 100) / 100 // Round to 2 decimal places
}

// Capability matching function
function getCapabilityScore(hospital, request) {
  const resourceCapabilityMap = {
    oxygen: "emergency",
    beds: "icu",
    staff: "general",
    ventilators: "icu",
    medicines: "general",
  }

  const requiredCapability = resourceCapabilityMap[request.resourceType] || "general"
  return hospital.capabilities[requiredCapability] || 0.5
}

// Function to calculate and update all priority scores
function calculatePriorities() {
  console.log("[v0] Calculating priority scores for all hospitals")

  const requestItems = document.querySelectorAll(".request-item")

  requestItems.forEach((item) => {
    const hospitalId = item.dataset.hospitalId
    const hospital = hospitalData[hospitalId]
    const request = requestData[hospitalId]

    if (hospital && request) {
      // Calculate new priority score
      const priorityScore = calculatePriorityScore(hospitalId, request.resourceType)

      // Update the priority score in the DOM
      const priorityScoreElement = item.querySelector(".priority-score")
      if (priorityScoreElement) {
        priorityScoreElement.textContent = `Priority: ${priorityScore}`
      }

      // Update data attribute for sorting
      item.dataset.priorityScore = priorityScore

      // Update priority breakdown metrics
      updatePriorityBreakdown(item, hospitalId, request.resourceType)

      console.log(`[v0] Updated priority for ${hospital.name}: ${priorityScore}`)
    }
  })

  // Re-sort the list by priority
  sortHospitals("priority")

  showNotification("Priority scores recalculated successfully!", "success")
}

// Function to update priority breakdown display
function updatePriorityBreakdown(item, hospitalId, resourceType) {
  const hospital = hospitalData[hospitalId]
  const request = requestData[hospitalId]

  const alpha = 0.1
  const distanceScore = Math.round((1 / (1 + alpha * hospital.distance)) * 100) / 100
  const availabilityScore = hospital.resources[resourceType] ? hospital.resources[resourceType].availability : 0
  const capabilityScore = getCapabilityScore(hospital, request)
  const utilizationScore = Math.round((1 - hospital.utilization) * 100) / 100

  const breakdown = item.querySelector(".priority-breakdown")
  if (breakdown) {
    breakdown.innerHTML = `
      <span class="metric">Distance: ${distanceScore}</span>
      <span class="metric">Availability: ${availabilityScore}</span>
      <span class="metric">Capability: ${capabilityScore}</span>
      <span class="metric">Utilization: ${utilizationScore}</span>
    `
  }
}

// Sorting function for hospitals based on different criteria
function sortHospitals(criteria) {
  console.log(`[v0] Sorting hospitals by: ${criteria}`)

  const requestsList = document.getElementById("requestsList")
  const requestItems = Array.from(requestsList.querySelectorAll(".request-item"))

  requestItems.sort((a, b) => {
    const hospitalIdA = a.dataset.hospitalId
    const hospitalIdB = b.dataset.hospitalId
    const hospitalA = hospitalData[hospitalIdA]
    const hospitalB = hospitalData[hospitalIdB]

    let valueA, valueB

    switch (criteria) {
      case "priority":
        valueA = Number.parseFloat(a.dataset.priorityScore) || 0
        valueB = Number.parseFloat(b.dataset.priorityScore) || 0
        return valueB - valueA // Descending order (higher priority first)

      case "distance":
        valueA = hospitalA ? hospitalA.distance : Number.POSITIVE_INFINITY
        valueB = hospitalB ? hospitalB.distance : Number.POSITIVE_INFINITY
        return valueA - valueB // Ascending order (closer first)

      case "severity":
        const requestA = requestData[hospitalIdA]
        const requestB = requestData[hospitalIdB]
        valueA = requestA ? requestA.severity : 0
        valueB = requestB ? requestB.severity : 0
        return valueB - valueA // Descending order (higher severity first)

      case "availability":
        const reqA = requestData[hospitalIdA]
        const reqB = requestData[hospitalIdB]
        valueA = hospitalA && reqA ? hospitalA.resources[reqA.resourceType]?.availability || 0 : 0
        valueB = hospitalB && reqB ? hospitalB.resources[reqB.resourceType]?.availability || 0 : 0
        return valueA - valueB // Ascending order (lower availability first - more urgent)

      case "utilization":
        valueA = hospitalA ? hospitalA.utilization : 0
        valueB = hospitalB ? hospitalB.utilization : 0
        return valueB - valueA // Descending order (higher utilization first - more urgent)

      default:
        return 0
    }
  })

  // Clear and re-append sorted items
  requestsList.innerHTML = ""
  requestItems.forEach((item) => {
    requestsList.appendChild(item)
  })

  console.log(`[v0] Hospitals sorted by ${criteria}`)
}

// Function to show detailed priority calculation
function viewPriorityDetails(hospitalId) {
  const hospital = hospitalData[hospitalId]
  const request = requestData[hospitalId]

  if (!hospital || !request) {
    alert("Priority details not available")
    return
  }

  const alpha = 0.1
  const distanceScore = 1 / (1 + alpha * hospital.distance)
  const availabilityScore = hospital.resources[request.resourceType]?.availability || 0
  const capabilityScore = getCapabilityScore(hospital, request)
  const utilizationScore = 1 - hospital.utilization
  const policyScore = hospital.policyMultiplier

  const priority =
    weights.w1 * distanceScore +
    weights.w2 * availabilityScore +
    weights.w3 * capabilityScore +
    weights.w4 * utilizationScore +
    weights.w5 * policyScore

  const finalScore = request.severity * priority

  const details = `
Priority Calculation for ${hospital.name}

Raw Scores:
• Distance Score: ${distanceScore.toFixed(3)} (${hospital.distance} km)
• Availability Score: ${availabilityScore.toFixed(3)} (${(availabilityScore * 100).toFixed(1)}% available)
• Capability Score: ${capabilityScore.toFixed(3)}
• Utilization Score: ${utilizationScore.toFixed(3)} (${(hospital.utilization * 100).toFixed(1)}% occupied)
• Policy Score: ${policyScore.toFixed(3)}

Weighted Calculation:
Priority = ${weights.w1}×${distanceScore.toFixed(3)} + ${weights.w2}×${availabilityScore.toFixed(3)} + ${weights.w3}×${capabilityScore.toFixed(3)} + ${weights.w4}×${utilizationScore.toFixed(3)} + ${weights.w5}×${policyScore.toFixed(3)}
Priority = ${priority.toFixed(3)}

Final Score = Severity × Priority
Final Score = ${request.severity} × ${priority.toFixed(3)} = ${finalScore.toFixed(3)}

Current Request:
• Resource: ${request.resourceType}
• Quantity: ${request.quantity}
• Severity: ${request.severity}
• Urgency: ${request.urgency}
  `

  alert(details)
}

// Function to toggle priority explanation
function togglePriorityExplanation() {
  const explanation = document.getElementById("priorityExplanation")
  if (explanation.style.display === "none") {
    explanation.style.display = "block"
  } else {
    explanation.style.display = "none"
  }
}

// Add click handlers for district heatmap
document.addEventListener("DOMContentLoaded", () => {
  const districts = document.querySelectorAll(".district")
  districts.forEach((district) => {
    district.addEventListener("click", function () {
      const districtName = this.dataset.district
      const shortageLevel = this.querySelector(".shortage-level").textContent

      alert(
        `${districtName} Status:\nShortage Level: ${shortageLevel}\n\nDetailed information would be displayed in a modal or separate page.`,
      )
    })
  })

  // Calculate initial priority scores
  setTimeout(() => {
    calculatePriorities()
  }, 1000)
})

// Simulate real-time updates
setInterval(() => {
  // Randomly update district status
  if (Math.random() > 0.9) {
    const districts = document.querySelectorAll(".district")
    const randomDistrict = districts[Math.floor(Math.random() * districts.length)]

    // Simulate status change
    const currentClass = randomDistrict.className.split(" ")[1]
    const statuses = ["good", "warning", "critical"]
    const newStatus = statuses[Math.floor(Math.random() * statuses.length)]

    if (currentClass !== newStatus) {
      randomDistrict.className = `district ${newStatus}`
      randomDistrict.querySelector(".shortage-level").textContent =
        newStatus.charAt(0).toUpperCase() + newStatus.slice(1)
    }
  }
}, 45000) // Every 45 seconds

