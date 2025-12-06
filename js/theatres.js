document.addEventListener("DOMContentLoaded", () => {

    const theatres = [
        "PVR Orion Mall",
        "Cinepolis Meenakshi",
        "INOX Nexus Mall"
    ];

    const container = document.getElementById("theatreList");

    theatres.forEach(t => {
        const div = document.createElement("div");
        div.className = "theatre-card";

        div.innerHTML = `
            <h2>${t}</h2>
            <button class="theatre-btn" onclick="goToSeats('${t}')">Select Theatre</button>
        `;

        container.appendChild(div);
    });
});

function goToSeats(theatre) {
    localStorage.setItem("selectedTheatre", theatre);
    window.location.href = "seat.html";
}
