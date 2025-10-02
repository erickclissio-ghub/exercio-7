let n1 = parseInt(prompt("digite o valor 1:"));
let n2 = parseInt(prompt("digite o valor 2:"));
let resposta = n1*n2;

document.getElementById("saida").innerHTML =`
a multiplicaçao dos numeros: $(n1} x $(n2} = ${resposta}
`;
