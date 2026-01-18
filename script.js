<script>
document.addEventListener("DOMContentLoaded", function () {

    /* =======================
       GENERIC FORM HANDLER
    ======================= */
    const form = document.querySelector(".fl-form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const formName = form.dataset.form; // donor / volunteer / contact
            const formData = new FormData(form);

            let dataObj = {};
            formData.forEach((value, key) => {
                dataObj[key] = value.trim();
            });

            const storageKey = "foodloop_" + formName;
            const existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
            existing.push(dataObj);
            localStorage.setItem(storageKey, JSON.stringify(existing));

            // Simple confirmation
            if (formName === "donor") {
                alert("Donation submitted successfully!");
            } 
            else if (formName === "volunteer") {
                alert("Volunteer registered successfully!");
            } 
            else {
                alert("Form submitted successfully!");
            }

            form.reset();
        });
    }

    /* =======================
       NGO LOGIN (SIMPLE)
    ======================= */
    const ngoForm = document.getElementById("ngoLoginForm");

    if (ngoForm) {
        ngoForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("ngoEmail").value.trim();
            const password = document.getElementById("ngoPassword").value.trim();
            const errorBox = document.getElementById("ngoError");

            // Test credentials
            const validEmail = "ngo@foodloop.com";
            const validPassword = "ngo123";

            if (email === validEmail && password === validPassword) {
                errorBox.style.display = "none";
                alert("NGO Login Successful!");
                window.location.href = "ngo-dashboard.html";
            } else {
                errorBox.style.display = "block";
                errorBox.textContent = "Invalid email or password";
            }
        });
    }

});
</script>
