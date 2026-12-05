// Lógica compartilhada dos níveis do ENIGMAX
// Uso: <script src="nivel.js" data-token="TOKEN_CRIPTOGRAFADO"></script>
var _scriptNivel = document.currentScript;
var tokenResposta = _scriptNivel ? _scriptNivel.getAttribute("data-token") : null;

async function decryptPayload(password, hexPayload) {
    try {
        const ivHex = hexPayload.slice(0, 24);
        const tagHex = hexPayload.slice(24, 56);
        const dataHex = hexPayload.slice(56);

        const iv = new Uint8Array(ivHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
        const tag = new Uint8Array(tagHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
        const data = new Uint8Array(dataHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

        const combined = new Uint8Array(data.length + tag.length);
        combined.set(data);
        combined.set(tag, data.length);

        const encoder = new TextEncoder();
        const keyMaterial = await crypto.subtle.digest("SHA-256", encoder.encode(password));
        const key = await crypto.subtle.importKey(
            "raw",
            keyMaterial,
            { name: "AES-GCM" },
            false,
            ["decrypt"]
        );

        const decrypted = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: iv, tagLength: 128 },
            key,
            combined
        );

        return new TextDecoder().decode(decrypted);
    } catch (e) {
        return null;
    }
}

document.getElementById("btnProximo").addEventListener("click", async function () {
    const input = document.getElementById("respostaInput");
    const valor = input.value.trim().toLowerCase().replace(".html", "");
    const feedback = document.getElementById("feedbackNivel");

    // Easter egg: tentar "resposta" em qualquer nível cai na pegadinha
    if (valor === "resposta") {
        window.location.href = "resposta.html";
        return;
    }

    const alvo = await decryptPayload(valor, tokenResposta);
    if (alvo && alvo.endsWith(".html")) {
        feedback.textContent = "";
        var destino = alvo;
        if (destino === "conquistasuprema.html") {
            try { localStorage.setItem("chegouFinal", "1"); } catch (e) {}
            destino += "?fim=1";
        }
        window.location.href = destino;
    } else {
        feedback.innerHTML = "Você está tentando adivinhar ou escreveu errado?<br>Tente novamente.";
        input.focus();
    }
});

document.getElementById("respostaInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") document.getElementById("btnProximo").click();
});

// Dicas: desborra ao clicar em [Ver dica]
document.querySelectorAll('.hint-trigger').forEach(function (t) {
    t.addEventListener('click', function (e) {
        e.preventDefault();
        var span = this.parentElement.querySelector('.hint-blur');
        if (span) { span.style.filter = 'none'; }
        this.style.display = 'none';
    });
});
