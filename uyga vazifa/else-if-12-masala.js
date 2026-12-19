// ELSE IF - 12-masala
// O'quvchi bahosi

let ball = prompt("Imtihon balingizni kiriting:");

if (ball === null || ball.trim() === "") {
    console.log("Ball kiritilmadi!");
} else if (isNaN(ball) || ball < 0 || ball > 100) {
    console.log("0 dan 100 gacha ball kiriting!");
} else if (ball >= 90) {
    console.log("A'lo");
} else if (ball >= 70) {
    console.log("Yaxshi");
} else if (ball >= 60) {
    console.log("Qoniqarli");
} else {
    console.log("Qoniqarsiz");
}
