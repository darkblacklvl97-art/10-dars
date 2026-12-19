// IF sharti - 5-masala
// Imtihon bali 60 va undan yuqori bo'lsa o'tgan, aks holda o'tmagan

let ball = prompt("Imtihon balingizni kiriting:");

if (ball === null || ball.trim() === "") {
    console.log("Natijani bilish uchun ball kiriting.");
}

if (ball !== null && ball.trim() !== "") {
    if (isNaN(ball) || ball < 0 || ball > 100) {
        console.log("0 dan 100 gacha ball kiriting!");
    }

    if (!isNaN(ball) && ball >= 60 && ball <= 100) {
        console.log("Siz imtihondan o'tdingiz");
    }

    // 60 ball o'tish bali, shuning uchun o'tmaganlar uchun < 60
    if (!isNaN(ball) && ball >= 0 && ball < 60) {
        console.log("Siz imtihondan o'tmadingiz");
    }
}
