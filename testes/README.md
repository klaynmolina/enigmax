# Testes automatizados do ENIGMAX

Testa o jogo com um navegador real (Edge ou Chrome já instalados) usando Playwright.

## O que é testado

| Grupo | Verificações |
|-------|--------------|
| `url` | Para cada uma das 101 páginas (100 níveis + conquista suprema): acesso direto sem marcador cai em `palhacada.html`; com o marcador correto a página abre; com marcador errado cai em palhaçada; query string (`?liberada=1&fim=1`) não burla o bloqueio |
| `passagem` | Iniciar Jogo → percorrer os 100 níveis digitando a resposta na caixa: resposta errada é rejeitada e resposta correta abre o próximo nível; ao final, a música de conquista é ativada |
| `continue` | Cada resposta da lista abre seu nível pela caixa "Continue de onde parou"; `conquista`/`conquistasuprema` caem em palhaçada; `resposta` → `resposta.html`; variações do nome da desenvolvedora → `obrigada.html`; resposta inválida permanece na página inicial |
| `especiais` | Páginas livres (`index`, `404`, `resposta`, `palhacada`, `obrigada`) abrem direto; easter egg `resposta` na caixa de um nível |

O cofre é validado antes dos testes: cada resposta deve descriptografar para exatamente uma página (100 tokens).

## Como rodar

```powershell
cd "G:\Meu Drive\IA\doubt-riddle\testes"

# tudo
node rodar-testes.mjs

# só um grupo
node rodar-testes.mjs passagem

# contra o site publicado
$env:BASE_URL = "https://klaynmolina.com.br/enigmax"; node rodar-testes.mjs
```

Sem `BASE_URL`, o próprio teste sobe um servidor Python (`http.server`, porta 8199) na pasta do jogo e o encerra ao final.

## Dependência (playwright-core)

O `node_modules` não instala corretamente na pasta sincronizada do Google Drive (G:).
Instale fora do Drive e aponte o caminho:

```powershell
mkdir C:\temp\enigmax-testes
copy package.json C:\temp\enigmax-testes\
cd C:\temp\enigmax-testes; npm install

cd "G:\Meu Drive\IA\doubt-riddle\testes"
$env:PW_CORE_DIR = "C:\temp\enigmax-testes"
node rodar-testes.mjs
```

O padrão já aponta para `C:\Users\Molina\AppData\Local\Temp\opencode\enigmax-testes` nesta máquina.
