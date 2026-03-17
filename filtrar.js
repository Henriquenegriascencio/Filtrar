const usuarios = [ //Cria variavel que vai armazenar uma lista (array)
    { nome: "Carlos", idade: 32},
    { nome: "Ana", idade: 28},
    { nome: "Felipe", idade: 40}
];

// Encontrando um objeto // O .find vai buscar // === é exatamente igual
const ana = usuarios.find(usuario => usuario.idade === "Ana");
console.log(ana);

// Filtrando objetos //O .filter vai filtrar os elementos
const usuariosAcimaDe30 = usuarios.filter(usuario => usuario.idade > 30);
console.log(usuariosAcimaDe30);

// Ordenando objetos por idade // o .sort vai ordenar
const usuariosOrdenadosPorIdade = usuarios.sort((a, b) => a.idade - b.idade);
console.log(usuariosOrdenadosPorIdade);

// Ordenando objetos por idade // o .sort vai ordenar
const usuariosOrdenadosPorIdade2 = usuarios.sort((b, a) => b.idade - a.idade);
console.log(usuariosOrdenadosPorIdade2);
