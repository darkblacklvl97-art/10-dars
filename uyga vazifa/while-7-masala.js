// WHILE - 7-masala
// Foydalanuvchi kiritgan sondan 1 gacha kamaytirib chiqarish

let kiritilganSon = prompt("Son kiriting:");

if (kiritilganSon === null || kiritilganSon.trim() === "") {
    console.log("Son kiritilmadi!");
} else if (isNaN(kiritilganSon) || kiritilganSon < 1 || kiritilganSon % 1 !== 0) {
    console.log("Musbat butun son kiriting!");
} else {
    let son = +kiritilganSon;

    while (son >= 1) {
        console.log(son);
        son--;
    }
}
