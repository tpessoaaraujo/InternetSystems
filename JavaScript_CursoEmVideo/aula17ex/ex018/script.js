const numeros = [];

function adicionarNumero() {
    const input = document.querySelector('#numero');
    const numero = Number(input.value);

    if (numero >= 1 && numero <= 100 && !numeros.includes(numero)) {
        numeros.push(numero);
        const option = document.createElement('option');
        option.text = `Número ${numero} adicionado`;
        document.querySelector('#listaNumeros').appendChild(option);
        input.value = '';
    } else {
        alert('Número inválido. Digite um número entre 1 e 100 que ainda não tenha sido adicionado.');
    }
}

function finalizar() {
    if (numeros.length === 0) {
        alert('Adicione números antes de finalizar.');
        return;
    }

    const soma = numeros.reduce((acc, val) => acc + val, 0);
    const resultado = document.querySelector('#resultado');
    resultado.innerHTML = `
        Ao todo, temos ${numeros.length} números adicionados.<br><br>
        O maior valor informado foi ${Math.max(...numeros)}.<br><br>
        O menor valor informado foi ${Math.min(...numeros)}.<br><br>
        A soma dos valores informados é ${soma}.<br><br>
        A média dos valores informados é ${(soma / numeros.length).toFixed(2)}.
    `;
}