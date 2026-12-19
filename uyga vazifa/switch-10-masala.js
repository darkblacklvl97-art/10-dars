// SWITCH CASE - 10-masala
// Restoran menyusi

let taomTanlovi = prompt(`Taomni tanlang:

1. Osh
2. Lag'mon
3. Manti
4. Somsa
5. Shashlik

Tanlovingiz:`);

if (taomTanlovi !== null) {
    taomTanlovi = taomTanlovi.trim();
}

switch (taomTanlovi) {
    case "1":
        console.log("Siz Osh tanladingiz");
        break;
    case "2":
        console.log("Siz Lag'mon tanladingiz");
        break;
    case "3":
        console.log("Siz Manti tanladingiz");
        break;
    case "4":
        console.log("Siz Somsa tanladingiz");
        break;
    case "5":
        console.log("Siz Shashlik tanladingiz");
        break;
    default:
        console.log("Bunday taom menyuda mavjud emas!");
}
