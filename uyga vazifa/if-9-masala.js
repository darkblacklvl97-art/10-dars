// IF sharti - 9-masala
// Yoshi 16 dan katta bo'lsa imtihonga qatnashishi mumkin

let yosh = prompt("Yoshingizni kiriting:");

if (yosh === null || yosh.trim() === "") {
    console.log("Yoshingizni kiriting!");
}

if (yosh !== null && yosh.trim() !== "") {
    if (isNaN(yosh) || yosh < 0) {
        console.log("Yoshingizni to'g'ri kiriting!");
    }

    if (!isNaN(yosh) && yosh > 16) {
        console.log("Imtihonga qatnashishingiz mumkin");
    }

    if (!isNaN(yosh) && yosh >= 0 && yosh <= 16) {
        console.log("Imtihonga qatnashishingiz mumkin emas");
    }
}
