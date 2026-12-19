let botaoTema = document.getElementById("btn-tema");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("tema-claro");
});

let botaoAcessar = document.getElementById("btn-acessar");

botaoAcessar.addEventListener("click", function() {
    window.location.href = "principal.html";
});