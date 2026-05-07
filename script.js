const perguntas = [
    { pergunta: "OS PROFETAS DA CHUVA BASEIAM SUAS PREVISÕES PRINCIPALMENTE EM:", opcoes: { A: "DADOS DE SATÉLITE", B: "OBSERVAÇÃO DA NATUREZA", C: "APLICATIVOS DIGITAIS", D: "EQUIPAMENTOS INDUSTRIAIS" }, correta: "B" },
    { pergunta: "O CONHECIMENTO DOS PROFETAS DA CHUVA É CLASSIFICADO COMO:", opcoes: { A: "EMPÍRICO E TRADICIONAL", B: "TECNOLÓGICO", C: "INDUSTRIAL", D: "CIENTÍFICO MODERNO" }, correta: "A" },
    { pergunta: "O COMPORTAMENTO DOS ANIMAIS É OBSERVADO PORQUE ESTÁ RELACIONADO A:", opcoes: { A: "LAZER", B: "ALIMENTAÇÃO HUMANA", C: "REPRODUÇÃO APENAS", D: "MUDANÇAS AMBIENTAIS" }, correta: "D" },
    { pergunta: "OS PROFETAS DA CHUVA ATUAM PRINCIPALMENTE EM QUAL REGIÃO DO BRASIL?", opcoes: { A: "SUL", B: "SUDESTE", C: "NORDESTE", D: "CENTRO-OESTE" }, correta: "C" },
    { pergunta: "NO NORDESTE, O TERMO “INVERNO” SIGNIFICA:", opcoes: { A: "PERÍODO FRIO", B: "PERÍODO DE VENTOS", C: "PERÍODO SECO", D: "PERÍODO DE CHUVAS" }, correta: "D" },
    { pergunta: "A PRÁTICA DOS PROFETAS DA CHUVA CONTRIBUI PARA:", opcoes: { A: "URBANIZAÇÃO", B: "PLANEJAMENTO AGRÍCOLA", C: "INDUSTRIALIZAÇÃO", D: "POLUIÇÃO AMBIENTAL" }, correta: "B" },
    { pergunta: "A TRANSMISSÃO DESSE CONHECIMENTO OCORRE PRINCIPALMENTE POR:", opcoes: { A: "TRADIÇÃO ORAL", B: "REDES SOCIAIS", C: "LIVROS ACADÊMICOS", D: "TELEVISÃO" }, correta: "A" },
    { pergunta: "A CONSTRUÇÃO DE NINHOS MAIS ALTOS POR AVES PODE INDICAR:", opcoes: { A: "FALTA DE ALIMENTO", B: "BAIXA TEMPERATURA", C: "CHUVAS INTENSAS", D: "CLIMA SECO" }, correta: "C" },
    { pergunta: "A RELAÇÃO ENTRE O SABER DOS PROFETAS DA CHUVA E A CIÊNCIA É DE:", opcoes: { A: "TOTAL OPOSIÇÃO", B: "COMPLEMENTARIDADE", C: "INEXISTÊNCIA", D: "SUBSTITUIÇÃO" }, correta: "B" },
    { pergunta: "ESSE CONHECIMENTO ESTÁ DIRETAMENTE LIGADO À:", opcoes: { A: "CULTURA POPULAR", B: "CULTURA INDUSTRIAL", C: "CULTURA DIGITAL", D: "CULTURA ESTRANGEIRA" }, correta: "A" },
    { pergunta: "OS PROFETAS DA CHUVA UTILIZAM PRINCIPALMENTE:", opcoes: { A: "SATÉLITES", B: "SENSORES ELETRÔNICOS", C: "OBSERVAÇÃO DA NATUREZA", D: "INTELIGÊNCIA ARTIFICIAL" }, correta: "C" },
    { pergunta: "A UTILIDADE PRÁTICA DESSE CONHECIMENTO ESTÁ EM:", opcoes: { A: "JOGOS EDUCATIVOS", B: "PLANEJAR O PLANTIO", C: "PRODUZIR MÁQUINAS", D: "CRIAR APLICATIVOS" }, correta: "B" },
    { pergunta: "A SECA OCORRE QUANDO HÁ:", opcoes: { A: "EXCESSO DE CHUVA", B: "BAIXA TEMPERATURA", C: "MUITO VENTO", D: "FALTA DE CHUVA" }, correta: "D" },
    { pergunta: "A OBSERVAÇÃO DA LUA PODE AJUDAR PORQUE ESTÁ LIGADA A:", opcoes: { A: "MOVIMENTO DOS ANIMAIS", B: "CICLOS NATURAIS", C: "PRODUÇÃO INDUSTRIAL", D: "ILUMINAÇÃO ARTIFICIAL" }, correta: "B" },
    { pergunta: "OS AGRICULTORES SE BENEFICIAM DESSE CONHECIMENTO PORQUE:", opcoes: { A: "REDUZ CUSTOS INDUSTRIAIS", B: "AJUDA A PREVER O CLIMA", C: "AUMENTA A TECNOLOGIA", D: "MELHORA A INTERNET" }, correta: "B" },
    { pergunta: "OS SINAIS OBSERVADOS PELOS PROFETAS DA CHUVA VÊM PRINCIPALMENTE DE:", opcoes: { A: "MÁQUINAS", B: "COMPUTADORES", C: "NATUREZA", D: "INDÚSTRIAS" }, correta: "C" },
    { pergunta: "A IMPORTÂNCIA DESSE SABER ESTÁ NA:", opcoes: { A: "PRESERVAÇÃO CULTURAL", B: "INDUSTRIALIZAÇÃO", C: "MODERNIZAÇÃO TECNOLÓGICA", D: "GLOBALIZAÇÃO" }, correta: "A" },
    { pergunta: "A OBSERVAÇÃO DOS VENTOS PODE INDICAR:", opcoes: { A: "POLUIÇÃO", B: "PRODUÇÃO AGRÍCOLA", C: "CRESCIMENTO URBANO", D: "MUDANÇAS CLIMÁTICAS" }, correta: "D" },
    { pergunta: "ESSE CONHECIMENTO É MANTIDO AO LONGO DO TEMPO POR MEIO DA:", opcoes: { A: "INTERNET", B: "ESCOLA FORMAL", C: "TRADIÇÃO ORAL", D: "TELEVISÃO" }, correta: "C" },
    { pergunta: "OS PROFETAS DA CHUVA AJUDAM PRINCIPALMENTE:", opcoes: { A: "INDÚSTRIAS", B: "AGRICULTORES", C: "EMPRESAS DIGITAIS", D: "COMERCIANTES URBANOS" }, correta: "B" }
];

let atual = 0;
let pontos = 0;
const base = "assets/";

// Elementos DOM
const telaInicial = document.getElementById("tela-inicial");
const jogoArea = document.getElementById("jogo");
const startBtn = document.getElementById("startBtn");
const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const infoEl = document.getElementById("info");
const nextBtn = document.getElementById("nextBtn");
const personagem = document.getElementById("personagem");
const resultadoArea = document.getElementById("resultado");

// Iniciar Jogo
startBtn.onclick = () => {
    telaInicial.style.display = "none";
    jogoArea.style.display = "block";
    carregarPergunta();
};

function carregarPergunta() {
    let q = perguntas[atual];
    perguntaEl.textContent = q.pergunta;
    opcoesEl.innerHTML = "";
    infoEl.textContent = `Questão ${atual + 1} de ${perguntas.length}`;
    personagem.src = base + "neutro.png";
    nextBtn.style.display = "none";

    for (let letra in q.opcoes) {
        let btn = document.createElement("button");
        btn.textContent = `${letra}) ${q.opcoes[letra]}`;
        btn.onclick = () => responder(btn, letra);
        opcoesEl.appendChild(btn);
    }
}

function responder(btn, escolha) {
    let correta = perguntas[atual].correta;
    let botoes = document.querySelectorAll(".opcoes button");
    botoes.forEach(b => b.disabled = true);

    if (escolha === correta) {
        btn.classList.add("correta");
        personagem.src = base + "feliz.png";
        pontos++;
    } else {
        btn.classList.add("errada");
        personagem.src = base + "triste.png";
        botoes.forEach(b => {
            if (b.textContent.startsWith(correta)) b.classList.add("correta");
        });
    }
    nextBtn.style.display = "inline-block";
}

nextBtn.onclick = () => {
    atual++;
    if (atual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
};

function mostrarResultado() {
    document.getElementById("quiz").style.display = "none";
    resultadoArea.style.display = "block";

    let mensagem = pontos >= 15 ? "Excelente! Você é quase um profeta!" : "Bom esforço! Continue observando a natureza.";

    resultadoArea.innerHTML = `
        <h2>Resultado Final</h2>
        <p style="margin: 15px 0; font-size: 22px;">Você acertou <strong>${pontos}</strong> de ${perguntas.length}</p>
        <p>${mensagem}</p>
        <button id="restartBtn">Jogar Novamente</button>
    `;
    document.getElementById("restartBtn").onclick = () => location.reload();
}

// 🌧️ Sistema de Chuva
const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");
let gotas = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 120; i++) {
    gotas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: Math.random() * 20 + 10,
        speed: Math.random() * 5 + 4
    });
}

function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 1;
    gotas.forEach(g => {
        ctx.beginPath();
        ctx.moveTo(g.x, g.y);
        ctx.lineTo(g.x, g.y + g.len);
        ctx.stroke();
        g.y += g.speed;
        if (g.y > canvas.height) {
            g.y = -20;
            g.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(drawRain);
}
drawRain();