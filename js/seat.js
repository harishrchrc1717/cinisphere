document.addEventListener("DOMContentLoaded", () => {

    const movieId = localStorage.getItem("selectedMovieId");
    const movies = JSON.parse(localStorage.getItem("movies"));
    const movie = movies.find(m => m.id === movieId);

    if (!movie) {
        alert("Movie not found!");
        window.location.href = "movies.html";
        return;
    }

    document.getElementById("movieTitle").textContent = movie.title;

    // ----- BOOKED SEATS -----
    let bookedSeats = JSON.parse(localStorage.getItem("bookedSeats")) || {};
    if (!bookedSeats[movie.title]) bookedSeats[movie.title] = {};

    let selectedShowtime = null;
    let selectedSeats = [];

    // ---------- SHOWTIME BUTTONS (HORIZONTAL) ----------
    const showtimeRow = document.getElementById("showtimeRow");

    movie.showtimes.forEach(time => {
        const btn = document.createElement("button");
        btn.className = "showtime-btn";
        btn.textContent = time;

        btn.onclick = () => {
            document.querySelectorAll(".showtime-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            selectedShowtime = time;
            renderSeats();
        };

        showtimeRow.appendChild(btn);
    });

    // ---------- SEAT RENDERING ----------
    const seatContainer = document.getElementById("seatContainer");

    const executiveRows = ["A", "B"];
    const premiumRows = ["C", "D"];

    function renderSeats() {
        seatContainer.innerHTML = "";
        selectedSeats = [];
        updateSummary();

        addGroup("EXECUTIVE – ₹180", executiveRows, "blue", 180);
        addGroup("PREMIUM – ₹280", premiumRows, "yellow", 280);
    }

    function addGroup(title, rows, color, price) {
        const wrapper = document.createElement("div");
        wrapper.className = "seat-group";

        const h = document.createElement("h3");
        h.textContent = title;
        h.style.color = "white";
        wrapper.appendChild(h);

        const booked = bookedSeats[movie.title][selectedShowtime] || [];

        rows.forEach(r => {
            const rowDiv = document.createElement("div");
            rowDiv.className = "seat-row";

            const label = document.createElement("span");
            label.className = "row-label";
            label.textContent = r;
            rowDiv.appendChild(label);

            for (let i = 1; i <= 12; i++) {
                const seatId = r + i;
                const btn = document.createElement("button");
                btn.className = "seat " + color;
                btn.textContent = i;
                btn.dataset.id = seatId;
                btn.dataset.price = price;

                if (booked.includes(seatId)) {
                    btn.classList.add("booked");
                    btn.disabled = true;
                } else {
                    btn.onclick = () => toggleSeat(btn);
                }

                rowDiv.appendChild(btn);
            }

            wrapper.appendChild(rowDiv);
        });

        seatContainer.appendChild(wrapper);
    }

    // ---------- SELECT / UNSELECT SEATS ----------
    function toggleSeat(btn) {
        const id = btn.dataset.id;

        if (btn.classList.contains("selected")) {
            btn.classList.remove("selected");
            selectedSeats = selectedSeats.filter(s => s !== id);
        } else {
            btn.classList.add("selected");
            selectedSeats.push(id);
        }

        updateSummary();
    }

    // ---------- UPDATE SUMMARY ----------
    function updateSummary() {
        document.getElementById("selectedSeats").textContent =
            selectedSeats.length ? selectedSeats.join(", ") : "None";

        let total = 0;
        selectedSeats.forEach(id => {
            total += ["A", "B"].includes(id[0]) ? 180 : 280;
        });

        document.getElementById("totalPrice").textContent = total;
    }

    // ---------- PROCEED TO PAYMENT ----------
    document.getElementById("proceedPayment").onclick = () => {
        if (!selectedShowtime) return alert("Select a showtime first!");
        if (selectedSeats.length === 0) return alert("Select seats!");

        const booking = {
            movieId,
            movieTitle: movie.title,
            showtime: selectedShowtime,
            seats: selectedSeats,
            total: Number(document.getElementById("totalPrice").textContent)
        };

        localStorage.setItem("pendingBooking", JSON.stringify(booking));
        window.location.href = "payment.html";
    };

});
