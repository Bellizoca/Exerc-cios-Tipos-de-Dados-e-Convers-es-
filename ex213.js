// 7
let tiposPrimitivos = ["string", 42, true, null, undefined, Symbol("id"), 100n];
tiposPrimitivos.forEach(v => console.log(v));

//8
let str = "texto";
let num = 10;
let bool = false;
let nulo = null;
let indef = indefined;
let sym = Symbol("meuSymbol");
let bigInt = 50n
console.log(str, num ,bool, nulo, inde3f, sym, bigInt);


//9
let testeSymbol = Symbol("teste");
console.log(typeof testeSymbol === "symbol");