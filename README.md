# SAS PE - Sistema Integrado de Atendimento e Gestão Pública

![Governo de Pernambuco - SAS PE](https://img.shields.io/badge/SAS%20PE-Governo%20de%20Pernambuco-10b981?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Ativo%20%2F%20Produ%C3%A7%C3%A3o-3b82f6?style=for-the-badge)
![Tecnologia](https://img.shields.io/badge/Tecnologia-HTML5%20%7C%20CSS%20Vanilla%20%7C%20JS%20ES6%2B-8b5cf6?style=for-the-badge)

O **SAS PE** (Sistema Integrado de Atendimento e Gestão Pública) é uma solução web desenvolvida para a Secretaria de Assistência Social e órgãos estaduais do Governo de Pernambuco. O sistema centraliza o acompanhamento de atendimentos sociais, cadastros do CadÚnico, solicitações de benefícios e triagem de vulnerabilidade social.

---

## 🚀 Funcionalidades Principais

- **📊 Dashboard Interativo com Métricas em Tempo Real:**
  - Contadores de estatísticas gerais (Total, Pendentes, Concluídos, Urgências/Prioritários).
  - Gráficos dinâmicos via HTML5 Canvas (Sem bibliotecas pesadas externas).
  - Resumo de chamados por categoria de serviço social.

- **📋 Gestão Completa de Protocolos (CRUD & LocalStorage):**
  - Geração automática de protocolo único no formato `SAS-2026-XXXX`.
  - Filtros avançados combinados por Status, Categoria do Serviço e Nível de Prioridade (Alta, Média, Baixa).
  - Pesquisa instantânea por CPF, Nome do Cidadão, Código de Protocolo ou Município.
  - Linha do tempo (timeline) com histórico completo de interações e movimentações.

- **🔀 Módulo de Triagem Social Rápida:**
  - Visualização focada na priorização e encaminhamento de atendimentos para equipes técnicas ou CRAS/CREAS.

- **📥 Exportação de Dados em CSV:**
  - Exportação instantânea da lista de atendimentos em formato UTF-8 compatível com Excel/PowerBI.

- **🎨 Design System & UI/UX Premium:**
  - Suporte a Modo Escuro (Dark Mode) e Modo Claro (Light Mode) com alternância fluida.
  - Tipografia moderna (Google Fonts: *Outfit* para títulos e *Inter* para o corpo).
  - Formatação e validação automática com máscaras de entrada para CPF (`000.000.000-00`) e Telefone (`(81) 90000-0000`).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estrutura clara, acessível e otimizada para SEO.
- **CSS Vanilla (Modular):** Design system baseado em CSS Custom Properties (variáveis), layout Flexbox & Grid, glassmorphism e animações suaves.
- **JavaScript (ES6+ Native):** Gestão de estado em memória com persistência local em `localStorage`, manipulação de DOM reativa e gráficos nativos em Canvas API.

---

## 📁 Estrutura de Arquivos

```
meu-primeiro-sistema/
├── index.html     # Interface da aplicação web e modais
├── style.css      # Design system, temas light/dark e estilos responsivos
├── app.js         # Lógica da aplicação, CRUD, gráfico Canvas e estado
└── README.md      # Documentação oficial do projeto
```

---

## 🖥️ Como Executar o Projeto Localmente

Como a aplicação foi construída com tecnologias nativas do navegador sem necessidade de build complexo:

1. Dê um duplo clique no arquivo `index.html` ou abra-o diretamente em qualquer navegador moderno (Chrome, Edge, Firefox, Safari).
2. Alternativamente, execute um servidor local de desenvolvimento usando Node.js ou Python:
   ```bash
   npx http-server ./
   # ou
   python -m http.server 8000
   ```
3. Acesse `http://localhost:8000` no seu navegador.

---

## 📄 Licença

Desenvolvido para o Governo do Estado de Pernambuco - SAS PE.
