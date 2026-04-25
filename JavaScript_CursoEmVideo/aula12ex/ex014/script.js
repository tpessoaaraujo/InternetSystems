var mensagem = document.getElementById("mensagem");
var imagem = document.getElementById("imagem");
var data = new Date();
var hora = data.getHours();

function carregar() {
    if (hora >= 0 && hora < 12) {
        mensagem.innerHTML = "Bom Dia!";
        mensagem.innerHTML += "<br>Agora são " + hora + " horas.";
        imagem.src = "fotomanha.jpg";
        document.body.style.backgroundColor = "#ddcfb1ff";
    } else if (hora >= 12 && hora <= 18) {
        mensagem.innerHTML = "Boa Tarde!";
        mensagem.innerHTML += "<br>Agora são " + hora + " horas.";
        imagem.src = "fototarde.jpg";
        document.body.style.backgroundColor = "#c49380ff";
    } else {
        mensagem.innerHTML = "Boa Noite!";
        mensagem.innerHTML += "<br>Agora são " + hora + " horas.";
        imagem.src = "fotonoite.jpg";
        document.body.style.backgroundColor = "#515154";
    }
}

carregar();