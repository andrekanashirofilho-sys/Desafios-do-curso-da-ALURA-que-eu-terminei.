let amigos = [];

function adicionar() {
    let amigo = document.getElementById('nome-amigo').value;
    if(amigo == '') {
        alert('informe o nome do amigo!')
        return;
    }
    if(amigos.includes(amigo)) {
        alert('Amigo ja adicionado!')
        return;
    }

    amigos.push(amigo);
    atualizarLista();
    document.getElementById('nome-amigo').value = '';
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-sorteio').innerHTML = '';
    atualizarLista();
}

function sortear() {
    if (amigos.length < 4) {
        alert('adicione pelo menos 4 amigos')
        return;
    }
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio')
    for (let i = 0; i < amigos.length; i++) {

        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + ' --> ' + amigos[0] + '<br>';
        } else {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + ' --> ' + amigos[i + 1] + '<br>';
        }
    }
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function atualizarLista() {
    console.log('atualizarLista foi chamada');
    console.log('amigos:', amigos);
    
    let lista = document.getElementById('lista-amigos');
    let minhaLista = document.querySelector('ul');
    
    if (minhaLista == null) {
        minhaLista = document.createElement('ul');
        lista.appendChild(minhaLista);
    }
    
    minhaLista.innerHTML = '';
    
    for (let i = 0; i < amigos.length; i++) {
        let linhaDoAmigo = document.createElement('li');
        linhaDoAmigo.textContent = amigos[i];
        linhaDoAmigo.setAttribute('data-index', i);
        linhaDoAmigo.addEventListener('click', function() {
            let indice = linhaDoAmigo.getAttribute('data-index');
            amigos.splice(indice, 1);
            atualizarLista();
        });
        minhaLista.appendChild(linhaDoAmigo);
    }
}