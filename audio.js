// Player de áudio ambiente com ativar/desativar
// Uso: <script src="audio.js"></script>  (ou data-forcar="1" para sempre iniciar ativo)
(function () {
    var script = document.currentScript;
    var forcar = script && script.getAttribute ? script.getAttribute('data-forcar') === '1' : false;
    var audio = document.getElementById('bg-audio');
    if (!audio) { return; }
    var btn = document.getElementById('audio-toggle');
    var ativo = forcar ? true : (localStorage.getItem('audioAtivo') !== '0');

    if (forcar) {
        try { localStorage.setItem('audioAtivo', '1'); } catch (e) {}
    }

    audio.volume = 0.10;

    function atualizar() {
        if (btn) { btn.textContent = (!audio.paused) ? '🔊' : '🔇'; }
    }

    function tentarTocar() {
        if (!ativo) { atualizar(); return; }
        var p = audio.play();
        if (p && p.then) {
            p.then(atualizar).catch(function () {
                // Autoplay bloqueado: inicia no primeiro clique/toque
                document.addEventListener('click', function uma() {
                    document.removeEventListener('click', uma);
                    if (ativo) { var q = audio.play(); if (q && q.catch) q.catch(function () {}); }
                    atualizar();
                }, { once: true });
                atualizar();
            });
        }
    }

    if (btn) {
        btn.addEventListener('click', function () {
            ativo = !ativo;
            try { localStorage.setItem('audioAtivo', ativo ? '1' : '0'); } catch (e) {}
            if (ativo) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
            else { audio.pause(); }
            atualizar();
        });
    }

    audio.addEventListener('play', atualizar);
    audio.addEventListener('pause', atualizar);
    tentarTocar();
})();
