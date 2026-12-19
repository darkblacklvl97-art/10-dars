// IF sharti - 4-masala
// Parolni tekshirish (to'g'ri parol: admin123)

let parol = prompt("Parolni kiriting:");

if (parol === null || parol === "") {
    console.log("Parol kiritilmadi!");
}

if (parol === "admin123") {
    console.log("Xush kelibsiz.");
}

if (parol !== "admin123" && parol !== "" && parol !== null) {
    console.log("Parol noto'g'ri");
}
