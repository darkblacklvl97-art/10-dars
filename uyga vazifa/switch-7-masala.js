// SWITCH CASE - 7-masala
// Til tanlash

let til = prompt("Til kodini kiriting: uz, en, ru");

if (til !== null) {
    til = til.trim();
}

switch (til) {
    case "uz":
        console.log("Salom");
        break;
    case "en":
        console.log("Hello");
        break;
    case "ru":
        console.log("Привет");
        break;
    default:
        console.log("Til kodi noto'g'ri kiritildi!");
}
