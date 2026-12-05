// Página 404: volta ao último nível visitado, se houver
try {
    var ultimo = localStorage.getItem("ultimoNivel");
    if (ultimo && /^[a-z0-9_]+\.html$/i.test(ultimo) && ultimo !== "404.html") {
        var b = document.getElementById("btn-voltar");
        if (b) {
            b.href = ultimo;
            b.textContent = "Voltar ao último nível";
        }
    }
} catch (e) {}
