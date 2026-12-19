# forest-decidapp

# 🌳 Forest + DecidApp — Árvore de Decisão Unificada

Aplicativo web mobile-first que une o visual e a mecânica do **Forest App (Seekrtech)** com o modelo de decisão em árvore do **DecidApp (Tree View)**.

- **Forest App**: Visão geral com ilha isométrica, tela de foco com bolha luminosa + timer, assistente sequencial de 4 etapas, terreno anual de 365 dias e gráficos.
- **DecidApp Tree View**: Tela preta estilo árvore de decisão onde o **nó raiz é a Data** (`19/12/2026`, navegável), os ramos são **todas as possibilidades já criadas** (14 classes + sub-ramificações + decisões do dia + personalizadas), com pontuação (`50`, `100`), linha verde destacando a **Best alternative**, botão **Chance**, botões `+` quadrados e botão laranja `+`.
- **Integração total**: ao acionar **Chance** ou plantar a melhor alternativa, ela é convertida em uma decisão do Forest (define qualidade pela nota 0–100, adiciona ramo à Árvore do Dia, atualiza bolha de foco, donut, ilha e terreno anual).

---

## ✨ Funcionalidades

### 1. Interface Forest
- **Menu lateral escuro** (`Floresta`, `Desafio Inicial`, `Vigia do Tempo`, `Espaço Consciente`, `Tree View NEW`, etc.).
- **Visão geral**:
  - Ilha isométrica 3D com grama, terra, placa de madeira (quando vazia) ou árvores dinâmicas.
  - Gráfico de foco `00:00`–`23:00` com estado “Sem dados” em linha tracejada.
  - Árvore dinâmica sequencial (`Ramo #1`, `Ramo #2`...) com vitalidade (%).
  - Donut de categorias.
- **Tela de Foco**: bolha luminosa com ilha circular + árvore que cresce conforme as decisões, timer `130:00` e botão de foco.
- **Wizard sequencial (4 passos)**: Classe → Possibilidade → Qualidade → Tempo/Plantio.
- **Terreno anual isométrico (365 dias)**: filtrável por mês (`Jan`–`Dez`).

### 2. Interface DecidApp (Tree View)
- Fundo preto `#000000` e topo teal `#00897b` com título `Tree View`, seta de voltar e lápis de edição (`✏️`).
- **Nó raiz = Data** (`19/12/2026`), com setas `<` `›` para navegar entre datas.
- **Best alternative** calculada automaticamente pelo maior peso (linha verde grossa).
- Cartões de possibilidades em cinza escuro com badge ciano de pontuação (`50`, `100`).
- Botão **Chance** em pílula cinza + botão laranja `+` + botões `+` quadrados azuis para expandir sub-ramos.
- **Modal “Todas as possibilidades já criadas”**: lista decisões do dia, nós do Tree View e todas as sub-ramificações das 14 classes, além de campo personalizado com peso 0–100.
- **Modo edição (`✏️`)**: alterar nome e pontuação de qualquer nó.

### 3. Sincronização entre os dois apps
- Nota `0–100` no Tree View é convertida em importância no Forest:
  - `≥ 90` → `Essencial Alta`
  - `≥ 70` → `Essencial`
  - `≥ 50` → `Importante`
  - `≥ 30` → `Variável`
  - `< 30` → `Baixa`
- Ao plantar via **Chance** ou botão **Plantar Best**, o ramo aparece imediatamente na Árvore do Dia, na bolha de foco, no donut e no terreno anual.

---

## 🚀 Como executar

1. Clone o repositório ou baixe o arquivo:
   ```bash
   git clone https://github.com/seu-usuario/forest-decidapp.git
