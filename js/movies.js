document.addEventListener("DOMContentLoaded", () => {

    const movies = [
        { 
            id: "1",
            title: "Kantara Chapter 1",
            poster: "../images/kantara.jpg",
            theatres: 3,
            showtimes: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM"]
        },
        { 
            id: "2",
            title: "Lokaha Chapter 1",
            poster: "../images/lokaha1.jpg",
            theatres: 2,
            showtimes: ["9:00 AM", "12:00 PM", "6:00 PM"]
        },
        { 
            id: "3",
            title: "Tere Ishq Mein",
            poster: "../images/tereishq1.jpg",
            theatres: 4,
            showtimes: ["11:00 AM", "2:00 PM", "5:00 PM", "8:00 PM"]
        },
        { 
            id: "4",
            title: "Durandhar",
            poster: "../images/Dhurandhar1.jpg",
            theatres: 2,
            showtimes: ["10:30 AM", "3:00 PM"]
        },
        { 
            id: "5",
            title: "Andhra King Taluka",
            poster: "../images/akt.jpeg",  // you named it akt.jpeg
            theatres: 3,
            showtimes: ["9:30 AM", "1:30 PM", "6:30 PM"]
        },
        { 
            id: "6",
            title: "Akhanda 2",
            poster: "../images/ak2.jpg",
            theatres: 2,
            showtimes: ["10:00 AM", "4:00 PM"]
        },
        { 
            id: "7",
            title: "Avatar Fire Ash",
            poster: "../images/avatar1.jpeg",
            theatres: 5,
            showtimes: ["12:00 PM", "3:00 PM", "7:00 PM"]
        },
        { 
            id: "8",
            title: "The Girlfriend",
            poster: "../images/gf.jpeg",
            theatres: 4,
            showtimes: ["11:00 AM", "2:30 PM", "9:00 PM"]
        },
        { 
            id: "9",
            title: "Demon Slayer",
            poster: "../images/demons1.jpg",
            theatres: 3,
            showtimes: ["10:00 AM", "1:00 PM", "5:00 PM"]
        }
    ];

    // Store movies for other pages
    localStorage.setItem("movies", JSON.stringify(movies));

    const grid = document.getElementById("movieGrid");

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card-grid";

        card.innerHTML = `
            <img src="${movie.poster}" class="movie-poster">
            <h3>${movie.title}</h3>
            <p class="theatre-count">Theatres Available: ${movie.theatres}</p>
            <button class="book-btn" onclick="selectMovie('${movie.id}')">Book Now</button>
        `;

        grid.appendChild(card);
    });
});

function selectMovie(id) {
    localStorage.setItem("selectedMovieId", id);
    window.location.href = "../pages/cities.html";   // Correct → Go to city selection
}

