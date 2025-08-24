const readline = require('readline-sync')

console.log("Contagem regressiva")

const numero = readline.questionFloat ("Digite um numero:")

for(let i = numero; i >= 0; i--){
console.log("Iniciando contagem regressiva:", (i))
}
