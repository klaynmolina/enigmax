// Botão de regras (mobile) + modal com as regras (e modais de pegadinha)
(function () {
    var btn = document.getElementById('btn-regras');
    var modal = null;

    function criarModal() {
        var m = document.createElement('div');
        m.id = 'regras-modal';
        m.innerHTML =
            '<div class="modal-content">' +
                '<span class="close-btn" id="fechar-regras">&times;</span>' +
                '<h2 id="regras-titulo">📜 Regras do Jogo</h2>' +
                '<p id="regras-p1">Descubra a palavra-chave em cada nível (sem espaços e sem acentos).</p>' +
                '<p id="regras-p2">Avance inserindo a resposta na caixa de resposta de cada nível (sem espaços e sem acentos). Não é possível acessar níveis diretamente pelo endereço do navegador.</p>' +
                '<p id="regras-p3">Use sua observação, lógica, atenção aos detalhes e, se quiser, pesquisas externas.</p>' +
                '<div id="regras-msg" style="display:none; text-align:center; margin-top:15px;"></div>' +
                '<div id="regras-botoes" style="display:none; text-align:center; margin-top:20px;">' +
                    '<button type="button" id="btn-regras-voltar" class="send-btn">Voltar ao nível</button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(m);
        return m;
    }

    function _eFechar() {
        if (modal) { modal.style.display = 'none'; }
    }

    function _eRetornarAoNivel() {
        _eFechar();
        try {
            var alvo = sessionStorage.getItem('nivel_atual') || 'nivel1.html';
            if (!alvo || !alvo.endsWith('.html')) { alvo = 'nivel1.html'; }
            window.location.href = alvo;
        } catch (e) { window.location.href = 'nivel1.html'; }
    }

    window.abrirModalRegras = function (titulo, mensagem, comBotaoVoltar, botaoTexto, aoClicarVoltar) {
        if (!modal) { modal = criarModal(); }
        var t = document.getElementById('regras-titulo');
        if (t) { t.textContent = titulo || '📜 Regras do Jogo'; }
        var msg = document.getElementById('regras-msg');
        if (msg) {
            if (mensagem) {
                msg.style.display = 'block';
                msg.innerHTML = '<p style="color:#fff; font-size:1.2rem; margin:0;">' + mensagem + '</p>';
            } else {
                msg.style.display = 'none';
            }
        }
        var botoes = document.getElementById('regras-botoes');
        if (botoes) { botoes.style.display = comBotaoVoltar ? 'block' : 'none'; }
        var ps = [document.getElementById('regras-p1'), document.getElementById('regras-p2'), document.getElementById('regras-p3')];
        for (var i = 0; i < ps.length; i++) { if (ps[i]) { ps[i].style.display = mensagem ? 'none' : 'block'; } }
        var btnVoltar = document.getElementById('btn-regras-voltar');
        if (btnVoltar) {
            btnVoltar.textContent = botaoTexto || 'Voltar ao nível';
            btnVoltar.onclick = aoClicarVoltar || _eRetornarAoNivel;
        }
        if (modal) { modal.style.display = 'flex'; }
    };

    // Regras apenas na página inicial: nas demais telas não cria o botão flutuante
    if (!btn) { return; }

    if (document.getElementById('regras-modal')) { return; }

    modal = criarModal();

    btn.addEventListener('click', function () {
        window.abrirModalRegras('📜 Regras do Jogo', null, false);
    });
    document.getElementById('fechar-regras').addEventListener('click', function () {
        _eFechar();
    });
    modal.addEventListener('click', function (e) {
        if (e.target === modal) { _eFechar(); }
    });
    document.getElementById('btn-regras-voltar').addEventListener('click', function () {
        _eRetornarAoNivel();
    });
})();
