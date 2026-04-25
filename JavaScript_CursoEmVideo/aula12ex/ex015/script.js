function verificar () {
   var data = new Date();
   var ano = data.getFullYear();
   var fano = document.querySelector("#txtano").value;
   var res = document.querySelector("#res");
   if (fano.length == 0 || fano > ano) {
       alert("[ERRO] Ano inválido. Verifique e tente novamente.");
   } else {
       var fsex = document.getElementsByName("radsex");
       var idade = ano - fano;
       var genero = "";
       var img = document.createElement("img");
       img.setAttribute("id", "foto");
       if (fsex[0].checked) {
           genero = "homem";
           if (idade >= 0 && idade < 10) {
               img.setAttribute("src", "foto-bebe-m.jpg");
           } else if (idade < 21) {
               img.setAttribute("src", "foto-jovem-m.jpg");
           } else if (idade < 50) {
               img.setAttribute("src", "foto-adulto-m.jpg");
           } else {
               img.setAttribute("src", "foto-idoso-m.jpg");
           }
       } else if (fsex[1].checked) {
           genero = "mulher";
           if (idade >= 0 && idade < 10) {
               img.setAttribute("src", "foto-bebe-f.jpg");
           } else if (idade < 21) {
               img.setAttribute("src", "foto-jovem-f.jpg");
           } else if (idade < 50) {
               img.setAttribute("src", "foto-adulto-f.jpg");
           } else {
               img.setAttribute("src", "foto-idoso-f.jpg");
           }
       }
       res.style.textAlign = "center";
       res.innerHTML = `Você é ${genero} e tem ${idade} anos.`;
       res.appendChild(img);
   }
}