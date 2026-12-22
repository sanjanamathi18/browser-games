// Game tab.Link to home and all games tab.instructions, confirmation dialog box for closing.End with scores and goodbye message and back to home page.Party gif
//     same layout.top right -home page link
// game. 
//     score storage 
//     when quitting - display confirmation dialog box, if yes display name score. 
//     party gif. 
//     go back to game page.
// if choosing another game, retrive name
// if quitting, display confirmation dialog box, if yes, say goodbye message and close the window. 


//function to save name locally
function saveName() {
    const username = document.getElementById("name").value.trim();

    if (username === "") {
        alert("Please enter your name.");
        return;
    }

    localStorage.setItem("username", username);

    window.location.href = "games.html";
}

// Change the color scheme based on the time of day.

function setColorScheme() {
    const savedTheme = localStorage.getItem("theme") || "light";

    document.body.classList.toggle(
        "dark-mode",
        savedTheme === "dark"
    );

    updateThemeButton(savedTheme);
}

function toggleColorScheme() {
    const isDarkMode = document.body.classList.toggle("dark-mode");

    const theme = isDarkMode ? "dark" : "light";

    localStorage.setItem("theme", theme);

    updateThemeButton(theme);
}

function updateThemeButton(theme) {
    const button = document.getElementById("theme-toggle");

    if (button) {
        button.textContent =
            theme === "dark" ? "Light Mode" : "Dark Mode";
    }
}

setColorScheme();

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = "gold";
        ctx.fill();

        star.y += star.speed;
        star.x -= star.speed * 0.5;
    });

    // Continue animation while stars are visible
    if (stars.some(star => star.y < canvas.height)) {
        requestAnimationFrame(animate);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// Star shower effect
function starShower() {
    canvas = document.getElementById("star-shower");
    ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = [];

    for (let i = 0; i < 1000; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 4 + 2,
            speed: Math.random() * 4 + 2
        });
    }

    animate();
}