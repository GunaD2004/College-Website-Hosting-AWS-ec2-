
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// ADMISSION FORM - AWS LAMBDA + DYNAMODB

const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

admissionForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const studentData = {
        studentName: document.getElementById("studentName").value.trim(),
        email: document.getElementById("studentEmail").value.trim(),
        phone: document.getElementById("studentPhone").value.trim(),
        course: document.getElementById("course").value
    };

    if (!studentData.studentName ||
        !studentData.email ||
        !studentData.phone ||
        !studentData.course) {

        formMessage.textContent = "Please complete all fields.";
        return;
    }

    formMessage.textContent = "Submitting application...";

    try {
        const response = await fetch( "YOUR_LAMBDA_FUNCTION_URL",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            }
        );

        const result = await response.json();

        if (!response.ok || !result.applicationId) {
            throw new Error(result.error || result.message || "Submission failed");
        }

        formMessage.textContent =
            "Application submitted successfully! Application ID: " +
            result.applicationId;

        admissionForm.reset();

    } catch (error) {
        console.error("Admission error:", error);
        formMessage.textContent =
            "Application failed: " + error.message;
    }
});


// WELCOME MESSAGE

console.log("Welcome to Arignar Anna Government Art's College Website!");
console.log("Website loaded successfully.");
