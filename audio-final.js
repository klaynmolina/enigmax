// Página final: música comum se chegou corretamente; som de erro se acessou direto
(function () {
    var chegouCerto = false;
    // Mesmo criterio de bloqueio.js: acesso de teste pela LAN (celular) nao conta como "paraquedas"
    var hostFinal = location.hostname || '';
    var acessoTesteLan = hostFinal !== 'localhost' && hostFinal !== '127.0.0.1' && hostFinal !== '::1' &&
                         (hostFinal.endsWith('.local') || /^(192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(hostFinal));
    try {
        chegouCerto = (document.referrer && document.referrer.indexOf('gratidao.html') !== -1) ||
                      location.search.indexOf('fim=1') !== -1 ||
                      localStorage.getItem('chegouFinal') === '1' ||
                      acessoTesteLan;
        localStorage.removeItem('chegouFinal');
    } catch (e) {}

    function tentarTocar(el) {
        var p = el.play();
        if (p && p.catch) {
            p.catch(function () {
                document.addEventListener('click', function uma() {
                    document.removeEventListener('click', uma);
                    var q = el.play(); if (q && q.catch) q.catch(function () {});
                }, { once: true });
            });
        }
    }

    if (chegouCerto) {
        var audio = document.getElementById('bg-audio');
        var btn = document.getElementById('audio-toggle');
        var ativo = true;
        try { ativo = localStorage.getItem('audioAtivo') !== '0'; } catch (e) {}
        audio.volume = 0.10;
        if (btn) { btn.style.display = 'block'; }
        function atualizar() { if (btn) { btn.textContent = (!audio.paused) ? '🔊' : '🔇'; } }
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
        if (ativo) { tentarTocar(audio); }
        atualizar();
    } else {
        var som = document.getElementById('som-erro');
        if (som) {
            som.volume = 0.5;
            tentarTocar(som);
        }
    }
})();
