// SWITCH CASE - 3-masala
// Oddiy kalkulyator

let birinchiSon = prompt("Birinchi sonni kiriting:");
let ikkinchiSon = prompt("Ikkinchi sonni kiriting:");
let amal = prompt("Amalni kiriting: +, -, *, /");

if (birinchiSon === null || ikkinchiSon === null || birinchiSon === "" || ikkinchiSon === "") {
    console.log("Ikkala sonni ham kiriting!");
} else if (birinchiSon.trim() === "" || ikkinchiSon.trim() === "" || !isFinite(birinchiSon) || !isFinite(ikkinchiSon)) {
    console.log("Faqat son kiriting!");
} else {
    birinchiSon = +birinchiSon;
    ikkinchiSon = +ikkinchiSon;

    if (amal !== null) {
        amal = amal.trim();
    }

    switch (amal) {
        case "+":
            console.log(`Natija: ${birinchiSon + ikkinchiSon}`);
            break;
        case "-":
            console.log(`Natija: ${birinchiSon - ikkinchiSon}`);
            break;
        case "*":
            console.log(`Natija: ${birinchiSon * ikkinchiSon}`);
            break;
        case "/":
            if (ikkinchiSon === 0) {
                console.log("Nolga bo'lish mumkin emas!");
            } else {
                console.log(`Natija: ${birinchiSon / ikkinchiSon}`);
            }
            break;
        default:
            console.log("Amal noto'g'ri yoki kiritilmagan!");
    }
}
