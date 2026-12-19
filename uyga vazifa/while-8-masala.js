// WHILE - 8-masala
// To'g'ri parol kiritilguncha qayta so'rash (to'g'ri parol: 12345)

let parol = prompt("Parolni kiriting:");

while (parol !== "12345" && parol !== null) {
    console.log("Parol noto'g'ri!");
    parol = prompt("Parolni qayta kiriting:");
}

if (parol === "12345") {
    console.log("Xush kelibsiz!");
} else {
    console.log("Jarayon bekor qilindi!");
}
