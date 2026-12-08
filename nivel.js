// Lógica compartilhada dos níveis do ENIGMAX
// Uso: <script src="nivel.js" data-token="TOKEN_CRIPTOGRAFADO"></script>
var _scriptNivel = document.currentScript;
var tokenResposta = _scriptNivel ? _scriptNivel.getAttribute("data-token") : null;

// Fallback em JS puro (SHA-256 + AES-256-GCM) para contextos sem WebCrypto,
// que acontece em HTTP fora do localhost (ex.: IP da rede local 192.168.x.x
// acessado pelo celular), pois esses contextos não são "secure context" e
// crypto.subtle fica indisponível. Em HTTPS/localhost a WebCrypto é usada.
// No fallback a etiqueta GCM não é conferida: senha errada gera texto que não
// termina em ".html" (ou UTF-8 inválido) e é rejeitado por quem chama.
function _enigmaxSha256(bytes) {
    function primeirosPrimos(n) {
        var p = [], c = 2;
        while (p.length < n) {
            var ehPrimo = true;
            for (var i = 2; i * i <= c; i++) { if (c % i === 0) { ehPrimo = false; break; } }
            if (ehPrimo) p.push(c);
            c++;
        }
        return p;
    }
    var primos = primeirosPrimos(64);
    var K = primos.map(function (p) { return Math.floor((Math.cbrt(p) % 1) * 4294967296) >>> 0; });
    var H = primos.slice(0, 8).map(function (p) { return Math.floor((Math.sqrt(p) % 1) * 4294967296) >>> 0; });
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var total = Math.ceil((bytes.length + 9) / 64) * 64;
    var msg = new Uint8Array(total);
    msg.set(bytes);
    msg[bytes.length] = 0x80;
    var dv = new DataView(msg.buffer);
    dv.setUint32(total - 4, (bytes.length * 8) >>> 0);
    dv.setUint32(total - 8, Math.floor(bytes.length / 536870912));
    var w = new Array(64);
    for (var off = 0; off < total; off += 64) {
        for (var t = 0; t < 16; t++) w[t] = dv.getUint32(off + t * 4);
        for (t = 16; t < 64; t++) {
            var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
            var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
            w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }
        var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
        for (t = 0; t < 64; t++) {
            var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            var ch = (e & f) ^ (~e & g);
            var temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
            var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            var maj = (a & b) ^ (a & c) ^ (b & c);
            var temp2 = (S0 + maj) | 0;
            h = g; g = f; f = e; e = (d + temp1) | 0;
            d = c; c = b; b = a; a = (temp1 + temp2) | 0;
        }
        H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
        H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = new Uint8Array(32);
    var odv = new DataView(out.buffer);
    for (var i = 0; i < 8; i++) odv.setUint32(i * 4, H[i] >>> 0);
    return out;
}

function _enigmaxAesGcmDecrypt(keyBytes, ivBytes, dataBytes, tagBytes) {
    function gfMul(a, b) {
        var r = 0;
        while (b) {
            if (b & 1) r ^= a;
            var hi = a & 0x80;
            a = (a << 1) & 0xff;
            if (hi) a ^= 0x1b;
            b >>= 1;
        }
        return r;
    }
    // S-box do AES gerada: inverso multiplicativo em GF(2^8) + transformação afim
    var SBOX = new Array(256);
    for (var i = 0; i < 256; i++) {
        var inv = 0;
        if (i !== 0) { for (var j = 1; j < 256; j++) { if (gfMul(i, j) === 1) { inv = j; break; } } }
        var s = inv;
        s ^= ((inv << 1) | (inv >> 7)) & 0xff;
        s ^= ((inv << 2) | (inv >> 6)) & 0xff;
        s ^= ((inv << 3) | (inv >> 5)) & 0xff;
        s ^= ((inv << 4) | (inv >> 4)) & 0xff;
        SBOX[i] = (s ^ 0x63) & 0xff;
    }
    // Expansão de chave AES-256 (Nk=8, Nr=14)
    var Nk = 8, Nr = 14;
    var w = [];
    for (i = 0; i < Nk * 4; i++) w.push(keyBytes[i]);
    var rcon = 1;
    for (var word = Nk; word < 4 * (Nr + 1); word++) {
        var t = [w[(word - 1) * 4], w[(word - 1) * 4 + 1], w[(word - 1) * 4 + 2], w[(word - 1) * 4 + 3]];
        if (word % Nk === 0) {
            t = [SBOX[t[1]] ^ rcon, SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]];
            rcon = gfMul(rcon, 2);
        } else if (word % Nk === 4) {
            t = [SBOX[t[0]], SBOX[t[1]], SBOX[t[2]], SBOX[t[3]]];
        }
        for (i = 0; i < 4; i++) w[word * 4 + i] = w[(word - Nk) * 4 + i] ^ t[i];
    }
    function encryptBlock(input) {
        var st = [];
        for (var k = 0; k < 16; k++) st[k] = input[k];
        function addRound(round) { for (var k = 0; k < 16; k++) st[k] ^= w[round * 16 + k]; }
        function subBytes() { for (var k = 0; k < 16; k++) st[k] = SBOX[st[k]]; }
        function shiftRows() {
            var tmp;
            tmp = st[1]; st[1] = st[5]; st[5] = st[9]; st[9] = st[13]; st[13] = tmp;
            tmp = st[2]; st[2] = st[10]; st[10] = tmp;
            tmp = st[6]; st[6] = st[14]; st[14] = tmp;
            tmp = st[15]; st[15] = st[11]; st[11] = st[7]; st[7] = st[3]; st[3] = tmp;
        }
        function xtime(x) { return ((x << 1) ^ ((x & 0x80) ? 0x1b : 0)) & 0xff; }
        function mixColumns() {
            for (var c = 0; c < 4; c++) {
                var a0 = st[c * 4], a1 = st[c * 4 + 1], a2 = st[c * 4 + 2], a3 = st[c * 4 + 3];
                var x0 = xtime(a0), x1 = xtime(a1), x2 = xtime(a2), x3 = xtime(a3);
                st[c * 4] = x0 ^ (x1 ^ a1) ^ a2 ^ a3;
                st[c * 4 + 1] = a0 ^ x1 ^ (x2 ^ a2) ^ a3;
                st[c * 4 + 2] = a0 ^ a1 ^ x2 ^ (x3 ^ a3);
                st[c * 4 + 3] = (x0 ^ a0) ^ a1 ^ a2 ^ x3;
            }
        }
        addRound(0);
        for (var round = 1; round < Nr; round++) { subBytes(); shiftRows(); mixColumns(); addRound(round); }
        subBytes(); shiftRows(); addRound(Nr);
        return st;
    }
    // GCM em modo contador: J0 = IV(12 bytes) || 0x00000001; 1º bloco usa J0+1
    var out = new Uint8Array(dataBytes.length);
    var counter = new Array(16);
    for (i = 0; i < 12; i++) counter[i] = ivBytes[i];
    counter[12] = 0; counter[13] = 0; counter[14] = 0; counter[15] = 2;
    for (var offset = 0; offset < dataBytes.length; offset += 16) {
        var ks = encryptBlock(counter);
        var n = Math.min(16, dataBytes.length - offset);
        for (i = 0; i < n; i++) out[offset + i] = dataBytes[offset + i] ^ ks[i];
        var c32 = ((counter[12] << 24) | (counter[13] << 16) | (counter[14] << 8) | counter[15]) >>> 0;
        c32 = (c32 + 1) >>> 0;
        counter[12] = (c32 >>> 24) & 0xff; counter[13] = (c32 >>> 16) & 0xff;
        counter[14] = (c32 >>> 8) & 0xff; counter[15] = c32 & 0xff;
    }
    // Verificação da etiqueta GCM (GHASH): autentica os dados, como a WebCrypto faz
    if (!tagBytes || tagBytes.length !== 16) return null;
    var H = _palavras(encryptBlock([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]), 0);
    function _mul128(x, y) {
        var z = [0, 0, 0, 0];
        var v = [y[0] >>> 0, y[1] >>> 0, y[2] >>> 0, y[3] >>> 0];
        for (var bit = 0; bit < 128; bit++) {
            if ((x[bit >> 5] >>> (31 - (bit & 31))) & 1) {
                z[0] ^= v[0]; z[1] ^= v[1]; z[2] ^= v[2]; z[3] ^= v[3];
            }
            var lsb = v[3] & 1;
            v[3] = ((v[3] >>> 1) | ((v[2] & 1) << 31)) >>> 0;
            v[2] = ((v[2] >>> 1) | ((v[1] & 1) << 31)) >>> 0;
            v[1] = ((v[1] >>> 1) | ((v[0] & 1) << 31)) >>> 0;
            v[0] = (v[0] >>> 1) >>> 0;
            if (lsb) v[0] = (v[0] ^ 0xe1000000) >>> 0;
        }
        return z;
    }
    function _palavras(bytes, off) {
        return [((bytes[off] << 24) | (bytes[off+1] << 16) | (bytes[off+2] << 8) | bytes[off+3]) >>> 0,
                ((bytes[off+4] << 24) | (bytes[off+5] << 16) | (bytes[off+6] << 8) | bytes[off+7]) >>> 0,
                ((bytes[off+8] << 24) | (bytes[off+9] << 16) | (bytes[off+10] << 8) | bytes[off+11]) >>> 0,
                ((bytes[off+12] << 24) | (bytes[off+13] << 16) | (bytes[off+14] << 8) | bytes[off+15]) >>> 0];
    }
    var X = [0, 0, 0, 0];
    var totalBlocos = Math.ceil(dataBytes.length / 16) * 16;
    for (var off = 0; off < totalBlocos; off += 16) {
        var bloco = new Uint8Array(16);
        for (var k = 0; k < 16 && off + k < dataBytes.length; k++) bloco[k] = dataBytes[off + k];
        var wb = _palavras(bloco, 0);
        X = _mul128([X[0] ^ wb[0], X[1] ^ wb[1], X[2] ^ wb[2], X[3] ^ wb[3]], H);
    }
    var lenBits = dataBytes.length * 8;
    var lenBloco = [0, 0, Math.floor(lenBits / 4294967296) >>> 0, lenBits >>> 0];
    X = _mul128([X[0] ^ lenBloco[0], X[1] ^ lenBloco[1], X[2] ^ lenBloco[2], X[3] ^ lenBloco[3]], H);
    var j0 = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1];
    for (var q = 0; q < 12; q++) j0[q] = ivBytes[q];
    var mascara = _palavras(encryptBlock(j0), 0);
    var tagFinal = [X[0] ^ mascara[0], X[1] ^ mascara[1], X[2] ^ mascara[2], X[3] ^ mascara[3]];
    var tagOk = true;
    for (var t = 0; t < 16; t++) {
        var esperado = (tagFinal[t >> 2] >>> (24 - (t & 3) * 8)) & 0xff;
        if (esperado !== tagBytes[t]) tagOk = false;
    }
    return tagOk ? out : null;
}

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

        if (window.crypto && crypto.subtle) {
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
        }

        // Fallback (HTTP na rede local, sem WebCrypto): SHA-256 + AES-256-GCM em JS puro
        const chaveFallback = _enigmaxSha256(encoder.encode(password));
        const textoFallback = _enigmaxAesGcmDecrypt(chaveFallback, iv, data, tag);
        if (!textoFallback) { return null; }
        return new TextDecoder("utf-8", { fatal: true }).decode(textoFallback);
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

    // Resposta com acento (ex.: "Café") que, normalizada, seria a certa:
    // abre a pegadinha das regras em vez de aceitar a grafia errada.
    if (/[\u00c0-\u017f]/.test(valor)) {
        const valorSemAcento = valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const alvoAcento = await decryptPayload(valorSemAcento, tokenResposta);
        if (alvoAcento && alvoAcento.endsWith(".html")) {
            window.abrirModalRegras("Tu leu as regras né?", null, true, "Tá 🤦🏻‍♀️");
            return;
        }
    }

    const alvo = await decryptPayload(valor, tokenResposta);
    if (alvo && alvo.endsWith(".html")) {
        feedback.textContent = "";
        var destino = alvo;
        if (destino === "conquistasuprema.html") {
            try { localStorage.setItem("chegouFinal", "1"); } catch (e) {}
            destino += "?fim=1";
        }
        try { sessionStorage.setItem('nivel_atual', destino.split('?')[0]); } catch (e) {}
        window.location.href = destino;
    } else {
        // Contador de erros: após 10 tentativas erradas (sem acento/resposta certa) → modal de pegadinha
        var novosErros = 0;
        var chaveErr = "erros_nivel_" + (location.pathname.split("/").pop() || "index.html");
        var abriuErr = false;
        try {
            var errosAtuais = parseInt(sessionStorage.getItem(chaveErr) || "0", 10);
            novosErros = errosAtuais + 1;
            sessionStorage.setItem(chaveErr, String(novosErros));
            abriuErr = sessionStorage.getItem(chaveErr + "_misericordia") === "1";
            if (novosErros > 10 && !abriuErr) { sessionStorage.setItem(chaveErr + "_misericordia", "1"); }
        } catch (e) { novosErros = 1; }

        if (novosErros > 10 && !abriuErr) {
            window.abrirModalRegras("Misericórdia!", "Ta testando o dicionário inteiro?", true, "agora vai! 💜");
            return;
        }

        // Erro de grafia / resposta errada: modal pegadinha com dica de letra
        window.abrirModalRegras("É... Quase lá...", "Tem alguma letra fora do lugar?", true, "🤔🧐");
        return;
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
