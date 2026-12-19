// IF sharti - 6-masala
// Xarid summasi 100000 dan katta bo'lsa chegirma beriladi

let xaridSummasi = prompt("Xarid summasini kiriting:");

if (xaridSummasi === null || xaridSummasi.trim() === "") {
    console.log("Xarid summasini kiriting!");
}

if (xaridSummasi !== null && xaridSummasi.trim() !== "") {
    if (isNaN(xaridSummasi) || xaridSummasi < 0) {
        console.log("Xarid summasini to'g'ri kiriting!");
    }

    // shartda 100000 dan katta bo'lsa deyilgani uchun = qo'yilmadi
    if (!isNaN(xaridSummasi) && xaridSummasi > 100000) {
        console.log("Sizga chegirma beriladi");
    }

    if (!isNaN(xaridSummasi) && xaridSummasi >= 0 && xaridSummasi <= 100000) {
        console.log("Sizga chegirma berilmaydi");
    }
}
