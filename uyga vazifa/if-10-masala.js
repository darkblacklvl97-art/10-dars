// IF sharti - 10-masala
// Ikkita sonni taqqoslash

let birinchiSon = prompt("Birinchi sonni kiriting:");
let ikkinchiSon = prompt("Ikkinchi sonni kiriting:");

if (
    birinchiSon === null || birinchiSon.trim() === "" ||
    ikkinchiSon === null || ikkinchiSon.trim() === ""
) {
    console.log("Ikkala sonni ham kiriting!");
}

if (
    birinchiSon !== null && birinchiSon.trim() !== "" &&
    ikkinchiSon !== null && ikkinchiSon.trim() !== ""
) {
    if (isNaN(birinchiSon) || isNaN(ikkinchiSon)) {
        console.log("Faqat son kiriting!");
    }

    if (!isNaN(birinchiSon) && !isNaN(ikkinchiSon)) {
        // Taqqoslashdan oldin qiymatlarni songa aylantiramiz
        if (+birinchiSon > +ikkinchiSon) {
            console.log("Birinchi son katta");
        }

        if (+birinchiSon < +ikkinchiSon) {
            console.log("Ikkinchi son katta");
        }

        if (+birinchiSon === +ikkinchiSon) {
            console.log("Sonlar teng");
        }
    }
}
