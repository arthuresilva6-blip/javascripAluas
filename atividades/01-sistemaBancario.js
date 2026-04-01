/*****************************************************
            Exercícios para fixação
*****************************************************/
/*
1. Crie uma variável e atribua o nome de uma pessoa;
2. Crie uma variável e atribua o nome de um banco;
3. Crie uma variável e atribua o número da agência;
4. Crie uma variável e atribua o número da conta;
5. Crie uma variável e atribua o saldo da conta;
6. Imprima(mostre) os dados e o saldo da conta;
7. Efetue e imprima 5 movimentações na conta;
8. Imprima novamente os dados e o saldo da conta;
9. Crie uma variável para calcular o total depositado e outra para o total sacado, e exiba esses valores;
*/
console.log("Sistema bancario");

let pessoa = "Dante";
let banco = "Bradesco";
let agencia = 13;
let conta = "12345678-9";
let saldo = 40000;

console.log("Nome é", pessoa, "Conta no banco", banco, "A agência é", agencia, "O número da conta é", conta, "O saldo da conta é",saldo);

var entrada1 = 500;
var entrada2 = 200;
var entrada3 = 1000;
var saida1 = 10000;
var saida2 = 20000;
console.log("Entradas", entrada1 + entrada2 + entrada3, "saidas", saida1 + saida2);

var pixdeposito = 1700;
var pixsacado = 30000;
console.log("Recebeu", pixdeposito, "No pix", "e pagou", pixsacado, "No pix");
console.log("Agora o saldo dele é", saldo + pixdeposito - pixsacado)