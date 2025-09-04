// 1
const nome = "Filipe";
console.log(nome);
// 2
let a = 1;
let b = 54;
console.log(a + b, a - b, a * b, a / b);
// 3
let celsius = 4;
const fahrenheit = (celsius * 9) / 5 + 32;
console.log("A temperatura em Fahrenheit é:", fahrenheit);
// 4
let num = -43;
if (num > 0) {
  console.log(`O número ${num} é positivo`);
} else if (num < 0) {
  console.log(`O número ${num} é negativo`);
} else {
  console.log(`O número é zero`);
}
// 5
let x = 4;
if (x % 2 === 0) {
  console.log(`O ${x} é um número par`);
} else {
  console.log(`O ${x} é um número impar`);
}
// 6
let idade = 17;
if (idade >= 16) {
  console.log("Pode votar");
} else {
  console.log("Não pode votar, é menor de idade");
}
// 7
for (let i = 1; i <= 100; i++) {
  console.log(i);
}
// 8
for (let i = 1; i <= 10; i++) {
  console.log(`${i} * 7 = ${i * 7}`);
}
// 9
let y = 23;
for (let i = y; i >= 1; i--) {
  console.log(i);
}
// 10
const fruta = ["Maça", "Laranja", "Pessego", "Uva", "Caja"];
for (let i = 0; i < fruta.length; i++) {
  console.log("Fruta:", fruta[i]);
}
// 11
let resultado = 0;
let number = [6, 2, 5, 5, 19];
for (let i = 0; i < number.length; i++) {
  resultado += number[i];
}
console.log(resultado);
// 12
let maior = 0;
const numeros = [1, 3, 9, 4, 2];
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > maior) {
    maior = numeros[i];
  }
}
console.log(maior);
// 13
function sum(a, b) {
  return a + b;
}
console.log(sum(2, 6));
// 14
function saudacao(nome) {
  console.log(`Bem-vindo ${nome}`);
}
saudacao("Filipe");
// 15
function numeroPrimo(x) {
  let ePrimo = true;
  for (let i = 2; i < x; i++) {
    if (x % i === 0) {
      ePrimo = false;
    }
  }
  if (ePrimo === true) {
    console.log(x, "É primo");
  } else {
    console.log(x, "Não é primo");
  }
}
numeroPrimo(14);

// 16
const info = [
  {
    nome: "Filipe",
    idade: 16,
    profissao: "Dev",
  },
];
console.log(info);
// 17
const produtos = [
  {
    Produto: "Mouse",
    Preco: 25,
  },
  {
    Produto: "Teclado",
    Preco: 50,
  },
  {
    Produto: "Monitor",
    Preco: 200,
  },
  {
    Produto: "Cadeira",
    Preco: 150,
  },
];
let maiorPreco = 0;
let objeto;
for (let i = 0; i < produtos.length; i++) {
  if (produtos[i].Preco > maiorPreco) {
    maiorPreco = produtos[i].Preco;
    objeto = produtos[i];
  }
}
console.log(objeto);
// 18
const compras = [
  {
    Produto: "Arroz",
    Preco: 25,
  },
  {
    Produto: "Feijão",
    Preco: 26,
  },
  {
    Produto: "Peito de Frango",
    Preco: 28,
  },
  {
    Produto: "Batata Doce",
    Preco: 16,
  },
];
let total = 0;
for (let i = 0; i < compras.length; i++) {
  total += compras[i].Preco;
}
console.log(total);
// 19
let numeroAleatorio = 10;
let escolhido = 3;
const escolha = Math.floor(Math.random() * numeroAleatorio);
if (escolha === escolhido) {
  console.log("Acertou");
} else {
  console.log("Errou");
}
// 20
let texto = "Javascript";
let invertida = "";
for (let i = texto.length - 1; i >= 0; i--) {
  invertida += texto[i];
}
console.log(invertida);
// 21
let frase = "rapel";
let quant = 0;
const vogais = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
for (let i = 0; i < frase.length; i++) {
  for (let j = 0; j < vogais.length; j++) {
    if (frase[i] === vogais[j]) {
      quant += 1;
    }
  }
}
console.log(quant);
