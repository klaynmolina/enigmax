// Botão de regras (mobile) + modal com as regras
(function () {
    var btn = document.getElementById('btn-regras');

    // Regras apenas na página inicial: nas demais telas não cria o botão flutuante
    if (!btn) { return; }

    if (document.getElementById('regras-modal')) { return; }

    var modal = document.createElement('div');
    modal.id = 'regras-modal';
    modal.innerHTML =
        '<div class="modal-content">' +
            '<span class="close-btn" id="fechar-regras">&times;</span>' +
            '<h2>📜 Regras do Jogo</h2>' +
            '<p>Descubra a palavra-chave em cada nível (sem espaços e sem acentos).</p>' +
            '<p>Avance inserindo a resposta na caixa de resposta de cada nível (sem espaços e sem acentos). Não é possível acessar níveis diretamente pelo endereço do navegador.</p>' +
            '<p>Use sua observação, lógica, atenção aos detalhes e, se quiser, pesquisas externas.</p>' +
        '</div>';

    document.body.appendChild(modal);

    btn.addEventListener('click', function () {
        modal.style.display = 'flex';
    });
    document.getElementById('fechar-regras').addEventListener('click', function () {
        modal.style.display = 'none';
    });
    modal.addEventListener('click', function (e) {
        if (e.target === modal) { modal.style.display = 'none'; }
    });
})();
