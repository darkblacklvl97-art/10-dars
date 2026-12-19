// IF sharti - 2-masala
// Foydalanuvchi voyaga yetgan yoki yetmaganligini aniqlash

let yosh = prompt("Yoshingizni kiriting:");

if (yosh === null || yosh.trim() === "") {
    console.log("Yoshingizni kiriting!");
}

if (yosh !== null && yosh.trim() !== "") {
    if (isNaN(yosh) || yosh < 0) {
        console.log("Yoshingizni to'g'ri kiriting!");
    }

    if (!isNaN(yosh) && yosh >= 18) {
        console.log("Siz voyaga yetgansiz");
    }

    if (!isNaN(yosh) && yosh >= 0 && yosh < 18) {
        console.log("Siz hali voyaga yetmagansiz");
    }
}
