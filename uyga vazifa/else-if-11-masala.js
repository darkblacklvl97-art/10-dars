// ELSE IF - 11-masala
// Musbat, manfiy yoki nol

let son = prompt("Son kiriting:");

if (son === null || son.trim() === "") {
    console.log("Son kiritilmadi!");
} else if (isNaN(son)) {
    console.log("Faqat son kiriting!");
} else if (+son > 0) {
    console.log("Musbat son");
} else if (+son < 0) {
    console.log("Manfiy son");
} else {
    console.log("Nol");
}
