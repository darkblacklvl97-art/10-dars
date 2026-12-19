// IF sharti - 3-masala
// Kiritilgan son juft yoki toq ekanligini aniqlash

let son = prompt("Son kiriting:");

if (son === null || son.trim() === "") {
    console.log("Son kiritilmadi!");
}

if (son !== null && son.trim() !== "") {
    if (isNaN(son) || son % 1 !== 0) {
        console.log("Butun son kiriting!");
    }

    if (!isNaN(son) && son % 1 === 0 && son % 2 === 0) {
        console.log("Juft son");
    }

    if (!isNaN(son) && son % 1 === 0 && son % 2 !== 0) {
        console.log("Toq son");
    }
}
