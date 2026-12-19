// SWITCH CASE - 9-masala
// Hayvonlar

let hayvon = prompt("Hayvon nomini kiriting: dog, cat, lion, cow");

if (hayvon !== null) {
    hayvon = hayvon.trim();
}

switch (hayvon) {
    case "dog":
        console.log("It");
        break;
    case "cat":
        console.log("Mushuk");
        break;
    case "lion":
        console.log("Sher");
        break;
    case "cow":
        console.log("Sigir");
        break;
    default:
        console.log("Hayvon nomi noto'g'ri kiritildi!");
}
