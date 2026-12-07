/* Foco Fino Estética Automotiva · conteúdo editável no topo, comportamento abaixo */

// ---------- Conteúdo (trocar pelos dados reais do cliente) ----------
const WHATSAPP = "5511900000000";
const MENSAGEM_PADRAO = "Olá! Vi o site da Foco Fino Estética Automotiva e quero agendar um horário para o meu carro.";

const SERVICOS = [
  { nome: "Lavagem detalhada", foto: "espuma.jpg", pos: "60% 50%", resumo: "Limpeza completa por fora e por dentro, feita com calma.", itens: ["Pré-lavagem com espuma", "Rodas e caixas de roda", "Aspiração e painel", "Acabamento nos detalhes"] },
  { nome: "Polimento técnico", foto: "polimento.jpg", pos: "85% 50%", resumo: "Correção da pintura para tirar riscos finos e devolver o brilho.", itens: ["Avaliação com luz", "Correção em etapas", "Faróis e plásticos protegidos", "Brilho e profundidade"] },
  { nome: "Vitrificação", foto: "secando.jpg", resumo: "Proteção que deixa a pintura lisa, brilhante e fácil de lavar.", itens: ["Descontaminação", "Preparo da pintura", "Aplicação em camadas", "Orientação de cuidado"] },
  { nome: "Higienização interna", foto: "interno.jpg", resumo: "Bancos, carpete, teto e saídas de ar limpos a fundo.", itens: ["Extração nos tecidos", "Limpeza do teto", "Saídas de ar e painel", "Eliminação de odores"] },
  { nome: "Hidratação de couro", foto: "interno.jpg", pos: "70% 15%", resumo: "Couro limpo e hidratado, sem ressecar nem rachar.", itens: ["Limpeza do couro", "Hidratação", "Volante e manopla", "Proteção UV"] },
  { nome: "Revitalização de faróis", foto: "polimento.jpg", pos: "8% 60%", resumo: "Faróis amarelados voltam a ficar transparentes.", itens: ["Lixamento", "Polimento", "Proteção final", "Mais luz à noite"] }
];

const PERGUNTAS = [
  { texto: "Como está a pintura?", opcoes: [
    { rotulo: "Brilhando", detalhe: "Só quero manter assim", servicos: ["Lavagem detalhada"] },
    { rotulo: "Opaca ou com riscos", detalhe: "Aquelas marcas de lavagem", servicos: ["Polimento técnico"] },
    { rotulo: "Manchas ou riscos fundos", detalhe: "Chuva ácida, sol, arranhões", servicos: ["Polimento técnico", "Vitrificação"] }
  ]},
  { texto: "E por dentro?", opcoes: [
    { rotulo: "Tudo certo", detalhe: "Uma limpeza geral resolve", servicos: [] },
    { rotulo: "Bancos manchados", detalhe: "Pó, manchas, carpete sujo", servicos: ["Higienização interna"] },
    { rotulo: "Couro ressecado", detalhe: "Ou cheiro que não sai", servicos: ["Higienização interna", "Hidratação de couro"] }
  ]},
  { texto: "Como é a vida do carro?", opcoes: [
    { rotulo: "Fica mais na garagem", detalhe: "Uso de fim de semana", servicos: [] },
    { rotulo: "Rua todo dia", detalhe: "Sol, chuva e estacionamento", servicos: ["Vitrificação"] },
    { rotulo: "Vou vender ou acabei de comprar", detalhe: "Quero ele no melhor estado", servicos: ["Polimento técnico", "Revitalização de faróis"] }
  ]}
];

const ETAPAS = [
  { passo: "1º passo", titulo: "Conversa e fotos", foto: "lavagem.jpg", texto: "O carro chega, a gente conversa sobre o que incomoda e registra como ele está." },
  { passo: "2º passo", titulo: "Avaliação com luz", foto: "polimento.jpg", texto: "Com luz forte de perto, cada risco e mancha aparece. Daí sai o plano do serviço." },
  { passo: "3º passo", titulo: "Lavagem com espuma", foto: "jato.jpg", texto: "A sujeira solta antes de qualquer toque na pintura, para não criar risco novo." },
  { passo: "4º passo", titulo: "Cuidado por dentro", foto: "interno.jpg", texto: "Bancos, carpete, painel e saídas de ar, no tempo que o interior pede." },
  { passo: "5º passo", titulo: "Acabamento e entrega", foto: "secando.jpg", texto: "Secagem com microfibra, conferência final e o carro volta mostrando o que foi feito." }
];

// ---------- Utilidades ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const linkWhats = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const guardar = {
  ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  gravar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

$$("[data-whats]").forEach((a) => { a.href = linkWhats(MENSAGEM_PADRAO); a.target = "_blank"; a.rel = "noopener"; });
const ano = $("#ano"); if (ano) ano.textContent = new Date().getFullYear();

// ---------- Intro: diafragma fecha no nome e abre o site (toda vez que carrega) ----------
(function intro() {
  const el = $("#intro"), hero = $(".hero");
  if (!el) return;
  const svg = $(".iris", el);
  const NS = "http://www.w3.org/2000/svg";
  const R = 320;
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 - 90) * Math.PI / 180, b = a + 72 * Math.PI / 180, m = (a + b) / 2;
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", `M0,0 L${(R * Math.cos(a)).toFixed(1)},${(R * Math.sin(a)).toFixed(1)} L${(R * Math.cos(b)).toFixed(1)},${(R * Math.sin(b)).toFixed(1)} Z`);
    p.style.setProperty("--sai-x", `${(Math.cos(m) * 260).toFixed(1)}px`);
    p.style.setProperty("--sai-y", `${(Math.sin(m) * 260).toFixed(1)}px`);
    p.style.setProperty("--giro", "40deg");
    svg.appendChild(p);
  }
  let terminou = false;
  const fim = () => {
    if (terminou) return;
    terminou = true;
    el.classList.add("abre", "sai");
    document.body.classList.remove("travado");
    hero && hero.classList.add("ativo");
    setTimeout(() => el.remove(), 450);
  };
  document.body.classList.add("travado");
  if (semMovimento) { setTimeout(fim, 300); return; }
  setTimeout(() => el.classList.add("abre"), 1150);
  setTimeout(fim, 2050);
  el.addEventListener("click", fim);
  setTimeout(fim, 2600); // segurança: nunca trava
})();

// ---------- Topo e menu ----------
const topo = $("#topo");
const aoRolar = () => topo.classList.toggle("vidro", window.scrollY > 40);
window.addEventListener("scroll", aoRolar, { passive: true }); aoRolar();
const menu = $("#menu"), menuBotao = $("#menuBotao");
const alternarMenu = (abrir) => {
  menu.classList.toggle("aberto", abrir);
  topo.classList.toggle("menu-aberto", abrir);
  menuBotao.setAttribute("aria-expanded", String(abrir));
  document.body.classList.toggle("travado", abrir);
};
menuBotao.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => alternarMenu(false)));

// ---------- Revelar ao rolar ----------
const observador = "IntersectionObserver" in window
  ? new IntersectionObserver((itens) => itens.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("visto"); observador.unobserve(i.target); } }), { threshold: 0.15 })
  : null;
const revelar = (el) => observador ? observador.observe(el) : el.classList.add("visto");
$$(".revela").forEach(revelar);

// ---------- Lente do topo: segue o mouse, o dedo e a inclinação do celular ----------
(function lente() {
  const area = $("#lenteArea"), l = $("#lente");
  if (!area || semMovimento) return;
  const mover = (nx, ny) => { // nx, ny entre -1 e 1
    l.style.setProperty("--lx", `${nx * 14}px`); l.style.setProperty("--ly", `${ny * 14}px`);
    l.style.setProperty("--ix", `${-nx * 28}px`); l.style.setProperty("--iy", `${-ny * 28}px`);
  };
  $(".hero").addEventListener("pointermove", (e) => {
    mover((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
  });
  window.addEventListener("deviceorientation", (e) => {
    if (e.gamma == null) return;
    mover(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 30)));
  });
})();

// ---------- Botões: o preenchimento nasce de onde o dedo ou o mouse toca ----------
document.addEventListener("pointerover", (e) => {
  const b = e.target.closest && e.target.closest(".botao");
  if (!b) return;
  const r = b.getBoundingClientRect();
  b.style.setProperty("--mx", `${e.clientX - r.left}px`); b.style.setProperty("--my", `${e.clientY - r.top}px`);
});

// ---------- Serviços: cartões que viram ----------
(function cartoes() {
  const lugar = $("#cartoes");
  SERVICOS.forEach((s) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "cartao revela";
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = `
      <div class="cartao-giro">
        <div class="cartao-face cartao-frente">
          <img src="${s.foto}" alt="" loading="lazy" style="--pos:${s.pos || "50% 50%"}">
          <div class="cartao-titulo"><h3>${s.nome}</h3><small>Toque para ver o que entra →</small></div>
        </div>
        <div class="cartao-face cartao-verso">
          <h3>${s.nome}</h3>
          <p>${s.resumo}</p>
          <ul>${s.itens.map((i) => `<li>${i}</li>`).join("")}</ul>
          <span class="voltar">Toque para voltar</span>
        </div>
      </div>`;
    b.addEventListener("click", () => {
      const v = !b.classList.contains("virado");
      b.classList.toggle("virado", v); b.setAttribute("aria-pressed", String(v));
    });
    lugar.appendChild(b); revelar(b);
  });
})();

// ---------- Diagnóstico: qual cuidado o carro pede ----------
(function diagnostico() {
  const palco = $("#diagPalco"), barra = $("#diagBarra");
  let respostas = [];

  function pergunta(i) {
    const q = PERGUNTAS[i];
    barra.style.width = `${(i / PERGUNTAS.length) * 100}%`;
    palco.innerHTML = "";
    const bloco = document.createElement("div");
    bloco.innerHTML = `<p class="diag-pergunta">${q.texto}</p><div class="diag-opcoes"></div>`;
    const opcoes = $(".diag-opcoes", bloco);
    q.opcoes.forEach((o, j) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "diag-opcao";
      b.innerHTML = `${o.rotulo}<small>${o.detalhe}</small>`;
      b.addEventListener("click", () => {
        b.classList.add("escolhida");
        respostas[i] = j;
        setTimeout(() => (i + 1 < PERGUNTAS.length ? pergunta(i + 1) : resultado()), semMovimento ? 0 : 280);
      });
      opcoes.appendChild(b);
    });
    palco.appendChild(bloco);
  }

  function resultado() {
    barra.style.width = "100%";
    const lista = [];
    respostas.forEach((j, i) => PERGUNTAS[i].opcoes[j].servicos.forEach((s) => { if (!lista.includes(s)) lista.push(s); }));
    if (!lista.length) lista.push("Lavagem detalhada");
    const nome = lista.length >= 4 ? "uma <em>revitalização completa</em>" : lista.length >= 2 ? "<em>correção e proteção</em>" : "um cuidado de <em>manutenção</em>";
    const resumo = respostas.map((j, i) => `${PERGUNTAS[i].texto} ${PERGUNTAS[i].opcoes[j].rotulo}`).join("\n");
    const msg = `Olá! Fiz o diagnóstico no site da Foco Fino.\n\n${resumo}\n\nSugestão: ${lista.join(", ")}.\nPodemos ver um horário e o valor?`;
    palco.innerHTML = `
      <div class="diag-resultado">
        <h3>Seu carro pede ${nome}.</h3>
        <p>Pelo que você contou, a sugestão é começar por:</p>
        <ul class="diag-lista">${lista.map((s) => `<li>${s}</li>`).join("")}</ul>
        <div class="diag-acoes">
          <a class="botao botao-cheio-cor" href="${linkWhats(msg)}" target="_blank" rel="noopener">Mandar para a Foco Fino</a>
          <button class="botao botao-suave" type="button" id="diagRefazer">Refazer</button>
        </div>
        <p class="diag-aviso">É uma sugestão. O plano certo e o valor saem depois de ver o carro de perto.</p>
      </div>`;
    $("#diagRefazer").addEventListener("click", () => { respostas = []; pergunta(0); });
  }
  pergunta(0);
})();

// ---------- Um dia do carro: rolagem horizontal presa (computador) ----------
(function dia() {
  const secao = $("#dia"), trilho = $("#diaTrilho");
  ETAPAS.forEach((e) => {
    const art = document.createElement("article");
    art.className = "etapa";
    art.innerHTML = `<img src="${e.foto}" alt="${e.titulo}" loading="lazy"><div class="etapa-texto"><span class="etapa-hora">${e.passo}</span><h3>${e.titulo}</h3><p>${e.texto}</p></div>`;
    trilho.appendChild(art);
  });
  const amplo = window.matchMedia("(min-width: 900px)");
  let distancia = 0;
  function medir() {
    const prender = amplo.matches && !semMovimento;
    secao.classList.toggle("preso", prender);
    if (!prender) { trilho.style.removeProperty("--anda"); return; }
    distancia = Math.max(0, trilho.scrollWidth - window.innerWidth + 64);
    secao.style.setProperty("--altura-dia", `${window.innerHeight + distancia}px`);
    andar();
  }
  function andar() {
    if (!secao.classList.contains("preso")) return;
    const r = secao.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, distancia)));
    trilho.style.setProperty("--anda", `${-p * distancia}px`);
  }
  window.addEventListener("scroll", andar, { passive: true });
  window.addEventListener("resize", medir);
  window.addEventListener("load", medir);
  medir();
})();

// ---------- Cookies ----------
(function cookies() {
  const aviso = $("#cookies");
  if (!aviso) return;
  if (!guardar.ler("focofino-cookies")) setTimeout(() => { aviso.hidden = false; }, 2600);
  $("#aceitarCookies").addEventListener("click", () => { guardar.gravar("focofino-cookies", "ok"); aviso.hidden = true; });
  const abrir = $("#abrirCookies");
  abrir && abrir.addEventListener("click", () => { aviso.hidden = false; });
})();
