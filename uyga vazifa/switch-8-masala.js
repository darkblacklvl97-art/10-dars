// SWITCH CASE - 8-masala
// Telefon menyusi

let menyuTanlovi = prompt(`Menyuni tanlang:

1. Balansni ko'rish
2. Pul yechish
3. Pul o'tkazish
4. Chiqish

Tanlovingiz:`);

if (menyuTanlovi !== null) {
    menyuTanlovi = menyuTanlovi.trim();
}

switch (menyuTanlovi) {
    case "1":
        console.log("Balansni ko'rish bo'limi");
        break;
    case "2":
        console.log("Pul yechish bo'limi");
        break;
    case "3":
        console.log("Pul o'tkazish bo'limi");
        break;
    case "4":
        console.log("Tizimdan chiqdingiz!");
        break;
    default:
        console.log("Noto'g'ri tanlov!");
}
