// IF sharti - 7-masala
// Harorat 30 dan yuqori bo'lsa "Havo issiq", aks holda "Havo issiq emas"

let harorat = prompt("Haroratni kiriting:");

if (harorat === null || harorat.trim() === "") {
    console.log("Haroratni kiriting!");
}

if (harorat !== null && harorat.trim() !== "") {
    if (isNaN(harorat)) {
        console.log("Faqat son kiriting!");
    }

    if (!isNaN(harorat) && harorat > 30) {
        console.log("Havo issiq");
    }

    if (!isNaN(harorat) && harorat <= 30) {
        console.log("Havo issiq emas");
    }
}
