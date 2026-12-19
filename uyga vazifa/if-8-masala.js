// IF sharti - 8-masala
// Son 3 ga bo'linadimi yoki yo'qligini aniqlash

let son = prompt("Son kiriting:");

if (son === null || son.trim() === "") {
    console.log("Son kiritilmadi!");
}

if (son !== null && son.trim() !== "") {
    if (isNaN(son)) {
        console.log("Faqat son kiriting!");
    }

    if (!isNaN(son) && son % 3 === 0) {
        console.log("3 ga bo'linadi");
    }

    if (!isNaN(son) && son % 3 !== 0) {
        console.log("3 ga bo'linmaydi");
    }
}
