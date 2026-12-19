// IF sharti - 1-masala
// Kiritilgan son musbat, manfiy yoki nol (neytral) ekanligini aniqlash

let kiritilganSon = prompt("Son kiriting:");

if (kiritilganSon === null || kiritilganSon.trim() === "") {
    console.log("Son kiritilmadi!");
}

if (kiritilganSon !== null && kiritilganSon.trim() !== "") {
    if (isNaN(kiritilganSon)) {
        console.log("Faqat son kiriting!");
    }

    if (!isNaN(kiritilganSon) && kiritilganSon > 0) {
        console.log("Musbat son");
    }

    if (!isNaN(kiritilganSon) && kiritilganSon < 0) {
        console.log("Manfiy son");
    }

    if (!isNaN(kiritilganSon) && +kiritilganSon === 0) {
        console.log("Neytral son");
    }
}
