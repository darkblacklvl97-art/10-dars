// ELSE IF - 13-masala
// Yosh kategoriyasi

let yosh = prompt("Yoshingizni kiriting:");

if (yosh === null || yosh.trim() === "") {
    console.log("Yosh kiritilmadi!");
} else if (isNaN(yosh) || yosh < 0) {
    console.log("Yoshingizni to'g'ri kiriting!");
} else if (yosh < 13) {
    console.log("Bola");
} else if (yosh < 18) {
    console.log("O'smir");
} else if (yosh < 60) {
    console.log("Katta");
} else {
    console.log("Keksa");
}
