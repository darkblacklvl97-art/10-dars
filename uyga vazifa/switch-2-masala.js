// SWITCH CASE - 2-masala
// Oylar

let oy = prompt("1 dan 12 gacha son kiriting:");

if (oy !== null) {
    oy = oy.trim();
}

switch (oy) {
    case "1":
        console.log("Yanvar");
        break;
    case "2":
        console.log("Fevral");
        break;
    case "3":
        console.log("Mart");
        break;
    case "4":
        console.log("Aprel");
        break;
    case "5":
        console.log("May");
        break;
    case "6":
        console.log("Iyun");
        break;
    case "7":
        console.log("Iyul");
        break;
    case "8":
        console.log("Avgust");
        break;
    case "9":
        console.log("Sentabr");
        break;
    case "10":
        console.log("Oktabr");
        break;
    case "11":
        console.log("Noyabr");
        break;
    case "12":
        console.log("Dekabr");
        break;
    default:
        console.log("1 dan 12 gacha son kiriting!");
}
