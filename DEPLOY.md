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
- `bloqueio.js` redireciona para HTTPS via JavaScript se a página abrir por `http://` em domínio público (exceto localhost e endereços de rede local/LAN, para permitir teste em HTTP pelo celular).
- O CSP **não** inclui `upgrade-insecure-requests` (removido: a meta fazia os recursos do teste local em HTTP tentarem HTTPS e quebrava CSS/JS/imagens; em produção quem garante HTTPS é o Enforce HTTPS do GitHub Pages + `bloqueio.js`).

## 3. Ativar o envio de feedback (FormSubmit)
A ativação do FormSubmit é vinculada ao endereço do site:

1. Acesse o site publicado e envie um feedback (vai abrir o e-mail como fallback).
2. Procure o e-mail do FormSubmit em `klaynmolina@gmail.com` (verifique o spam).
3. Clique no link **"Activate Form"** uma única vez.
4. Pronto: os próximos feedbacks são enviados automaticamente.

## 4. Página 404
O `404.html` é usado automaticamente pelo GitHub Pages para endereços inexistentes.

## 5. Teste local no celular (mesma rede Wi-Fi)
1. Dê dois cliques em `iniciar-local.bat` nesta pasta (sobe `python -m http.server 8132` na rede local).
2. O script mostra o endereço, ex.: `http://192.168.0.101:8132` (o número muda se o roteador trocar o IP do PC).
3. No celular, conectado ao **mesmo Wi-Fi**, abra esse endereço no navegador.
   - **Não** use `http://localhost:8132` no celular: lá, `localhost` é o próprio celular.
   - Em HTTP pela rede local o jogo usa um fallback em JS puro (SHA-256 + AES-256-GCM em `riddle.js`/`nivel.js`), porque `crypto.subtle` só existe em contexto seguro (HTTPS/localhost). Em produção (HTTPS) a WebCrypto é usada normalmente.
