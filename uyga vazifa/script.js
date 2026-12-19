// IF sharti ---------------------------



// 1-----------------------------------

// let userInput = +prompt("Son kiriting");

// if (userInput > 0) {
//     alert("Musbat son");
// }

// if (userInput < 0) {
//     alert("Manfiy son");
// }

// if (userInput === 0) {
//     alert("Neytral son");
// }



// 2------------------------------------

// let age = prompt(`Yoshingizni kiritng: `);
// if (age >=18){
//     alert(`Siz voyaga yetgansiz`)
// }


// 3-------------------------------------------

// let num = prompt(`Son kiritinng: `);
// if (num === "" || num === null){
//     alert(`Son kiritilmadi `); // bu qo'shilmasa shunchaki okni bosganda juft son deb chiqararkan

// }
// if (num !== "" && num !== null && num % 2 === 0){
//     alert(`Juft son`);
// }
// if (num !== "" && num !== null && num % 2 !== 0){
//     alert(`Toq son`);
// }



// 4-------------------------------------------------

// let password = prompt("Parolni kiriting:");

// if (password === "admin123") {
//     alert("Xush kelibsiz.");
// }

// if (password === "") {
//     alert("Parol kiritilmadi!");
// }

// if (password !== "admin123" && password !== "" && password !== null) {
//     alert(`Parol noto'g'ri`);
// }



// 5---------------------------------------------------


// let ball = prompt(`Imtihon balingizni kiriting: `);

// if (ball === "" || ball === null){
//     alert(`Natijani bilish uchun ball kiriting.`)
// }

// if ((ball >= 60) && (ball !== null && ball !== "")) {
//     alert(`Siz imtihondan o'tdingiz`);
// }

// if ((ball <= 60) && (ball !== null && ball !== "")){
//     alert(`Siz imtihondan o'tmadingiz`);
// }


// 6----------------------------------------------------

// let summa = prompt("Xarid summasini kiriting:");

// if (summa === "" || summa === null) {
//     alert("Xarid summasini kiriting!");
// }
//         //  shartda 100000dan katta bo'lsa deyilgani uchun = qilmadim
// if (summa > 100000 && summa !== "" && summa !== null) {
//     alert("Sizga chegirma beriladi");
// }

// if (summa <= 100000 && summa !== "" && summa !== null) {
//     alert("Sizga chegirma berilmaydi");
// }


// 7-----------------------------------------------------

// let harorat = prompt("Haroratni kiriting:");

// if (harorat === "" || harorat === null) {
//     alert("Haroratni kiriting!");
// }

// if (harorat > 30) {
//     alert("Havo issiq");
// }

// if (harorat <= 30 && harorat !== "" && harorat !== null) {
//     alert("Havo issiq emas");
// }




// 8-------------------------------------------------

// let num = prompt("Son kiriting:");

// if (num === "" || num === null) {
//     alert("Son kiritilmadi!");
// }

// if (num % 3 === 0 && num !== "" && num !== null) {
//     alert("3 ga bo‘linadi");
// }

// if (num % 3 !== 0 && num !== "" && num !== null) {
//     alert("3 ga bo‘linmaydi");
// }


// 9------------------------------------------------------------

// let age = prompt("Yoshingizni kiriting:");

// if (age === "" || age === null) {
//     alert("Yoshingizni kiriting!");
// }

// if (age > 16) {
//     alert("Imtihonga qatnashishingiz mumkin");
// }

// if (age <= 16 && age !== "" && age !== null) {
//     alert("Imtihonga qatnashishingiz mumkin emas");
// }



// 10----------------------------------------------------

// let num1 = prompt("Birinchi sonni kiriting:");
// let num2 = prompt("Ikkinchi sonni kiriting:");

// if (num1 === "" || num1 === null || num2 === "" || num2 === null){
//     alert("ikkala sonni ham kiriting");
// }
// if(isNaN(num1) || isNaN(num2)){
//     alert(`Faqat son kiriting`);
// }

// if (num1 !== "" && num1 !== null && num2 !== "" && num2 !== null){
//     if (+num1 > +num2) {
//         alert("Birinchi son katta");
//     }

//     if (+num1 < +num2) {
//         alert("Ikkinchi son katta");
//     }

//     if (+num1 === +num2) {
//         alert("Sonlar teng");
//     }
// }



// ELSE IF ----------------------------------------------------------------------

// 11-----------------------------------
// Musbat, manfiy yoki nol

// let num = prompt("Son kiriting:");

// if (num === "" || num === null) {
//     alert("Son kiritilmadi!");
// }

// if (num !== "" && num !== null) {

//     if (isNaN(num)) {
//         alert("Faqat son kiriting!");
//     }

//     if (+num > 0) {
//         alert("Musbat son");
//     }

//     if (+num < 0) {
//         alert("Manfiy son");
//     }

//     if (+num === 0) {
//         alert("Nol");
//     }
// }



// 12-----------------------------------
// O'quvchi bahosi

// let ball = prompt("Imtihon balingizni kiriting:");

// if (ball === "" || ball === null) {
//     alert("Ball kiritilmadi!");
// }

// if (ball !== "" && ball !== null) {

//     if (isNaN(ball) || ball < 0 || ball > 100) {
//         alert("0 dan 100 gacha ball kiriting!");
//     }

//     if (ball >= 90 && ball <= 100) {
//         alert("A'lo");
//     }

//     if (ball >= 70 && ball < 90) {
//         alert("Yaxshi");
//     }

//     if (ball >= 60 && ball < 70) {
//         alert("Qoniqarli");
//     }

//     if (ball >= 0 && ball < 60) {
//         alert("Qoniqarsiz");
//     }
// }



// 13-----------------------------------
// Yosh kategoriyasi

// let age = prompt("Yoshingizni kiriting:");

// if (age === "" || age === null) {
//     alert("Yosh kiritilmadi!");
// }

// if (age !== "" && age !== null) {

//     if (isNaN(age) || age < 0) {
//         alert("Yoshingizni to'g'ri kiriting!");
//     }

//     if (age >= 0 && age < 13) {
//         alert("Bola");
//     }

//     if (age >= 13 && age < 18) {
//         alert("O'smir");
//     }

//     if (age >= 18 && age < 60) {
//         alert("Katta");
//     }

//     if (age >= 60) {
//         alert("Keksa");
//     }
// }



// 14-----------------------------------
// Hafta kunini aniqlash

// let day = prompt("1 dan 7 gacha son kiriting:");

// if (day === "" || day === null) {
//     alert("Son kiritilmadi!");
// }

// if (day !== "" && day !== null) {

//     if (isNaN(day) || day < 1 || day > 7 || day % 1 !== 0) {
//         alert("1 dan 7 gacha butun son kiriting!");
//     }

//     // % 1 === 0 sonning butun ekanligini tekshiradi

//     if (day >= 1 && day <= 5 && day % 1 === 0) {
//         alert("Ish kuni");
//     }

//     if (day >= 6 && day <= 7 && day % 1 === 0) {
//         alert("Dam olish kuni");
//     }
// }



// 15-----------------------------------
// Sonlarni taqqoslash

// let num1 = prompt("Birinchi sonni kiriting:");
// let num2 = prompt("Ikkinchi sonni kiriting:");

// if (num1 === "" || num1 === null || num2 === "" || num2 === null) {
//     alert("Ikkala sonni ham kiriting!");
// }

// if (num1 !== "" && num1 !== null && num2 !== "" && num2 !== null) {

//     if (isNaN(num1) || isNaN(num2)) {
//         alert("Faqat son kiriting!");
//     }

//     // Taqqoslash vaqtida qiymatlarni songa aylantiramiz

//     if (+num1 > +num2) {
//         alert("Birinchi son katta");
//     }

//     if (+num1 < +num2) {
//         alert("Ikkinchi son katta");
//     }

//     if (+num1 === +num2) {
//         alert("Sonlar teng");
//     }
// }



// 16-----------------------------------
// Harorat kategoriyasi

// let temp = prompt("Haroratni kiriting:");

// if (temp === "" || temp === null) {
//     alert("Harorat kiritilmadi!");
// }

// if (temp !== "" && temp !== null) {

//     if (isNaN(temp)) {
//         alert("Faqat son kiriting!");
//     }

//     if (temp < 0) {
//         alert("Juda sovuq");
//     }

//     if (temp >= 0 && temp < 16) {
//         alert("Sovuq");
//     }

//     if (temp >= 16 && temp < 26) {
//         alert("Iliq");
//     }

//     if (temp >= 26 && temp <= 35) {
//         alert("Issiq");
//     }

//     if (temp > 35) {
//         alert("Juda issiq");
//     }
// }



// 17-----------------------------------
// Bankomat

// let balance = prompt("Hisobingizdagi pul miqdorini kiriting:");

// if (balance === "" || balance === null) {
//     alert("Mablag' miqdorini kiriting!");
// }

// if (balance !== "" && balance !== null) {

//     if (isNaN(balance) || balance < 0) {
//         alert("Mablag' miqdorini to'g'ri kiriting!");
//     }

//     if (+balance === 0) {
//         alert("Hisobingiz bo'sh");
//     }

//     if (balance > 0 && balance <= 100000) {
//         alert("Mablag'ingiz kam");
//     }

//     if (balance > 100000 && balance <= 1000000) {
//         alert("Mablag'ingiz yetarli");
//     }

//     if (balance > 1000000) {
//         alert("Mablag'ingiz ko'p");
//     }
// }



// 18-----------------------------------
// Sonning raqamlar soni

// let num = prompt("0 dan 999 gacha son kiriting:");

// if (num === "" || num === null) {
//     alert("Son kiritilmadi!");
// }

// if (num !== "" && num !== null) {

//     if (isNaN(num) || num < 0 || num > 999 || num % 1 !== 0) {
//         alert("0 dan 999 gacha butun son kiriting!");
//     }

//     if (num >= 0 && num <= 9 && num % 1 === 0) {
//         alert("Bir xonali");
//     }

//     if (num >= 10 && num <= 99 && num % 1 === 0) {
//         alert("Ikki xonali");
//     }

//     if (num >= 100 && num <= 999 && num % 1 === 0) {
//         alert("Uch xonali");
//     }
// }



// 19-----------------------------------
// Transport tezligi

// let speed = prompt("Transport tezligini kiriting:");

// if (speed === "" || speed === null) {
//     alert("Tezlik kiritilmadi!");
// }

// if (speed !== "" && speed !== null) {

//     if (isNaN(speed) || speed < 0) {
//         alert("Tezlikni to'g'ri kiriting!");
//     }

//     if (speed >= 0 && speed <= 30) {
//         alert("Sekin");
//     }

//     if (speed > 30 && speed <= 60) {
//         alert("O'rtacha");
//     }

//     if (speed > 60 && speed <= 90) {
//         alert("Tez");
//     }

//     if (speed > 90) {
//         alert("Juda tez");
//     }
// }



// 20-----------------------------------
// Login va parol

// To'g'ri login: admin
// To'g'ri parol: admin123

// let login = prompt("Loginni kiriting:");
// let password = prompt("Parolni kiriting:");

// if (login === "" || login === null || password === "" || password === null) {
//     alert("Login va parolni kiriting!");
// }

// if (login !== "" && login !== null && password !== "" && password !== null) {

//     if (login === "admin" && password === "admin123") {
//         alert("Tizimga kirdingiz");
//     }

//     if (login !== "admin") {
//         alert("Login xato");
//     }

//     if (password !== "admin123") {
//         alert("Parol xato");
//     }
// }



// WHILE MAVZUSI ----------------------------------------

// 1----------------------------------------------------
// 1 dan 10 gacha sonlarni chiqarish

// let i = 1;

// while (i <= 10) {
//     console.log(i);
//     i++;
// }



// 2----------------------------------------------------
// 10 dan 1 gacha teskari tartibda chiqarish

// let i = 10;

// while (i >= 1) {
//     console.log(i);
//     i--;
// }



// 3----------------------------------------------------
// 1 dan 20 gacha juft sonlarni chiqarish

// let i = 1;

// while (i <= 20) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
//     i++;
// }



// 4----------------------------------------------------
// 1 dan 20 gacha toq sonlarni chiqarish

// let i = 1;

// while (i <= 20) {
//     if (i % 2 !== 0) {
//         console.log(i);
//     }
//     i++;
// }



// 5----------------------------------------------------
// 1 dan 10 gacha sonlar yig'indisini hisoblash

// let i = 1;
// let summa = 0;

// while (i <= 10) {
//     summa = summa + i;
//     i++;
// }

// console.log(`Sonlar yig'indisi: ${summa}`);



// 6----------------------------------------------------
// 5 karra jadvali

// let i = 1;

// while (i <= 10) {
//     console.log(`5 x ${i} = ${5 * i}`);
//     i++;
// }



// 7----------------------------------------------------
// Foydalanuvchi kiritgan sonni 1 gacha kamaytirish

// let num = prompt("Son kiriting:");

// if (num === null || num.trim() === "") {
//     alert("Son kiritilmadi!");
// }

// if (num !== null && num.trim() !== "") {

//     if (isNaN(num) || num < 1 || num % 1 !== 0) {
//         alert("Musbat butun son kiriting!");
//     }

//     if (num >= 1 && num % 1 === 0) {
//         num = +num;

//         while (num >= 1) {
//             console.log(num);
//             num--;
//         }
//     }
// }



// 8----------------------------------------------------
// To'g'ri parol kiritilguncha qayta so'rash

// let password = prompt("Parolni kiriting:");

// while (password !== "12345" && password !== null) {
//     alert("Parol noto'g'ri!");
//     password = prompt("Parolni qayta kiriting:");
// }

// if (password === "12345") {
//     alert("Xush kelibsiz!");
// }

// if (password === null) {
//     alert("Jarayon bekor qilindi!");
// }



// 9----------------------------------------------------
// Foydalanuvchi 0 kiritguncha sonlarni qo'shish

// let summa = 0;
// let num = prompt("Son kiriting. Tugatish uchun 0 kiriting:");

// while (num !== null) {

//     if (num.trim() === "" || isNaN(num) || !isFinite(num)) {
//         alert("To'g'ri son kiriting!");
//     }

//     if (num.trim() !== "" && isFinite(num)) {

//         if (+num === 0) {
//             break;
//         }

//         summa = summa + +num;
//     }

//     num = prompt("Keyingi sonni kiriting:");
// }

// console.log(`Sonlar yig'indisi: ${summa}`);



// 10---------------------------------------------------
// Foydalanuvchidan 10 ta son olib, yig'indisini hisoblash

// let i = 1;
// let summa = 0;

// while (i <= 10) {

//     let num = prompt(`${i}-sonni kiriting:`);

//     if (num === null) {
//         alert("Jarayon bekor qilindi!");
//         break;
//     }

//     if (num.trim() === "" || isNaN(num) || !isFinite(num)) {
//         alert("To'g'ri son kiriting!");
//     }

//     if (num.trim() !== "" && isFinite(num)) {
//         summa = summa + +num;
//         i++;
//     }
// }

// if (i === 11) {
//     console.log(`10 ta sonning yig'indisi: ${summa}`);
// }


// SWITCH CASE MAVZUSI -----------------------------------


// 1-----------------------------------------------------
// Hafta kunlari

// let day = prompt("1 dan 7 gacha son kiriting:");

// switch (day) {
//     case "1":
//         alert("Dushanba");
//         break;
//     case "2":
//         alert("Seshanba");
//         break;
//     case "3":
//         alert("Chorshanba");
//         break;
//     case "4":
//         alert("Payshanba");
//         break;
//     case "5":
//         alert("Juma");
//         break;
//     case "6":
//         alert("Shanba");
//         break;
//     case "7":
//         alert("Yakshanba");
//         break;
//     default:
//         alert("1 dan 7 gacha son kiriting!");
// }



// 2-----------------------------------------------------
// Oylar

// let month = prompt("1 dan 12 gacha son kiriting:");

// switch (month) {
//     case "1":
//         alert("Yanvar");
//         break;
//     case "2":
//         alert("Fevral");
//         break;
//     case "3":
//         alert("Mart");
//         break;
//     case "4":
//         alert("Aprel");
//         break;
//     case "5":
//         alert("May");
//         break;
//     case "6":
//         alert("Iyun");
//         break;
//     case "7":
//         alert("Iyul");
//         break;
//     case "8":
//         alert("Avgust");
//         break;
//     case "9":
//         alert("Sentabr");
//         break;
//     case "10":
//         alert("Oktabr");
//         break;
//     case "11":
//         alert("Noyabr");
//         break;
//     case "12":
//         alert("Dekabr");
//         break;
//     default:
//         alert("1 dan 12 gacha son kiriting!");
// }



// 3-----------------------------------------------------
// Oddiy kalkulyator

// let num1 = prompt("Birinchi sonni kiriting:");
// let num2 = prompt("Ikkinchi sonni kiriting:");
// let amal = prompt("Amalni kiriting: +, -, *, /");

// if (num1 === null || num2 === null || num1 === "" || num2 === "") {
//     alert("Ikkala sonni ham kiriting!");
// }

// else if (num1.trim() === "" || num2.trim() === "" || !isFinite(num1) || !isFinite(num2)) {
//     alert("Faqat son kiriting!");
// }

// else {
//     num1 = +num1;
//     num2 = +num2;

//     switch (amal) {
//         case "+":
//             alert(`Natija: ${num1 + num2}`);
//             break;
//         case "-":
//             alert(`Natija: ${num1 - num2}`);
//             break;
//         case "*":
//             alert(`Natija: ${num1 * num2}`);
//             break;
//         case "/":
//             if (num2 === 0) {
//                 alert("Nolga bo'lish mumkin emas!");
//             } else {
//                 alert(`Natija: ${num1 / num2}`);
//             }
//             break;
//         default:
//             alert("Amal noto'g'ri yoki kiritilmagan!");
//     }
// }



// 4-----------------------------------------------------
// Fasllar

// let season = prompt("1 dan 4 gacha son kiriting:");

// switch (season) {
//     case "1":
//         alert("Qish");
//         break;
//     case "2":
//         alert("Bahor");
//         break;
//     case "3":
//         alert("Yoz");
//         break;
//     case "4":
//         alert("Kuz");
//         break;
//     default:
//         alert("1 dan 4 gacha son kiriting!");
// }



// 5-----------------------------------------------------
// Transport turi

// let transport = prompt("Transport nomini kiriting: car, bus, bike, train");

// switch (transport) {
//     case "car":
//         alert("Avtomobil");
//         break;
//     case "bus":
//         alert("Avtobus");
//         break;
//     case "bike":
//         alert("Velosiped");
//         break;
//     case "train":
//         alert("Poyezd");
//         break;
//     default:
//         alert("Transport turi noto'g'ri kiritildi!");
// }



// 6-----------------------------------------------------
// Baholar

// let grade = prompt("Bahoni kiriting: A, B, C, D");

// switch (grade) {
//     case "A":
//     case "a":
//         alert("A'lo");
//         break;
//     case "B":
//     case "b":
//         alert("Yaxshi");
//         break;
//     case "C":
//     case "c":
//         alert("Qoniqarli");
//         break;
//     case "D":
//     case "d":
//         alert("Qoniqarsiz");
//         break;
//     default:
//         alert("Bahoni to'g'ri kiriting!");
// }



// 7-----------------------------------------------------
// Til tanlash

// let lang = prompt("Til kodini kiriting: uz, en, ru");

// switch (lang) {
//     case "uz":
//         alert("Salom");
//         break;
//     case "en":
//         alert("Hello");
//         break;
//     case "ru":
//         alert("Привет");
//         break;
//     default:
//         alert("Til kodi noto'g'ri kiritildi!");
// }



// 8-----------------------------------------------------
// Telefon menyusi

// let menu = prompt(`Menyuni tanlang:
//
// 1. Balansni ko'rish
// 2. Pul yechish
// 3. Pul o'tkazish
// 4. Chiqish
//
// Tanlovingiz:`);

// switch (menu) {
//     case "1":
//         alert("Balansni ko'rish bo'limi");
//         break;
//     case "2":
//         alert("Pul yechish bo'limi");
//         break;
//     case "3":
//         alert("Pul o'tkazish bo'limi");
//         break;
//     case "4":
//         alert("Tizimdan chiqdingiz!");
//         break;
//     default:
//         alert("Noto'g'ri tanlov!");
// }



// 9-----------------------------------------------------
// Hayvonlar

// let animal = prompt("Hayvon nomini kiriting: dog, cat, lion, cow");

// switch (animal) {
//     case "dog":
//         alert("It");
//         break;
//     case "cat":
//         alert("Mushuk");
//         break;
//     case "lion":
//         alert("Sher");
//         break;
//     case "cow":
//         alert("Sigir");
//         break;
//     default:
//         alert("Hayvon nomi noto'g'ri kiritildi!");
// }



// 10----------------------------------------------------
// Restoran menyusi

let menu = prompt(`Taomni tanlang:

1. Osh
2. Lag'mon
3. Manti
4. Somsa
5. Shashlik

Tanlovingiz:`);

switch (menu) {
    case "1":
        alert("Siz Osh tanladingiz");
        break;
    case "2":
        alert("Siz Lag'mon tanladingiz");
        break;
    case "3":
        alert("Siz Manti tanladingiz");
        break;
    case "4":
        alert("Siz Somsa tanladingiz");
        break;
    case "5":
        alert("Siz Shashlik tanladingiz");
        break;
    default:
        alert("Bunday taom menyuda mavjud emas!");
}