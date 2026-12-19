// ELSE IF - 16-masala
// Harorat kategoriyasi

let harorat = prompt("Haroratni kiriting:");

if (harorat === null || harorat.trim() === "") {
    console.log("Harorat kiritilmadi!");
} else if (isNaN(harorat)) {
    console.log("Faqat son kiriting!");
} else if (harorat < 0) {
    console.log("Juda sovuq");
} else if (harorat < 16) {
    console.log("Sovuq");
} else if (harorat < 26) {
    console.log("Iliq");
} else if (harorat <= 35) {
    console.log("Issiq");
} else {
    console.log("Juda issiq");
}
