// SWITCH CASE - 6-masala
// Baholar

let baho = prompt("Bahoni kiriting: A, B, C, D");

if (baho !== null) {
    baho = baho.trim();
}

switch (baho) {
    case "A":
    case "a":
        console.log("A'lo");
        break;
    case "B":
    case "b":
        console.log("Yaxshi");
        break;
    case "C":
    case "c":
        console.log("Qoniqarli");
        break;
    case "D":
    case "d":
        console.log("Qoniqarsiz");
        break;
    default:
        console.log("Bahoni to'g'ri kiriting!");
}
