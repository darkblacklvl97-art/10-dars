// ELSE IF - 19-masala
// Transport tezligi

let tezlik = prompt("Transport tezligini kiriting:");

if (tezlik === null || tezlik.trim() === "") {
    console.log("Tezlik kiritilmadi!");
} else if (isNaN(tezlik) || tezlik < 0) {
    console.log("Tezlikni to'g'ri kiriting!");
} else if (tezlik <= 30) {
    console.log("Sekin");
} else if (tezlik <= 60) {
    console.log("O'rtacha");
} else if (tezlik <= 90) {
    console.log("Tez");
} else {
    console.log("Juda tez");
}
