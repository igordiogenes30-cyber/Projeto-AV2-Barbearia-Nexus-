let botaoTema = document.getElementById("btn-tema"); //campos do botao
botaoTema.addEventListener("click" , function(){
    document.body.classList.toggle("tema-claro") //qnd eu clicar em enviar
});
let botaoEntrar = document.getElementById('btn-entrar');
botaoEntrar.addEventListener("click", function() {
    window.location.href = "login.html"
})
