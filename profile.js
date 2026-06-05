// Show User Information

document.getElementById("profileName").textContent =
    localStorage.getItem("currentUserName") || "Guest User";

document.getElementById("profileEmail").textContent =
    localStorage.getItem("currentUserEmail") || "No Email";

document.getElementById("fullName").textContent =
    localStorage.getItem("currentUserName") || "Guest User";

document.getElementById("mobileNumber").textContent =
    localStorage.getItem("mobile") || "Not Added";

document.getElementById("address").textContent =
    localStorage.getItem("address") || "Not Added";


// Edit Profile Function

function editProfile() {

    let mobile = prompt(
`📱 Update Mobile Number

Enter your 10-digit mobile number:`,
        localStorage.getItem("mobile") || ""
    );

    // User pressed Cancel
    if (mobile === null) {
        return;
    }

    mobile = mobile.trim();

    // Validate Mobile Number
    if (!/^\d{10}$/.test(mobile)) {
        alert("❌ Mobile number must contain exactly 10 digits.");
        return;
    }

    let address = prompt(
`🏠 Update Address

Enter your full address:`,
        localStorage.getItem("address") || ""
    );

    // User pressed Cancel
    if (address === null) {
        return;
    }

    address = address.trim();

    // Address validation
    if (address.length < 5) {
        alert("❌ Please enter a valid address.");
        return;
    }

    // Save Data
    localStorage.setItem("mobile", mobile);
    localStorage.setItem("address", address);

    // Update UI Instantly
    document.getElementById("mobileNumber").textContent = mobile;
    document.getElementById("address").textContent = address;

    alert("✅ Profile Updated Successfully!");
}