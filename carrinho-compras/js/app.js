    let totalgeral;
    limpar();


function adicionar() {
    let produto = document.getElementById('produto').value; 
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = parseInt(produto.split('R$')[1]);
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let preco = valorUnitario * quantidade
    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${valorUnitario}</span>
        </section>`;

    totalgeral = totalgeral + preco
    let campoTotal = document.getElementById('valor-total')
    campoTotal.textContent = `R$ ${totalgeral}`
    document.getElementById('quantidade').value = 0;
}

function limpar() {
    totalgeral = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent  = 'R$ 0';

}