// ELSE IF - 17-masala
// Bankomat

let balans = prompt("Hisobingizdagi pul miqdorini kiriting:");

if (balans === null || balans.trim() === "") {
    console.log("Mablag' miqdorini kiriting!");
} else if (isNaN(balans) || balans < 0) {
    console.log("Mablag' miqdorini to'g'ri kiriting!");
} else if (+balans === 0) {
    console.log("Hisobingiz bo'sh");
} else if (balans <= 100000) {
    console.log("Mablag'ingiz kam");
} else if (balans <= 1000000) {
    console.log("Mablag'ingiz yetarli");
} else {
    console.log("Mablag'ingiz ko'p");
}
