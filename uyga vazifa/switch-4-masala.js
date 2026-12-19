// SWITCH CASE - 4-masala
// Fasllar

let fasl = prompt("1 dan 4 gacha son kiriting:");

if (fasl !== null) {
    fasl = fasl.trim();
}

switch (fasl) {
    case "1":
        console.log("Qish");
        break;
    case "2":
        console.log("Bahor");
        break;
    case "3":
        console.log("Yoz");
        break;
    case "4":
        console.log("Kuz");
        break;
    default:
        console.log("1 dan 4 gacha son kiriting!");
}
