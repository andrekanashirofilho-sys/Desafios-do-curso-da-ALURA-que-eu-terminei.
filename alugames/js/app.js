function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`)
    let imagem = gameClicado.querySelector('.dashboard__item__img')
    let botao = gameClicado.querySelector('.dashboard__item__button')

    if (imagem.classList.contains('dashboard__item__img--rented')) {
        if (confirm('Quer mesmo devolver o jogo?')) {
            imagem.classList.remove('dashboard__item__img--rented')
            botao.textContent = 'Alugar'
            botao.classList.remove('dashboard__item__button--return')   
                        console.log(jogosEmAluguel())
        } else {
    }
        } else if (confirm('Quer mesmo alugar o jogo?'))  {
            
            imagem.classList.add('dashboard__item__img--rented')
            botao.textContent = 'Devolver'
        botao.classList.add('dashboard__item__button--return')  
                    console.log(jogosEmAluguel())
            }
    }
    function jogosEmAluguel() {
    return document.querySelectorAll('.dashboard__item__img--rented').length
    }
