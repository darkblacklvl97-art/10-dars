// ELSE IF - 20-masala
// Login va parol
// To'g'ri login: admin
// To'g'ri parol: admin123

let login = prompt("Loginni kiriting:");
let parol = prompt("Parolni kiriting:");

if (login === null || login === "" || parol === null || parol === "") {
    console.log("Login va parolni kiriting!");
} else if (login === "admin" && parol === "admin123") {
    console.log("Tizimga kirdingiz");
} else if (login !== "admin" && parol !== "admin123") {
    console.log("Login xato");
    console.log("Parol xato");
} else if (login !== "admin") {
    console.log("Login xato");
} else {
    console.log("Parol xato");
}
