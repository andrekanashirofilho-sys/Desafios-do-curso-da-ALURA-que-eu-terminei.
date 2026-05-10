 function comprar() {
    let tipo = document.getElementById('tipo-ingresso').value;
    let qtd = parseInt(document.getElementById('qtd').value);

    if(tipo == 'pista') {
        comprarPista(qtd);
    } else if (tipo == 'superior') {
        comprarsuperior(qtd);
    } else if (tipo == 'inferior') {
        comprarinferior(qtd);
}
}
 
function comprarPista(qtd) {
    let quantidadepista = document.getElementById('qtd-pista').innerHTML;
    converterParaInteiro(quantidadepista);
    if (qtd < 0) {
        alert(mensagemInd);
    } else if (qtd > quantidadepista) {
        alert(mensagemInd);
    } else { 
        quantidadepista = quantidadepista - qtd;
        alert(mensagemP);
        document.getElementById('qtd-pista').innerHTML = quantidadepista;
        return;
    }
}
function comprarinferior(qtd) {
    let quantidadeinferior = document.getElementById('qtd-inferior').innerHTML;
    converterParaInteiro(quantidadeinferior);
    if (qtd > quantidadeinferior) {
        alert(mensagemInd);
    } else { 
        quantidadeinferior = quantidadeinferior - qtd;
        alert(mensagemP);
        document.getElementById('qtd-inferior').innerHTML = quantidadeinferior;
        return;
    }
}
function comprarsuperior(qtd) {
    let quantidadesuperior = document.getElementById('qtd-superior').innerHTML;
    converterParaInteiro(quantidadesuperior);
    if (qtd > quantidadesuperior) {
        alert(mensagemInd);
    } else { 
        quantidadesuperior = quantidadesuperior - qtd;
        alert(mensagemP);
        document.getElementById('qtd-superior').innerHTML = quantidadesuperior;
        return;
    }
}
 

let mensagemInd = '!!ERRO!! Quantidade indisponivel';
let mensagemP = 'Compra Realizada';

function converterParaInteiro(texto) {
    return parseInt(texto);
}



function somar(numero1, numero2) {
    let resultado
    resultado = numero1 + numero2
    return resultado
}
function subtrair(numero1, numero2) {
    let resultado
    resultado = numero1 - numero2
    return resultado
}
function multiplicar(numero1, numero2) {
    let resultado
    resultado = numero1 * numero2
    return resultado
}
function dividir(numero1, numero2) {
    let resultado
    resultado = numero1 / numero2
    return resultado
}
