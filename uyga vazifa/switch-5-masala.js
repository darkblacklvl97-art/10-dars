// SWITCH CASE - 5-masala
// Transport turi

let transport = prompt("Transport nomini kiriting: car, bus, bike, train");

if (transport !== null) {
    transport = transport.trim();
}

switch (transport) {
    case "car":
        console.log("Avtomobil");
        break;
    case "bus":
        console.log("Avtobus");
        break;
    case "bike":
        console.log("Velosiped");
        break;
    case "train":
        console.log("Poyezd");
        break;
    default:
        console.log("Transport turi noto'g'ri kiritildi!");
}
