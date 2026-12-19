// ELSE IF - 14-masala
// Hafta kunini aniqlash

let haftaKuni = prompt("1 dan 7 gacha son kiriting:");

if (haftaKuni === null || haftaKuni.trim() === "") {
    console.log("Son kiritilmadi!");
} else if (isNaN(haftaKuni) || haftaKuni < 1 || haftaKuni > 7 || haftaKuni % 1 !== 0) {
    // % 1 !== 0 sonning butun emasligini bildiradi
    console.log("1 dan 7 gacha butun son kiriting!");
} else if (haftaKuni <= 5) {
    console.log("Ish kuni");
} else {
    console.log("Dam olish kuni");
}
