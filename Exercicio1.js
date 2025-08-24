let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

let soma = 0

for(let i=0; i < num.length; i++){
    if(num[i] % 2 != 0){
        soma += num[i]
    }
}
    console.log("A soma do numeros impares de 1 a 20 e", soma)