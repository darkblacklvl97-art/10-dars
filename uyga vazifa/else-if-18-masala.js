// ELSE IF - 18-masala
// Sonning raqamlar soni

let son = prompt("0 dan 999 gacha son kiriting:");

if (son === null || son.trim() === "") {
    console.log("Son kiritilmadi!");
} else if (isNaN(son) || son < 0 || son > 999 || son % 1 !== 0) {
    console.log("0 dan 999 gacha butun son kiriting!");
} else if (son <= 9) {
    console.log("Bir xonali");
} else if (son <= 99) {
    console.log("Ikki xonali");
} else {
    console.log("Uch xonali");
}
