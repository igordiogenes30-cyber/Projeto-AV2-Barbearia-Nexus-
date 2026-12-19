// Alternar tema claro/escuro
const botaoTema = document.getElementById("btn-tema");
if (botaoTema) {
    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-claro");
    });
}

// Abrir e fechar menu no celular
const botaoMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("ativo");
        const aberto = menu.classList.contains("ativo");
        botaoMenu.setAttribute("aria-expanded", aberto);
    });
}
