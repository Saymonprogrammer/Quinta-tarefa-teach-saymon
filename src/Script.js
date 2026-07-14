const visor = document.getElementById("visor");
const botoes = document.querySelectorAll(".btn");
const apagar = document.getElementById("apagar");
const limpar = document.getElementById("limpar");
const calcula = document.getElementById("igual");

botoes.forEach(function (botao){
    botao.addEventListener("click", function (){
        visor.value += botao.textContent;
    });
});

apagar.addEventListener("click", function (){
   visor.value = visor.value.slice(0, -1);
});

limpar.addEventListener("click", function (){
    visor.value = "";
});

calcula.addEventListener("click", function (){
    if (visor.value !== ""){
        visor.value = eval(visor.value);
    }
})