// WHILE - 10-masala
// Foydalanuvchidan 10 ta son olib, yig'indisini hisoblash

let hisoblagich = 1;
let yigindi = 0;

while (hisoblagich <= 10) {
    let kiritilganSon = prompt(`${hisoblagich}-sonni kiriting:`);

    if (kiritilganSon === null) {
        console.log("Jarayon bekor qilindi!");
        break;
    }

    if (kiritilganSon.trim() === "" || isNaN(kiritilganSon) || !isFinite(kiritilganSon)) {
        console.log("To'g'ri son kiriting!");
    } else {
        yigindi = yigindi + +kiritilganSon;
        hisoblagich++;
    }
}

if (hisoblagich === 11) {
    console.log(`10 ta sonning yig'indisi: ${yigindi}`);
}
