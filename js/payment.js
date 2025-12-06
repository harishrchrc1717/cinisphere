document.addEventListener("DOMContentLoaded", () => {

    const booking = JSON.parse(localStorage.getItem("pendingBooking"));

    if (!booking) {
        alert("No booking found! Please select seats again.");
        window.location.href = "seats.html";
        return;
    }

    // Buttons
    const upiBtn = document.getElementById("upiBtn");
    const cardBtn = document.getElementById("cardBtn");
    const bankBtn = document.getElementById("bankBtn");

    // Boxes
    const upiBox = document.getElementById("upiBox");
    const cardBox = document.getElementById("cardBox");
    const bankBox = document.getElementById("bankBox");

    // Hide all
    function hideAll() {
        upiBox.style.display = "none";
        cardBox.style.display = "none";
        bankBox.style.display = "none";
    }

    hideAll();

    // Show boxes onclick
    upiBtn.onclick = () => { hideAll(); upiBox.style.display = "block"; };
    cardBtn.onclick = () => { hideAll(); cardBox.style.display = "block"; };
    bankBtn.onclick = () => { hideAll(); bankBox.style.display = "block"; };

    // ---------- PAYMENT ACTIONS ----------

    document.getElementById("upiPay").onclick = () => {
        const upiId = document.getElementById("upiId").value.trim();
        if (!upiId) return alert("Enter UPI ID!");

        completePayment();
    };

    document.getElementById("cardPay").onclick = () => {
        const num = document.getElementById("cardNumber").value.trim();
        const mm = document.getElementById("cardMM").value.trim();
        const cvv = document.getElementById("cardCVV").value.trim();

        if (!num || !mm || !cvv) return alert("Enter complete card details!");

        completePayment();
    };

    document.getElementById("bankContinue").onclick = () => {
        const bank = document.getElementById("bankSelect").value;
        if (!bank) return alert("Select a bank!");

        completePayment();
    };

    // ---------- MAIN FUNCTION ----------
    function completePayment() {

        alert("Payment Successful! 🎉");

        // Save the booking permanently
        localStorage.setItem("confirmedBooking", JSON.stringify(booking));

        // Remove temporary booking
        localStorage.removeItem("pendingBooking");

        // Redirect
        window.location.href = "confirm.html";
    }

});
