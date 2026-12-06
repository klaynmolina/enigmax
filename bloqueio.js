// Bloqueio de menu de contexto e atalhos de inspeção (dissuasão; não é segurança real)
var paginaAtual = location.pathname.split('/').pop() || 'index.html';
var paginaPodeInspetor = paginaAtual === 'conquistasuprema.html';

document.addEventListener('contextmenu', function (e) {
    if (paginaPodeInspetor) return;
    e.preventDefault();
});

document.addEventListener('keydown', function (e) {
    if (paginaPodeInspetor) return;
    var k = (e.key || '').toLowerCase();
    if (k === 'f12' ||
        (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) ||
        (e.ctrlKey && k === 'u')) {
        e.preventDefault();
        return false;
    }
});

// Força HTTPS fora do ambiente local. Localhost e endereços da rede local
// (LAN, ex.: 192.168.x.x no teste pelo celular) ficam em HTTP — o servidor
// local de teste (python -m http.server) não tem TLS e o redirecionamento
// quebraria o acesso. O domínio público continua sendo forçado para HTTPS.
function _eRedeLocal(host) {
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return true;
    if (host.endsWith('.local')) return true;
    var m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (!m) return false;
    var a = +m[1], b = +m[2];
    return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}
if (location.protocol === 'http:' && !_eRedeLocal(location.hostname)) {
    location.replace('https://' + location.host + location.pathname + location.search + location.hash);
}


// Teste no celular: permite abrir SOMENTE a pagina final via IP da rede local (192.168.x.x etc.).
// Nao enfraquece a trava no dominio publico: localhost/127.0.0.1 (harness de testes)
// e hosts nao-locais continuam exigindo o marcador de sessao.
function _eAcessoTesteLan(host) {
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') { return false; }
    return _eRedeLocal(host);
}

// Bloqueio de acesso direto via URL a níveis do jogo (corrente sequencial)
(function() {
    var paginasLivres = ['index.html', '404.html', 'resposta.html', 'palhacada.html', 'obrigada.html', 'em-construcao.html', 'outros-enigmax.html'];
    var paginaAtual = location.pathname.split('/').pop() || 'index.html';

    if (!paginasLivres.includes(paginaAtual) && paginaAtual.endsWith('.html')) {
        var liberado = false;
        try {
            var historico = JSON.parse(sessionStorage.getItem('nivel_historico') || '[]');
            var navEntries = performance.getEntriesByType('navigation');
            var navType = navEntries.length > 0 ? navEntries[0].type : '';
            var voltouAvancouOuRecarregou = navType === 'back_forward' || navType === 'reload';
            liberado = voltouAvancouOuRecarregou ||
                       historico.indexOf(paginaAtual) !== -1 ||
                       sessionStorage.getItem('nivel_atual') === paginaAtual ||
                       (paginaAtual === 'conquistasuprema.html' && _eAcessoTesteLan(location.hostname));
            if (liberado) {
                if (historico.indexOf(paginaAtual) === -1) historico.push(paginaAtual);
                sessionStorage.setItem('nivel_historico', JSON.stringify(historico));
                sessionStorage.setItem('nivel_atual', paginaAtual);
            }
        } catch (e) {}
        if (!liberado) {
            document.documentElement.style.display = 'none';
            location.replace('palhacada.html');
        }
    }
})();
