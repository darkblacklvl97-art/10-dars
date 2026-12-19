
// ==== For loop ===== 
// for(let i = 10; i != 0; i--){
//     console.log(`salom`, i);
// }

// ==== While loop ====

// let password = `2345`
// let userInput = prompt(`parol kiriting`);

// while(password !== userInput){
//     console.log(`xato parol`);
//     userInput = prompt(`Try again`);
    
// }


// =========================================

let password = '2345';
let urinishlarSoni = 3;
let userInput = prompt(`parol kiriting`);
urinishlarSoni = urinishlarSoni - 1;

while (password !== userInput && urinishlarSoni > 0){
    console.log(`Parolni xato kiritdingiz`);
    userInput = prompt(`urinishlar soni ${urinishlarSoni}ta qoldi`);
    urinishlarSoni--
    if(urinishlarSoni === 0){
        alert(`Siz Blocklandingiz`)
    }
}

if(userInput === password){
    console.log(`tizimga xush kelibsiz`);
}