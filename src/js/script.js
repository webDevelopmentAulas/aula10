// localStorage.setItem('Boas-vindas', 'Olá, Dev!');
// localStorage.setItem('valido', true);
// localStorage.setItem('numero', 20);


// let mensagem = localStorage.getItem('Boas-vindas');
// let tipo = localStorage.getItem('valido');
// let numero = localStorage.getItem('numero');

// console.log(mensagem);
// console.log(tipo);
// console.log(numero);



sessionStorage.setItem('selecionados', [1, 2, 3]);
sessionStorage.setItem('valido', false);
sessionStorage.setItem('email', 'info@email.com');

let lista = sessionStorage.getItem('selecionados').split(",");
let tipo = sessionStorage.getItem('valido') == 'true';
let email = sessionStorage.getItem('email');

console.log(lista);
console.log(tipo);
console.log(email);



for (let i = 0; i < localStorage.length; i++){
    let chave = localStorage.ket(i);
    console.log("Chave: " + chave + "   Valor: " + localStorage.getItem(chave));
}


localStorage.removeItem('boas-vindas');
sessionStorage.removeItem('valido');

localStorage.clear()
sessionStorage.clear()