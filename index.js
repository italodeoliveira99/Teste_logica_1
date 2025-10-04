let nome ;
let nivel ;

nome = "italo"
nivel = 8001

if (nivel < 1000) {
    console.log("Seu nível é Ferro");
} else if (nivel >= 1000 && nivel <= 2000) {
    console.log("Seu nível é Bronze");
} else if (nivel >= 2001 && nivel <= 5000) {
    console.log("Seu nível é Prata");
} else if (nivel >= 5001 && nivel <= 7000) {
    console.log("Seu nível é Ouro");
} else if (nivel >= 7001 && nivel <= 8000) {
    console.log("Seu nível é Platina");
} else if (nivel >= 8001 && nivel <= 9000) { 
    console.log("Seu nível é Ascendente");
} else if (nivel >= 9001 && nivel <= 10000) {
    console.log("Seu nível é Imortal");
} else if (nivel > 10000) {
    console.log("Nível máximo alcançado!");
}
console.log("O Herói de nome " + nome + " está no nível " + nivel + ".");


