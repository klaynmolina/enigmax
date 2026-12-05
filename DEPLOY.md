# Deploy do ENIGMAX (GitHub Pages)

## 1. Publicar o site
1. Crie um repositório no GitHub (ex.: `enigma-x`) e envie o conteúdo desta pasta.
2. No repositório: **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
4. Salve. O site ficará em `https://SEUUSUARIO.github.io/enigma-x/`.

> Todos os caminhos do jogo são relativos, então funciona em subpasta sem alterações.

## 2. Forçar HTTPS (obrigatório)
No GitHub Pages o redirecionamento HTTP→HTTPS é feito pelo servidor:

1. **Settings → Pages → Enforce HTTPS** → marque a opção.
2. Aguarde alguns minutos (o certificado do domínio pode levar até 24h para emitir).

Garantias extras já incluídas no projeto:
- `bloqueio.js` redireciona para HTTPS via JavaScript se a página abrir por `http://` (exceto localhost).
- O CSP de todas as páginas inclui `upgrade-insecure-requests`.

## 3. Ativar o envio de feedback (FormSubmit)
A ativação do FormSubmit é vinculada ao endereço do site:

1. Acesse o site publicado e envie um feedback (vai abrir o e-mail como fallback).
2. Procure o e-mail do FormSubmit em `klaynmolina@gmail.com` (verifique o spam).
3. Clique no link **"Activate Form"** uma única vez.
4. Pronto: os próximos feedbacks são enviados automaticamente.

## 4. Página 404
O `404.html` é usado automaticamente pelo GitHub Pages para endereços inexistentes.
