const FULL_14_CATEGORIES = [
  { id: "sono", name: "Sono e descanso", short: "Sono", color: "#6366f1",
    subs: ["dormir", "cochilar", "deitar", "relaxar", "recuperar energia", "pausa curta", "higiene do sono", "tirar soneca", "descanso ativo", "preparar-se para dormir"] },
  { id: "fisiologico", name: "Necessidades fisiológicas e autocuidado", short: "Autocuidado", color: "#06b6d4",
    subs: ["comer", "beber água", "ir ao banheiro", "tomar banho", "escovar dentes", "skincare", "vestir-se", "tomar medicamento", "consulta médica", "preparar refeição simples"] },
  { id: "produtivo", name: "Obrigação produtiva", short: "Produção", color: "#8b5cf6",
    subs: ["estudar", "inteligência artificial", "trabalhar", "estágio", "reunião", "responder e-mail", "escrever relatório", "prova", "pesquisa", "atender cliente", "entrevista", "planejar aula", "fazer apresentação", "negociar"] },
  { id: "domestico", name: "Tarefas domésticas e manutenção", short: "Doméstico", color: "#84cc16",
    subs: ["limpar casa", "lavar louça", "lavar roupa", "cozinhar", "organizar armário", "tirar lixo", "compras", "pagar contas", "reparo", "trocar lâmpada", "cuidar de plantas", "arrumar cama"] },
  { id: "terceiros", name: "Cuidado de terceiros", short: "Cuidado", color: "#ec4899",
    subs: ["cuidar de filhos", "cuidar de idosos", "cuidar de pets", "cuidar de doentes", "dar banho", "levar à escola", "dar medicação", "brincar com filho", "passear com cachorro", "voluntariado"] },
  { id: "deslocamento", name: "Deslocamento e espera", short: "Deslocamento", color: "#64748b",
    subs: ["ir ao trabalho", "voltar do trabalho", "ônibus", "carro", "caminhada", "bicicleta", "metrô", "fila", "trânsito", "esperar consulta", "estacionar", "abastecer veículo"] },
  { id: "social", name: "Social e afetivo", short: "Social", color: "#f43f5e",
    subs: ["conversar", "ligar", "mandar mensagem", "almoço com amigos", "visita à família", "date", "jantar com amigos", "café com colega", "festa", "ouvir alguém", "resolver conflito", "celebrar"] },
  { id: "lazer", name: "Lazer e hobbies", short: "Lazer", color: "#f97316",
    subs: ["Leitura", "ler por prazer", "filme", "série", "jogo", "música", "esporte", "passeio", "praia", "arte", "fotografia", "dança", "jogar videogame", "ouvir podcast", "ir a museu"] },
  { id: "desenvolvimento", name: "Desenvolvimento pessoal", short: "Desenvolvimento", color: "#14b8a6",
    subs: ["idiomas", "curso livre", "leitura técnica", "meditação", "terapia", "journaling", "metas", "finanças pessoais", "planejamento de carreira", "estudar por interesse", "networking", "pedir feedback"] },
  { id: "saude", name: "Saúde e mente", short: "Saúde", color: "#22c55e",
    subs: ["exercício", "alongamento", "caminhada", "academia", "corrida", "yoga", "pilates", "natação", "fisioterapia", "exame", "vacina", "controlar estresse"] },
  { id: "administrativo", name: "Administrativo e cívico", short: "Administrativo", color: "#eab308",
    subs: ["banco", "documentos", "impostos", "correios", "votar", "condomínio", "seguro", "agendamentos", "burocracia", "emitir documento", "ir ao cartório", "cancelar assinatura"] },
  { id: "espiritual", name: "Espiritual e religioso", short: "Espiritual", color: "#a855f7",
    subs: ["oração", "culto", "meditação espiritual", "leitura religiosa", "jejum", "voluntariado", "participar de missa", "fazer caridade", "reflexão espiritual", "praticar silêncio"] },
  { id: "digital", name: "Digital, consumo e tempo morto", short: "Digital/Morto", color: "#94a3b8",
    subs: ["Redes sociais", "redes sociais", "scroll", "notícias", "TV", "compras online", "vídeos", "jogos casuais", "navegar sem objetivo", "rolar feed", "procrastinar"] },
  { id: "imprevistos", name: "Imprevistos e emergências", short: "Imprevistos", color: "#ef4444",
    subs: ["doença", "conserto", "atraso", "acidente", "cuidar de urgência", "resolver problema inesperado", "falta de energia", "pane", "emergência médica", "reagendar compromisso"] }
];

const COMPACT_10_CATEGORIES = [
  { id: "sono", name: "1. Sono e descanso", short: "Sono", color: "#6366f1", subs: ["dormir", "soneca", "relaxar", "higiene do sono"] },
  { id: "fisiologico", name: "2. Autocuidado e básico", short: "Autocuidado", color: "#06b6d4", subs: ["comer", "beber água", "tomar banho", "medicamento"] },
  { id: "produtivo", name: "3. Trabalho e estudo", short: "Produção", color: "#8b5cf6", subs: ["estudar", "inteligência artificial", "trabalhar", "reunião", "relatório"] },
  { id: "domestico", name: "4. Casa e compras", short: "Doméstico", color: "#84cc16", subs: ["limpar casa", "lavar roupa", "cozinhar", "compras"] },
  { id: "saude", name: "5. Saúde física, mental e espiritual", short: "Saúde", color: "#22c55e", subs: ["exercício", "alongamento", "meditação", "terapia", "oração"] },
  { id: "lazer", name: "6. Lazer e desenvolvimento", short: "Lazer", color: "#f97316", subs: ["Leitura", "filme", "jogo", "hobby", "idiomas", "curso livre"] },
  { id: "social", name: "7. Social, família e cuidados", short: "Social", color: "#f43f5e", subs: ["conversar", "amigos", "filhos", "pets"] },
  { id: "deslocamento", name: "8. Deslocamento e espera", short: "Deslocamento", color: "#64748b", subs: ["trajeto", "trânsito", "fila", "abastecer"] },
  { id: "administrativo", name: "9. Burocracia e serviços", short: "Administrativo", color: "#eab308", subs: ["banco", "documentos", "agendamentos"] },
  { id: "digital", name: "10. Tempo morto e imprevistos", short: "Digital/Morto", color: "#94a3b8", subs: ["Redes sociais", "redes sociais", "scroll", "imprevistos", "procrastinar"] }
];

const IMP_META = {
  "baixa":          { label: "🥀 Baixa",          short: "Baixa",          score: 0.4, leaf: "#9ca3af", branchColor: "#7c5a3c" },
  "variavel":       { label: "🍃 Variável",       short: "Variável",       score: 1.1, leaf: "#86efac", branchColor: "#6b4423" },
  "media":          { label: "🌿 Importante",     short: "Importante",     score: 1.9, leaf: "#2e8b57", branchColor: "#6b4423" },
  "essencial":      { label: "🌳 Essencial",      short: "Essencial",      score: 2.6, leaf: "#16a34a", branchColor: "#5c391d" },
  "essencial-alta": { label: "🌟 Essencial Alta", short: "Essencial Alta", score: 3.0, leaf: "#eab308", branchColor: "#4f2f14" }
};

let compactMode = false;
let disabledMap = {};
let currentPeriod = "day";
let selectedMonthFilter = "all";
let focusTimerInterval = null;
let focusSecondsRemaining = 130 * 60;
let focusRunning = false;

const TODAY_DAY_INDEX = 353;
const TOTAL_DAYS = 365;

let dayDecisions = [
  { id: "d1", hour: 7,  catId: "sono",        sub: "dormir",    imp: "essencial",      mins: 420, note: "7h de sono reparador" },
  { id: "d2", hour: 8,  catId: "saude",       sub: "exercício", imp: "essencial-alta", mins: 45,  note: "Treino matinal" },
  { id: "d3", hour: 10, catId: "produtivo",   sub: "estudar",   imp: "essencial",      mins: 120, note: "Estudo focado" },
  { id: "d4", hour: 13, catId: "fisiologico", sub: "comer",     imp: "essencial",      mins: 40,  note: "Almoço saudável" }
];

let wizard = { step: 1, catId: "produtivo", sub: "estudar", imp: "essencial", mins: 30, note: "" };

let tvDate = "19/12/2026";
let tvEditMode = false;
let tvAddTargetParent = "root";
let tvActiveChanceNodeId = "tv2";

let treeNodes = [
  { id: "tv1", parentId: "root", name: "idiomas", score: 50, showBadge: true, hasChance: false, catId: "desenvolvimento", children: [] },
  { id: "tv2", parentId: "root", name: "inteligência artificial", score: 100, showBadge: true, hasChance: true, catId: "produtivo", children: [] },
  { id: "tv3", parentId: "root", name: "Redes sociais", score: 0, showBadge: false, hasChance: false, catId: "digital", children: [] },
  { id: "tv4", parentId: "root", name: "Leitura", score: 0, showBadge: false, hasChance: false, catId: "lazer", children: [] }
];

const annualDays = [];
const treeTypes = ["pine", "round", "sunflower", "bush", "blossom"];
const ratingsPool = ["Ótima", "Boa", "Ótima", "Regular", "Ótima", "Boa"];

for (let d = 1; d <= TOTAL_DAYS; d++) {
  const month = Math.min(12, Math.ceil(d / 30.42));
  let planted = false;
  let rating = null;
  if (d < TODAY_DAY_INDEX && (d % 5 === 0 || (d >= 300 && d <= 352 && d % 2 === 0))) {
    planted = true;
    rating = ratingsPool[d % ratingsPool.length];
  } else if (d === TODAY_DAY_INDEX) {
    planted = true;
    rating = "Ótima";
  }
  annualDays.push({
    dayOfYear: d, month, planted, rating,
    treeType: treeTypes[d % treeTypes.length],
    isToday: d === TODAY_DAY_INDEX
  });
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

function getCatalog() { return compactMode ? COMPACT_10_CATEGORIES : FULL_14_CATEGORIES; }
function getCategory(id) { return getCatalog().find(c => c.id === id) || FULL_14_CATEGORIES.find(c => c.id === id); }

function formatMins(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, "0")}min` : `${m} min`;
}

function computeVitality() {
  if (dayDecisions.length === 0) return 0;
  const sum = dayDecisions.reduce((acc, d) => acc + (IMP_META[d.imp]?.score || 1), 0);
  const avg = sum / dayDecisions.length;
  return Math.round(Math.min(100, Math.max(12, (avg / 3) * 82 + Math.min(18, dayDecisions.length * 2.2))));
}

function scoreToImp(score) {
  if (score >= 90) return "essencial-alta";
  if (score >= 70) return "essencial";
  if (score >= 50) return "media";
  if (score >= 30) return "variavel";
  return "baixa";
}

function guessCategoryForName(name) {
  const q = name.toLowerCase();
  for (const cat of FULL_14_CATEGORIES) {
    if (cat.subs.some(s => s.toLowerCase() === q || s.toLowerCase().includes(q))) return cat.id;
  }
  if (q.includes("estud") || q.includes("intelig") || q.includes("trabalh")) return "produtivo";
  if (q.includes("idioma") || q.includes("leitura") || q.includes("curso")) return "desenvolvimento";
  if (q.includes("rede") || q.includes("scroll") || q.includes("vídeo")) return "digital";
  return "produtivo";
}
