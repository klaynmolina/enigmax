// Feedback + Pedir Mais Níveis (funciona nas páginas que tiverem os modais)
function pedirNiveis() {
    if (!document.getElementById("niveis-modal")) { return; }
    document.getElementById("niveis-modal").style.display = "flex";
    document.getElementById("niveis-input").value = "";
    document.getElementById("niveis-input").focus();
}

function fecharNiveis() {
    if (!document.getElementById("niveis-modal")) { return; }
    document.getElementById("niveis-modal").style.display = "none";
}

function enviarPedidoNiveis() {
    var quantidade = document.getElementById("niveis-input").value;
    if (!quantidade || parseInt(quantidade) < 1) {
        alert("Digite quantos níveis deseja.");
        document.getElementById("niveis-input").focus();
        return;
    }
    var assunto = encodeURIComponent("solicitação de níveis");
    var corpo = encodeURIComponent("Olá KlaynMolina,\n\nEu completei todos os níveis do ENIGMAX e gostaria de solicitar " + quantidade + " nível(ns) adicional(is).\n\nObrigado!");
    window.location.href = "mailto:klaynmolina@gmail.com?subject=" + assunto + "&body=" + corpo;
    fecharNiveis();
}

function abrirFeedback() {
    document.getElementById("feedback-modal").style.display = "flex";
    document.getElementById("feedback-texto").value = "";
    document.getElementById("feedback-texto").style.display = "";
    document.getElementById("feedback-botoes").style.display = "";
    document.getElementById("feedback-sucesso").style.display = "none";
    document.getElementById("feedback-rating").value = "0";
    document.getElementById("feedback-dica").textContent = "Conte o que achou do jogo, o que pode melhorar e o que seria interessante adicionar.";
    document.getElementById("avaliacao-label").textContent = "Avalie de 1 a 5 estrelas:";
    document.getElementById("avaliacao-label").style.display = "";
    document.getElementById("star-rating").style.display = "";
    estrelasSelecionada = 0;
    avaliacaoEscolhida = false;
    document.getElementById("horrivel-wrap").style.display = "none";
    document.getElementById("btn-horrivel").classList.remove("selecionado");
    document.querySelectorAll(".star").forEach(function (s) {
        s.classList.remove("selected");
    });
    document.getElementById("feedback-texto").focus();
}

function fecharFeedback() {
    document.getElementById("feedback-modal").style.display = "none";
}

var estrelasSelecionada = 0;
var avaliacaoEscolhida = false;

function pintarEstrelas(n) {
    document.querySelectorAll(".star").forEach(function (s, i) {
        s.classList.toggle("selected", i < n);
    });
}

document.querySelectorAll(".star").forEach(function (star, i) {
    star.addEventListener("click", function () {
        estrelasSelecionada = i + 1;
        avaliacaoEscolhida = true;
        document.getElementById("horrivel-wrap").style.display = "none";
        document.getElementById("btn-horrivel").classList.remove("selecionado");
        document.getElementById("feedback-dica").textContent = "Conte o que achou do jogo, o que pode melhorar e o que seria interessante adicionar.";
        document.getElementById("avaliacao-label").textContent = "Avalie de 1 a 5 estrelas:";
        document.getElementById("feedback-rating").value = estrelasSelecionada;
        pintarEstrelas(estrelasSelecionada);
    });
    star.addEventListener("mouseenter", function () {
        pintarEstrelas(i + 1);
    });
});

if (document.getElementById("star-rating")) {
    document.getElementById("star-rating").addEventListener("mouseleave", function () {
        pintarEstrelas(estrelasSelecionada);
    });
}

if (document.getElementById("btn-horrivel")) {
    document.getElementById("btn-horrivel").addEventListener("click", function () {
        avaliacaoEscolhida = true;
        estrelasSelecionada = 0;
        document.getElementById("feedback-rating").value = "0";
        pintarEstrelas(0);
        this.classList.add("selecionado");
    });
}

async function enviarFeedback() {
    var texto = document.getElementById("feedback-texto").value;
    var estrelas = document.getElementById("feedback-rating").value;
    var dica = document.getElementById("feedback-dica");
    if (texto.trim() === "") {
        dica.textContent = "😢 Diz o que achou, nunca te pedi nada.";
        return;
    }
    if (!avaliacaoEscolhida) {
        document.getElementById("horrivel-wrap").style.display = "block";
        document.getElementById("avaliacao-label").textContent = "Avalie de 1 a 5 estrelas ou HORRÍVEL:";
        dica.textContent = "Poxa, nem uma estrelinha?😭";
        return;
    }
    var botao = document.querySelector("#feedback-modal .send-btn");
    botao.disabled = true;
    botao.textContent = "Enviando...";
    try {
        var resp = await fetch("https://formsubmit.co/ajax/klaynmolina@gmail.com", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                _subject: "feedback",
                _template: "table",
                "Avaliação": (estrelas == 0 ? "HORRÍVEL (0 estrelas)" : estrelas + " estrela(s)"),
                "Feedback": texto.trim()
            })
        });
        var data = await resp.json();
        if (!resp.ok || String(data.success) !== "true") throw new Error("Envio recusado");
        document.getElementById("feedback-dica").innerHTML = (estrelas == 0) ? "Feedback enviado com sucesso!<br>Obrigada, mas credo que horror. 😨" : "Feedback enviado com sucesso!<br>Obrigada 💜";
        document.getElementById("feedback-texto").style.display = "none";
        document.getElementById("feedback-botoes").style.display = "none";
        document.getElementById("avaliacao-label").style.display = "none";
        document.getElementById("star-rating").style.display = "none";
        document.getElementById("horrivel-wrap").style.display = "none";
        document.getElementById("feedback-sucesso").style.display = "block";
    } catch (e) {
        // Se o envio automático falhar, abre o email como alternativa
        var assunto = encodeURIComponent("feedback");
        var corpo = encodeURIComponent("Olá KlaynMolina,\n\nAvaliação: " + (estrelas == 0 ? "HORRÍVEL (0 estrelas)" : estrelas + " estrela(s)") + "\n\nFeedback:\n" + texto.trim() + "\n\nObrigado!");
        window.location.href = "mailto:klaynmolina@gmail.com?subject=" + assunto + "&body=" + corpo;
    } finally {
        botao.disabled = false;
        botao.textContent = "Enviar";
    }
}

// Fechar modais clicando fora
window.onclick = function (event) {
    var fm = document.getElementById("feedback-modal");
    var nm = document.getElementById("niveis-modal");
    if (fm && event.target == fm) { fecharFeedback(); }
    if (nm && event.target == nm) { fecharNiveis(); }
}

// Liga os controles sem handlers inline (necessário para CSP sem 'unsafe-inline')
function _ligarClique(id, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", fn);
}
_ligarClique("btn-abrir-feedback", abrirFeedback);
_ligarClique("fechar-feedback", fecharFeedback);
_ligarClique("cancelar-feedback", fecharFeedback);
_ligarClique("enviar-feedback", enviarFeedback);
_ligarClique("btn-outros-enigmax", function () { window.location.href = "outros-enigmax.html"; });
