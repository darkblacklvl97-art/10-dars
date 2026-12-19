// WHILE - 9-masala
// Foydalanuvchi 0 kiritguncha sonlarni qo'shish

let yigindi = 0;
let kiritilganSon = prompt("Son kiriting. Tugatish uchun 0 kiriting:");

while (kiritilganSon !== null) {
    if (kiritilganSon.trim() === "" || isNaN(kiritilganSon) || !isFinite(kiritilganSon)) {
        console.log("To'g'ri son kiriting!");
    } else if (+kiritilganSon === 0) {
        break;
    } else {
        yigindi = yigindi + +kiritilganSon;
    }

    kiritilganSon = prompt("Keyingi sonni kiriting:");
}

console.log(`Sonlar yig'indisi: ${yigindi}`);
