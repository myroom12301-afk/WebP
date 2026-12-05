let card = prompt("Какая у тебя карта?");
let litr = +prompt("Сколько литров заправил?");

let ball = 0;

if (card == "SILVER") {
    ball = litr * 0.5;
}

if (card == "GOLD") {
    ball = litr * 0.75;
}

if (card == "PLATINUM") {
    ball = litr * 1;
}

alert("Твои баллы: " + ball);
