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
    { pergunta: "ESSE CONHECIMENTO ESTÁ DIRETAMENTE LIGADO À:", opcoes: { A: "CULTURA POPULAR", B: "CULTURA INDUSTRIAL", C: "CULTURA DIGITAL", D: "CULTURA ESTRANGEIRA" }, correta: "A" }
];

const base = "assets/";
let atual = 0;
let pontos = 0;

// Elementos
const telaInicial = document.getElementById("tela-inicial");
const jogoArea = document.getElementById("jogo");
const startBtn = document.getElementById("startBtn");
const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const infoEl = document.getElementById("info");
const nextBtn = document.getElementById("nextBtn");
const personagem = document.getElementById("personagem");
const resultadoEl = document.getElementById("resultado");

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
    infoEl.textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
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
    if (atual < perguntas.length) carregarPergunta();
    else mostrarResultado();
};

function mostrarResultado() {
    document.getElementById("quiz").style.display = "none";
    resultadoEl.style.display = "block";
    resultadoEl.innerHTML = `
        <h2>Fim de Jogo!</h2>
        <p>Você acertou ${pontos} de ${perguntas.length} questões.</p>
        <button id="restartBtn">Reiniciar</button>
    `;
    document.getElementById("restartBtn").onclick = () => location.reload();
}

// --- 🌧️ LÓGICA DA CHUVA (CANVAS) ---
const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");
let gotas = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 150; i++) {
    gotas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: Math.random() * 20 + 10,
        speed: Math.random() * 4 + 5
    });
}

function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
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