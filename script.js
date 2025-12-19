document.addEventListener("DOMContentLoaded", function () {
    const stars = document.querySelectorAll(".star");
    let rating = 0;

    const firebaseConfig = {
        apiKey: "AIzaSyBhE8EplR_9BJEM8wx0247n-dMttdjlbEY",
        authDomain: "feedback-form-87f22.firebaseapp.com",
        projectId: "feedback-form-87f22",
        storageBucket: "feedback-form-87f22.firebasestorage.app",
        messagingSenderId: "686584225436",
        appId: "1:686584225436:web:4f9ebdbefad954f3db9759"
    };


    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();

    stars.forEach((star) => {
        star.addEventListener("click", () => {
            rating = star.dataset.value;
            updateStars(rating);
        });

        star.addEventListener("mouseover", () => {
            updateStars(star.dataset.value);
        });

        star.addEventListener("mouseout", () => {
            updateStars(rating);
        });
    });

    function updateStars(value) {
        stars.forEach((s) => {
            if (s.dataset.value <= value) {
                s.classList.add("selected");
            } else {
                s.classList.remove("selected");
            }
        });
    }

    const form = document.getElementById("feedbackForm");
    const submitBtn = document.getElementById("submitBtn");
    const successMessage = document.getElementById("successMessage");
    const errorMessage = document.getElementById("errorMessage");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const customerName = document.getElementById("customerName").value;
        const phoneNumber = document.getElementById("phoneNumber").value;
        const feedback = document.getElementById("feedback").value;

        submitBtn.disabled = true;
        submitBtn.textContent = "جاري الإرسال...";

        // Send data to the "feedback" collection in Firestore
        db.collection("feedback")
            .add({
                customerName: customerName,
                phoneNumber: phoneNumber,
                rating: rating,
                feedback: feedback,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            })
            .then(() => {
                // SUCCESS!
                successMessage.classList.remove("hidden");
                errorMessage.classList.add("hidden");
                form.reset();
                stars.forEach((s) => s.classList.remove("selected"));
                rating = 0;
                submitBtn.disabled = true;
                setTimeout(() => {
                    window.location.href = "https://easycleankw.com";
                }, 3000);
            })
            .catch((error) => {
                // ERROR!
                console.error("Error writing document: ", error);
                errorMessage.classList.remove("hidden");
                successMessage.classList.add("hidden");
                submitBtn.disabled = false;
                submitBtn.textContent = "إرسال";
            });
    });

    function validateForm() {
        let isValid = true;
        const customerName = document.getElementById("customerName");
        const phoneNumber = document.getElementById("phoneNumber");
        const feedback = document.getElementById("feedback");

        // Clear previous errors
        document.getElementById("customerNameError").textContent = "";
        document.getElementById("phoneNumberError").textContent = "";
        document.getElementById("ratingError").textContent = "";
        document.getElementById("feedbackError").textContent = "";

        const customerNameValue = customerName.value.trim();
        if (customerNameValue === "") {
            document.getElementById("customerNameError").textContent =
                "الرجاء إدخال اسمك.";
            isValid = false;
        } else if (customerNameValue.length < 2) {
            document.getElementById("customerNameError").textContent =
                "يجب أن يكون الاسم حرفين على الأقل.";
            isValid = false;
        } else if (customerNameValue.length > 40) {
            document.getElementById("customerNameError").textContent =
                "يجب أن يكون الاسم 40 حرفًا أو أقل.";
            isValid = false;
        }

        const phoneNumberValue = phoneNumber.value.trim();
        const phoneRegex =
            /^(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4,7}$/;
        if (phoneNumberValue === "") {
            document.getElementById("phoneNumberError").textContent =
                "الرجاء إدخال رقم هاتفك.";
            isValid = false;
        } else if (!phoneRegex.test(phoneNumberValue)) {
            document.getElementById("phoneNumberError").textContent =
                "الرجاء إدخال رقم هاتف صحيح.";
            isValid = false;
        }

        if (rating == 0) {
            document.getElementById("ratingError").textContent =
                "الرجاء تحديد تقييم.";
            isValid = false;
        }

        const feedbackValue = feedback.value.trim();
        if (feedbackValue.length < 10) {
            document.getElementById("feedbackError").textContent =
                "يجب أن تكون الرسالة 10 أحرف على الأقل.";
            isValid = false;
        }

        return isValid;
    }
});
