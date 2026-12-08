// Testes automatizados do ENIGMAX
// Uso: node rodar-testes.mjs [url] [passagem] [continue] [especiais]
// Sem argumentos roda tudo. Servidor local (Python) é iniciado automaticamente na porta 8199.
// Para testar um site já publicado: BASE_URL=https://... node rodar-testes.mjs
//
// Obs.: no drive G: (Google Drive) o node_modules não instala corretamente.
// Instale em outra pasta e aponte PW_CORE_DIR para ela:
//   set PW_CORE_DIR=C:\...\enigmax-testes
// (o padrão já aponta para C:\Users\Molina\AppData\Local\Temp\opencode\enigmax-testes)

import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const RAIZ_JOGO = 'G:/Meu Drive/IA/riddle-enigmax';
const ARQUIVO_NIVEIS = 'G:/Meu Drive/IA/niveis.txt';
const PYTHON = 'C:/Users/Molina/AppData/Local/Programs/Python/Python312/python.exe';
const PORTA = 8199;
const BASE = process.env.BASE_URL || `http://localhost:${PORTA}`;
const DIR_PW_CORE = process.env.PW_CORE_DIR || 'C:/Users/Molina/AppData/Local/Temp/opencode/enigmax-testes';

// ---------------------------------------------------------------------------
// Contadores
// ---------------------------------------------------------------------------
let passou = 0;
const falhas = [];

function checar(condicao, nome, detalhe) {
    if (condicao) {
        passou++;
    } else {
        const linha = nome + (detalhe ? ` :: ${detalhe}` : '');
        falhas.push(linha);
        console.log('  ❌ ' + linha);
    }
}

// ---------------------------------------------------------------------------
// Carregamento do playwright-core (pode estar fora do Drive)
// ---------------------------------------------------------------------------
function carregarPlaywright() {
    const tentativas = [createRequire(import.meta.url)];
    try { tentativas.push(createRequire(path.join(DIR_PW_CORE, 'x.js'))); } catch (e) {}
    for (const req of tentativas) {
        try { return req('playwright-core'); } catch (e) {}
    }
    throw new Error('playwright-core não encontrado. Rode "npm install" na pasta testes ou defina PW_CORE_DIR.');
}

// ---------------------------------------------------------------------------
// Cofre, ordem dos níveis e mapa de respostas
// ---------------------------------------------------------------------------
async function descriptografar(senha, hexPayload) {
    try {
        const paraArray = h => new Uint8Array(h.match(/.{1,2}/g).map(b => parseInt(b, 16)));
        const iv = paraArray(hexPayload.slice(0, 24));
        const tag = paraArray(hexPayload.slice(24, 56));
        const dados = paraArray(hexPayload.slice(56));
        const combinado = new Uint8Array(dados.length + tag.length);
        combinado.set(dados);
        combinado.set(tag, dados.length);
        const material = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(senha));
        const chave = await crypto.subtle.importKey('raw', material, { name: 'AES-GCM' }, false, ['decrypt']);
        const texto = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, tagLength: 128 }, chave, combinado);
        return new TextDecoder().decode(texto);
    } catch (e) {
        return null;
    }
}

function lerOrdem() {
    const ordem = {};
    for (const linha of fs.readFileSync(ARQUIVO_NIVEIS, 'utf8').split(/\r?\n/)) {
        if (linha.trim().startsWith('#')) continue;
        const m = linha.match(/(\d+)\s*->\s*([a-z0-9_]+)/i);
        if (m) ordem[Number(m[1])] = m[2] + '.html';
    }
    if (Object.keys(ordem).length !== 100) throw new Error(`niveis.txt inválido: ${Object.keys(ordem).length} níveis`);
    return ordem;
}

function lerVault() {
    const src = fs.readFileSync(path.join(RAIZ_JOGO, 'riddle.js'), 'utf8');
    const m = src.match(/const vault = (\[[\s\S]*?\]);/);
    if (!m) throw new Error('vault não encontrado em riddle.js');
    return Function('return ' + m[1])();
}

// Valida que cada resposta descriptografa para exatamente uma página
async function montarMapaRespostas(vault, ordem) {
    const mapa = {};
    for (let n = 2; n <= 100; n++) {
        const pagina = ordem[n];
        const senha = pagina.replace(/\.html$/, '');
        const achados = [];
        for (const token of vault) {
            const r = await descriptografar(senha, token);
            if (r) achados.push(r);
        }
        if (achados.length !== 1 || achados[0] !== pagina) {
            throw new Error(`Resposta "${senha}" -> ${JSON.stringify(achados)} (esperado ${pagina})`);
        }
        mapa[senha] = pagina;
    }
    const finais = [];
    for (const token of vault) {
        const r = await descriptografar('conquista', token);
        if (r) finais.push(r);
    }
    if (finais.length !== 1 || finais[0] !== 'conquistasuprema.html') {
        throw new Error('Resposta "conquista" -> ' + JSON.stringify(finais));
    }
    mapa['conquista'] = 'conquistasuprema.html';
    return mapa;
}

// ---------------------------------------------------------------------------
// Helpers de navegação
// ---------------------------------------------------------------------------
async function deveCairEmPalhacada(page, url, nome) {
    await page.goto(url, { waitUntil: 'load', timeout: 20000 }).catch(() => {});
    try {
        await page.waitForURL(u => u.href.includes('palhacada.html'), { timeout: 8000 });
        checar(true, nome);
    } catch (e) {
        checar(false, nome, page.url());
    }
}

async function deveFicar(page, url, parteEsperada, nome) {
    await page.goto(url, { waitUntil: 'load', timeout: 20000 }).catch(() => {});
    if (parteEsperada === 'palhacada.html') {
        checar(page.url().includes('palhacada.html'), nome, page.url());
        return;
    }
    let caiu = true;
    try { await page.waitForURL(u => u.href.includes('palhacada.html'), { timeout: 700 }); } catch (e) { caiu = false; }
    const atual = page.url();
    checar(!caiu && atual.includes(parteEsperada), nome, atual);
}

// Zera TODAS as condições de liberação do bloqueio antes de um subteste,
// senão o resíduo do subteste anterior (mesma aba) mascara o cenário testado.
async function limparEstadoBloqueio(page) {
    await page.evaluate(() => {
        sessionStorage.removeItem('nivel_atual');
        sessionStorage.removeItem('nivel_historico');
    });
}

// ---------------------------------------------------------------------------
// Grupo 1: proteção de URL em todos os níveis
// ---------------------------------------------------------------------------
async function testarUrls(context, paginas) {
    console.log(`\n▶ URL: acesso direto, marcador correto/errado e query string (${paginas.length} páginas)`);
    let i = 0;
    for (const p of paginas) {
        i++;
        const page = await context.newPage();
        const url = `${BASE}/${p}`;

        // (a) sem marcador -> bloqueado
        await deveCairEmPalhacada(page, url, `URL direta bloqueada: ${p}`);

        // (b) com o marcador correto -> liberado
        await page.evaluate(v => sessionStorage.setItem('nivel_atual', v), p);
        await deveFicar(page, url, p, `URL com marcador correto liberada: ${p}`);

        // (c) com marcador de outra página -> bloqueado
        await limparEstadoBloqueio(page);
        await page.evaluate(() => sessionStorage.setItem('nivel_atual', 'pagina-inexistente.html'));
        await deveCairEmPalhacada(page, url, `URL com marcador errado bloqueada: ${p}`);

        // (d) query string não burla o bloqueio
        await limparEstadoBloqueio(page);
        await deveCairEmPalhacada(page, `${url}?liberada=1&fim=1`, `URL com query string bloqueada: ${p}`);

        await page.close();
        if (i % 20 === 0) console.log(`  ... ${i}/${paginas.length}`);
    }
}

// ---------------------------------------------------------------------------
// Grupo 2: passagem pelos 100 níveis usando a caixa de resposta
// ---------------------------------------------------------------------------
async function testarPassagem(context, ordem) {
    console.log('\n▶ Passagem: Iniciar Jogo -> percorrer os 100 níveis pela caixa de resposta');
    const page = await context.newPage();

    await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
    await page.click('#btn-iniciar');
    try {
        await page.waitForURL(u => u.href.includes('nivel1.html'), { timeout: 8000 });
        checar(true, 'início: botão Iniciar Jogo abre nivel1.html');
    } catch (e) {
        checar(false, 'início: botão Iniciar Jogo abre nivel1.html', page.url());
        await page.close();
        return;
    }

    for (let n = 1; n <= 100; n++) {
        const atual = ordem[n];
        const naPagina = page.url().includes(atual);
        checar(naPagina, `nível ${n}: carregou ${atual}`, page.url());
        if (!naPagina) break;

        // Resposta errada é rejeitada
        await page.fill('#respostaInput', 'zzzteste');
        await page.click('#btnProximo');
        await page.waitForTimeout(350);
        checar(page.url().includes(atual), `nível ${n}: resposta errada rejeitada`, page.url());
        // Fecha o modal de erro de grafia antes de tentar a resposta correta
        const btnVoltar = await page.$('#btn-regras-voltar');
        if (btnVoltar) {
            await btnVoltar.click();
            await page.waitForTimeout(500);
        }

        // Resposta correta avança
        const proximaSenha = n < 100 ? ordem[n + 1].replace(/\.html$/, '') : 'conquista';
        const esperado = n < 100 ? ordem[n + 1] : 'conquistasuprema.html';
        await page.fill('#respostaInput', proximaSenha);
        await page.click('#btnProximo');
        try {
            await page.waitForURL(u => u.href.includes(esperado), { timeout: 10000 });
            checar(true, `nível ${n}: resposta "${proximaSenha}" abriu ${esperado}`);
        } catch (e) {
            checar(false, `nível ${n}: resposta "${proximaSenha}" abriu ${esperado}`, page.url());
            break;
        }
    }

    // Página final: música de conquista ativa (botão de áudio exibido)
    const audioVisivel = await page.evaluate(() => {
        const b = document.getElementById('audio-toggle');
        return !!b && getComputedStyle(b).display !== 'none';
    }).catch(() => false);
    checar(audioVisivel, 'final: música de conquista ativa (botão de áudio visível)');

    await page.close();
}

// ---------------------------------------------------------------------------
// Grupo 3: "Continue de onde parou" na página inicial
// ---------------------------------------------------------------------------
async function testarContinue(context, ordem) {
    console.log('\n▶ Continue de onde parou: cada resposta da lista abre seu nível');
    const page = await context.newPage();

    for (let n = 2; n <= 100; n++) {
        const p = ordem[n];
        const senha = p.replace(/\.html$/, '');
        await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
        await page.fill('#levelInput', senha);
        await page.click('#btn-continue');
        try {
            await page.waitForURL(u => u.href.includes(p), { timeout: 8000 });
            checar(true, `continue: "${senha}" abriu ${p}`);
        } catch (e) {
            checar(false, `continue: "${senha}" abriu ${p}`, page.url());
        }
    }

    const especiais = [
        ['conquista', 'palhacada.html'],
        ['conquistasuprema', 'palhacada.html'],
        ['resposta', 'resposta.html'],
        ['klayn', 'obrigada.html'],
        ['vanessa', 'obrigada.html'],
        ['molina', 'obrigada.html'],
    ];
    for (const [senha, esperado] of especiais) {
        await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
        await page.fill('#levelInput', senha);
        await page.click('#btn-continue');
        try {
            await page.waitForURL(u => u.href.includes(esperado), { timeout: 8000 });
            checar(true, `continue especial: "${senha}" -> ${esperado}`);
        } catch (e) {
            checar(false, `continue especial: "${senha}" -> ${esperado}`, page.url());
        }
    }

    await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
    await page.fill('#levelInput', 'nivel1');
    await page.click('#btn-continue');
    await page.waitForTimeout(600);
    checar(page.url().includes('index.html'), 'continue: resposta inválida permanece na página inicial', page.url());

    await page.close();
}

// ---------------------------------------------------------------------------
// Grupo 4: páginas livres e easter eggs
// ---------------------------------------------------------------------------
async function testarEspeciais(context) {
    console.log('\n▶ Páginas especiais e easter eggs');
    const page = await context.newPage();

    for (const p of ['index.html', '404.html', 'resposta.html', 'palhacada.html', 'obrigada.html', 'outros-enigmax.html']) {
        await deveFicar(page, `${BASE}/${p}`, p, `acesso livre: ${p}`);
    }

    // Easter egg: "resposta" na caixa de um nível
    await page.goto(`${BASE}/index.html`, { waitUntil: 'load' });
    await page.click('#btn-iniciar');
    await page.waitForURL(u => u.href.includes('nivel1.html'), { timeout: 8000 }).catch(() => {});
    await page.fill('#respostaInput', 'resposta');
    await page.click('#btnProximo');
    try {
        await page.waitForURL(u => u.href.includes('resposta.html'), { timeout: 8000 });
        checar(true, 'easter egg: "resposta" num nível abre resposta.html');
    } catch (e) {
        checar(false, 'easter egg: "resposta" num nível abre resposta.html', page.url());
    }

    await page.close();
}

// ---------------------------------------------------------------------------
// Grupo 5: padrão de pergunta final removido do texto
// (ex.: "Quem sou eu? (8 letras, sem acento)")
// ---------------------------------------------------------------------------
async function testarPadraoPerguntaFinal(ordem) {
    console.log('\n▶ Padrão de pergunta final ("(N letras, sem acento)") removido do texto');
    const padrao = /\(\s*\d+\s*letras?\b[^)]*\)/i;

    const paginas = Object.values(ordem).concat([
        'index.html', '404.html', 'resposta.html', 'palhacada.html', 'obrigada.html', 'conquistasuprema.html',
    ]);
    for (const f of paginas) {
        const caminho = path.join(RAIZ_JOGO, f);
        if (!fs.existsSync(caminho)) continue;
        const texto = fs.readFileSync(caminho, 'utf8')
            .replace(/<script[\s\S]*?<\/script>/gi, '')
            .replace(/<style[\s\S]*?<\/style>/gi, '')
            .replace(/<[^>]+>/g, ' ');
        const m = texto.match(padrao);
        const trecho = m ? texto.slice(Math.max(0, m.index - 50), m.index + m[0].length + 20).replace(/\s+/g, ' ').trim() : '';
        checar(!m, `sem pergunta final no padrão: ${f}`, trecho);
    }

    // Scripts que injetam texto visível no jogo
    for (const f of ['regras.js', 'nivel.js', 'riddle.js']) {
        const texto = fs.readFileSync(path.join(RAIZ_JOGO, f), 'utf8');
        const m = texto.match(padrao);
        checar(!m, `sem pergunta final no padrão (JS): ${f}`, m ? m[0] : '');
    }
}

// ---------------------------------------------------------------------------
// Execução
// ---------------------------------------------------------------------------
async function main() {
    const ordem = lerOrdem();
    const vault = lerVault();
    console.log('Validando cofre e respostas...');
    const mapa = await montarMapaRespostas(vault, ordem);
    console.log(`Cofre válido: ${vault.length} tokens, ${Object.keys(mapa).length} respostas mapeadas.`);

    let servidor = null;
    let navegador = null;
    try {
        if (!process.env.BASE_URL) {
            servidor = spawn(PYTHON, ['-m', 'http.server', String(PORTA)], { cwd: RAIZ_JOGO, stdio: 'ignore' });
            let pronto = false;
            for (let i = 0; i < 40 && !pronto; i++) {
                try { const r = await fetch(`${BASE}/index.html`); pronto = r.ok; } catch (e) {}
                if (!pronto) await new Promise(r => setTimeout(r, 250));
            }
            if (!pronto) throw new Error('Servidor local não respondeu na porta ' + PORTA);
            console.log(`Servidor local do jogo: ${BASE}`);
        }

        const { chromium } = carregarPlaywright();
        for (const tentativa of [{ channel: 'msedge' }, { channel: 'chrome' }]) {
            try { navegador = await chromium.launch({ headless: true, ...tentativa }); break; } catch (e) {}
        }
        if (!navegador) throw new Error('Nenhum navegador encontrado (Edge ou Chrome).');

        const context = await navegador.newContext();
        context.setDefaultTimeout(15000);

        const grupos = process.argv.slice(2);
        const rodar = g => grupos.length === 0 || grupos.includes(g);

        const paginas = Object.values(ordem);
        paginas.push('conquistasuprema.html');

        if (rodar('url')) await testarUrls(context, paginas);
        if (rodar('passagem')) await testarPassagem(context, ordem);
        if (rodar('continue')) await testarContinue(context, ordem);
        if (rodar('especiais')) await testarEspeciais(context);
        if (rodar('padrao')) await testarPadraoPerguntaFinal(ordem);
    } finally {
        if (navegador) await navegador.close();
        if (servidor) servidor.kill();
    }
}

main()
    .then(() => {
        console.log(`\n=== RESULTADO: ${passou} passaram, ${falhas.length} falharam ===`);
        if (falhas.length) {
            console.log('\nFalhas:');
            falhas.forEach(f => console.log(' - ' + f));
            process.exitCode = 1;
        }
    })
    .catch(e => {
        console.error('ERRO FATAL:', e.message);
        process.exitCode = 1;
    });
