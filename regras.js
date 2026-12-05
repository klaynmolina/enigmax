// Botão de regras (mobile) + modal com as regras
(function () {
    var btn = document.getElementById('btn-regras');

    // Nas páginas que não têm o botão no HTML (níveis), cria um flutuante
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'btn-regras';
        btn.className = 'regras-toggle';
        btn.textContent = 'REGRAS';
        document.body.appendChild(btn);
    }

    if (document.getElementById('regras-modal')) { return; }

    var modal = document.createElement('div');
    modal.id = 'regras-modal';
    modal.innerHTML =
        '<div class="modal-content">' +
            '<span class="close-btn" id="fechar-regras">&times;</span>' +
            '<h2>📜 Regras do Jogo</h2>' +
            '<p>Descubra a palavra-chave em cada nível (sem espaços e sem acentos).</p>' +
            '<p>Avance alterando o endereço do navegador ou inserindo a resposta na caixa de resposta.</p>' +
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
