function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    let numero;
    let sorteados = [];
    let numerosDisponiveis = (ate - de + 1);

     if (quantidade < numerosDisponiveis) {
        alert('da nao man')
    } else {
    for(let i = 0; i < quantidade; i++) {
    numero = geradorDeNumeroAleatorio(de, ate);
    while (sorteados.includes(numero)) {
    numero = geradorDeNumeroAleatorio(de, ate);
    }
    sorteados.push(numero);
}
    }


    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados} </label>`
    alterarStatusBotao();
}   

function geradorDeNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao() {
   let botao = document.getElementById('btn-reiniciar')
   if (botao.classList.contains('container__botao-desabilitado')) {
    botao.classList.remove('container__botao-desabilitado')
    botao.classList.add('container__botao')
   } else {
    botao.classList.remove('container__botao')    
    botao.classList.add('container__botao-desabilitado')
   }
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`;
    alterarStatusBotao();
}