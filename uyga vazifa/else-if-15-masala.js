// ELSE IF - 15-masala
// Sonlarni taqqoslash

let birinchiSon = prompt("Birinchi sonni kiriting:");
let ikkinchiSon = prompt("Ikkinchi sonni kiriting:");

if (
    birinchiSon === null || birinchiSon.trim() === "" ||
    ikkinchiSon === null || ikkinchiSon.trim() === ""
) {
    console.log("Ikkala sonni ham kiriting!");
} else if (isNaN(birinchiSon) || isNaN(ikkinchiSon)) {
    console.log("Faqat son kiriting!");
} else if (+birinchiSon > +ikkinchiSon) {
    // Taqqoslash vaqtida qiymatlarni songa aylantiramiz
    console.log("Birinchi son katta");
} else if (+birinchiSon < +ikkinchiSon) {
    console.log("Ikkinchi son katta");
} else {
    console.log("Sonlar teng");
}
