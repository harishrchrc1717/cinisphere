document.addEventListener("DOMContentLoaded", () => {

    const booking = JSON.parse(localStorage.getItem("confirmedBooking"));

    if (!booking) {
        alert("No booking found.");
        window.location.href = "../index.html";
        return;
    }

    // Fill ticket details
    document.getElementById("movieTitle").textContent = booking.movieTitle;
    document.getElementById("showtime").textContent = booking.showtime;
    document.getElementById("seats").textContent = booking.seats.join(", ");
    document.getElementById("total").textContent = booking.total;

    // Generate QR Code
    new QRious({
        element: document.getElementById("qrCanvas"),
        size: 200,
        value: JSON.stringify(booking)
    });

    // Print button
    document.getElementById("printTicket").onclick = () => {
        window.print();
    };

});