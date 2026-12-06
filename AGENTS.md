# Coordenação entre os chats ENIGMAX (leia antes de editar qualquer arquivo)

## Pasta-mãe e sincronização
- A fonte única do jogo é a pasta `riddle-enigmax\`. A pasta irmã `Github\` (antiga `enigmax\`, renomeada para não confundir com os chats ENIGMAX) é espelhada dela automaticamente (tarefa agendada "ENIGMAX sincronizar", a cada 1 minuto; por arquivo, vence o mais recente).
- Edite preferencialmente em `riddle-enigmax\`. Se editar em `Github\`, a alteração sobe para a pasta-mãe na próxima sincronização.
- NÃO edite `enigmax-antiga-backup-2026-12-05\` nem `backup-riddle\`: são snapshots congelados de restauração.
- O servidor local de teste (porta 8132) serve `riddle-enigmax\` — no PC `http://localhost:8132`; no celular, o IP do PC na rede local (ver `iniciar-local.bat`).

## Anti-sobrescrita (regra principal)
1. RELEIA o arquivo imediatamente antes de editar — outro chat pode tê-lo alterado desde a sua última leitura.
2. Edite somente o trecho necessário (edição pontual). NUNCA regrave o arquivo inteiro a partir de uma versão antiga que esteja no seu contexto/memória.
3. Antes de criar ou regenerar um arquivo, confira se ele já existe e o que contém atualmente.
4. Se o arquivo mudou desde a sua leitura, incorpore a mudança nova em vez de voltar por cima dela.

## Dono por área (não invada a área de outro chat)
- **ENIGMAX (index):** `index.html` e a tela inicial (começar/continuar/feedback).
- **ENIGMAX (niveis):** páginas de nível/enigma (`nivel*.html` e afins), `nivel.js`, tokens e respostas.
- **ENIGMAX (estrutura):** `style.css`, estrutura base, `bloqueio.js`, `regras.js`, áudio.
- **ENIGMAX (img):** imagens e ícones (png/svg/jpg), capa e favicon.
- **ENIGMAX (testes):** pasta `testes\`.
- **ENIGMAX (seg):** segurança (CSP, bloqueios, criptografia em `riddle.js`/`nivel.js`) — afeta o jogo inteiro: mexa com cuidado e destaque no relatório final.
- **ENIGMAX (principal):** coordenação geral; só edita direto arquivos sem dono, senão orienta o chat dono da área.

Fora da sua área, faça apenas a edição mínima indispensável e relate o que mudou e por quê.

## Depois de editar
- Informe no relatório final: quais arquivos alterou e o que mudou em cada um.
- Em mudanças de gameplay/estrutura, rode os testes em `testes\` quando aplicável.
