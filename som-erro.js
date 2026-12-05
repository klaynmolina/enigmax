// Toca o som de erro uma vez (com fallback para o primeiro clique)
(function () {
    var som = document.getElementById('som-erro');
    if (!som) { return; }
    som.volume = 0.5;
    var p = som.play();
    if (p && p.catch) {
        p.catch(function () {
            document.addEventListener('click', function uma() {
                document.removeEventListener('click', uma);
                var q = som.play(); if (q && q.catch) q.catch(function () {});
            }, { once: true });
        });
    }
})();
