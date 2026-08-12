/* ==========================================================================
   SAS PE - SISTEMA INTEGRADO DE ATENDIMENTO E GESTÃO PÚBLICA
   Módulo de Lógica, Estado e Interatividade (JavaScript ES6+)
   ========================================================================== */

(function () {
  'use strict';

  // --- DADOS INICIAIS DE DEMONSTRAÇÃO (MOCK DATA) ---
  const INITIAL_TICKETS = [
    {
      id: '1001',
      code: 'SAS-2026-0812',
      name: 'Maria das Graças Cavalcanti',
      cpf: '012.345.678-90',
      phone: '(81) 98765-4321',
      category: 'Assistência Social / CadÚnico',
      priority: 'Alta',
      city: 'Recife',
      bairro: 'Casa Amarela',
      status: 'triage',
      createdAt: '2026-08-11 09:30',
      description: 'Solicitação de atualização urgente no Cadastro Único (CadÚnico) para inclusão no programa Bolsa Família e Tarifa Social de Energia Elétrica.',
      history: [
        { date: '2026-08-11 09:30', user: 'Triagem Automática', text: 'Protocolo aberto via atendimento presencial no CRAS Recife.' },
        { date: '2026-08-11 10:15', user: 'Assistente Social (Ana Silva)', text: 'Encaminhado para verificação documental de comprovante de residência.' }
      ]
    },
    {
      id: '1002',
      code: 'SAS-2026-0813',
      name: 'José Severino dos Santos',
      cpf: '987.654.321-11',
      phone: '(81) 99123-4567',
      category: 'Saúde & Benefícios',
      priority: 'Alta',
      city: 'Caruaru',
      bairro: 'Maurício de Nassau',
      status: 'in_progress',
      createdAt: '2026-08-10 14:20',
      description: 'Solicitação de fraldas geriátricas e medicamento de uso contínuo via farmácia básica municipal para cidadão idoso acamado.',
      history: [
        { date: '2026-08-10 14:20', user: 'Recepção SAS Caruaru', text: 'Protocolo registrado com laudo médico anexo.' },
        { date: '2026-08-10 16:45', user: 'Farmácia Central PE', text: 'Pedido aprovado. Aguardando lote de entrega regional.' }
      ]
    },
    {
      id: '1003',
      code: 'SAS-2026-0814',
      name: 'Carla Beatriz de Melo',
      cpf: '456.789.123-44',
      phone: '(87) 98877-6655',
      category: 'Habitação & Moradia',
      priority: 'Média',
      city: 'Petrolina',
      bairro: 'Centro',
      status: 'pending',
      createdAt: '2026-08-11 11:00',
      description: 'Inscrição no programa de auxílio moradia e vistoria técnica em imóvel atingido por fortes chuvas na região do Vale do São Francisco.',
      history: [
        { date: '2026-08-11 11:00', user: 'Sistema Web', text: 'Solicitação realizada online pelo cidadão.' }
      ]
    },
    {
      id: '1004',
      code: 'SAS-2026-0815',
      name: 'Raimundo Nonato de Souza',
      cpf: '333.222.111-99',
      phone: '(81) 98111-2233',
      category: 'Cidadania & Documentação',
      priority: 'Baixa',
      city: 'Olinda',
      bairro: 'Peixinhos',
      status: 'completed',
      createdAt: '2026-08-08 08:15',
      description: 'Emissão de 2ª via de Certidão de Nascimento e RG sem custos via mutirão da cidadania do Governo do Estado.',
      history: [
        { date: '2026-08-08 08:15', user: 'Atendente Express', text: 'Documentação conferida e isenção emitida.' },
        { date: '2026-08-09 15:30', user: 'Cartório Olinda', text: 'Documento entregue ao cidadão com sucesso.' }
      ]
    },
    {
      id: '1005',
      code: 'SAS-2026-0816',
      name: 'Tereza Cristina Albuquerque',
      cpf: '777.888.999-00',
      phone: '(87) 99654-3210',
      category: 'Direitos Humanos & Apoio',
      priority: 'Alta',
      city: 'Garanhuns',
      bairro: 'Heliópolis',
      status: 'in_progress',
      createdAt: '2026-08-09 16:00',
      description: 'Atendimento e acolhimento psicológico de emergência para família em situação de vulnerabilidade social extrema.',
      history: [
        { date: '2026-08-09 16:00', user: 'CREAS Garanhuns', text: 'Triagem de emergência realizada.' },
        { date: '2026-08-10 09:00', user: 'Equipe Multidisciplinar', text: 'Visita domiciliar agendada e acompanhamento iniciado.' }
      ]
    },
    {
      id: '1006',
      code: 'SAS-2026-0817',
      name: 'Luciano Henrique Ferreira',
      cpf: '555.444.333-22',
      phone: '(81) 99777-8899',
      category: 'Assistência Social / CadÚnico',
      priority: 'Média',
      city: 'Jaboatão dos Guararapes',
      bairro: 'Prazeres',
      status: 'pending',
      createdAt: '2026-08-11 13:45',
      description: 'Requerimento do Benefício de Prestação Continuada (BPC / LOAS) para pessoa com deficiência.',
      history: [
        { date: '2026-08-11 13:45', user: 'CRAS Jaboatão', text: 'Formulário inicial preenchido.' }
      ]
    }
  ];

  // --- GERENCIAMENTO DE ESTADO ---
  let state = {
    tickets: [],
    activeTab: 'dashboard',
    theme: 'dark',
    filters: {
      search: '',
      status: 'all',
      category: 'all',
      priority: 'all'
    }
  };

  // --- INICIALIZAÇÃO DO SISTEMA ---
  function initApp() {
    loadTheme();
    loadTickets();
    setupEventListeners();
    startClock();
    renderApp();
  }

  // --- PERSISTÊNCIA DE TEMA ---
  function loadTheme() {
    const savedTheme = localStorage.getItem('sas_pe_theme') || 'dark';
    state.theme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);
  }

  function toggleTheme() {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    state.theme = newTheme;
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('sas_pe_theme', newTheme);
    updateThemeIcons(newTheme);
    renderCharts(); // Re-renderizar gráficos para adaptar cores
  }

  function updateThemeIcons(theme) {
    const sunIcon = document.getElementById('themeIconSun');
    const moonIcon = document.getElementById('themeIconMoon');
    if (theme === 'dark') {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    } else {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    }
  }

  // --- PERSISTÊNCIA DE DADOS (LOCALSTORAGE) ---
  function loadTickets() {
    const stored = localStorage.getItem('sas_pe_tickets');
    if (stored) {
      try {
        state.tickets = JSON.parse(stored);
      } catch (e) {
        state.tickets = INITIAL_TICKETS;
      }
    } else {
      state.tickets = INITIAL_TICKETS;
      saveTickets();
    }
  }

  function saveTickets() {
    localStorage.setItem('sas_pe_tickets', JSON.stringify(state.tickets));
  }

  // --- CONFIGURAÇÃO DE EVENT LISTENERS ---
  function setupEventListeners() {
    // Alternar tema
    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);

    // Navegação por abas
    document.querySelectorAll('.nav-tab').forEach(tabBtn => {
      tabBtn.addEventListener('click', (e) => {
        const targetTab = tabBtn.getAttribute('data-tab');
        switchTab(targetTab);
      });
    });

    // Botões de Abrir Modal Novo Atendimento
    document.getElementById('btnOpenNewTicket').addEventListener('click', () => openModal('modalNewTicket'));
    document.getElementById('btnOpenNewTicketFromDash').addEventListener('click', () => openModal('modalNewTicket'));

    // Fechar modais
    document.querySelectorAll('.btnModalClose').forEach(btn => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal');
        closeModal(modalId);
      });
    });

    // Fechar modal ao clicar na overlay externa
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeModal(overlay.id);
        }
      });
    });

    // Submit do Formulário Novo Atendimento
    document.getElementById('formNewTicket').addEventListener('submit', handleCreateTicket);

    // Submit do Formulário de Atualização de Status
    document.getElementById('formUpdateStatus').addEventListener('submit', handleUpdateStatus);

    // Filtros e Busca da Tabela
    document.getElementById('tableSearchInput').addEventListener('input', (e) => {
      state.filters.search = e.target.value.toLowerCase().trim();
      renderTicketsTable();
    });

    document.getElementById('filterStatus').addEventListener('change', (e) => {
      state.filters.status = e.target.value;
      renderTicketsTable();
    });

    document.getElementById('filterCategory').addEventListener('change', (e) => {
      state.filters.category = e.target.value;
      renderTicketsTable();
    });

    document.getElementById('filterPriority').addEventListener('change', (e) => {
      state.filters.priority = e.target.value;
      renderTicketsTable();
    });

    // Exportar CSV
    document.getElementById('btnExportCSV').addEventListener('click', exportToCSV);

    // Máscaras de Input (CPF e Telefone)
    setupInputMasks();
  }

  // --- NAVEGAÇÃO DE ABAS ---
  function switchTab(tabName) {
    state.activeTab = tabName;

    // Atualizar classe ativa nas abas da sub-nav
    document.querySelectorAll('.nav-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Alternar visibilidade das seções
    document.querySelectorAll('.view-section').forEach(sec => {
      if (sec.id === `view-${tabName}`) {
        sec.classList.add('active');
      } else {
        sec.classList.remove('active');
      }
    });

    renderApp();
  }

  // --- RENDERIZAÇÃO GERAL ---
  function renderApp() {
    updateBadgesAndStats();
    if (state.activeTab === 'dashboard') {
      renderCharts();
      renderCategorySummary();
    } else if (state.activeTab === 'tickets') {
      renderTicketsTable();
    } else if (state.activeTab === 'triage') {
      renderTriageView();
    }
  }

  // --- ATUALIZAÇÃO DE STATS E BADGES ---
  function updateBadgesAndStats() {
    const total = state.tickets.length;
    const pending = state.tickets.filter(t => t.status === 'pending' || t.status === 'triage').length;
    const completed = state.tickets.filter(t => t.status === 'completed').length;
    const priorityHigh = state.tickets.filter(t => t.priority === 'Alta').length;

    // Badges no Header / Nav
    document.getElementById('tabBadgeTotal').textContent = total;
    document.getElementById('tabBadgePending').textContent = pending;

    // Cards do Dashboard
    document.getElementById('statTotalCount').textContent = total;
    document.getElementById('statPendingCount').textContent = pending;
    document.getElementById('statCompletedCount').textContent = completed;
    document.getElementById('statPriorityCount').textContent = priorityHigh;
  }

  // --- TABELA DE ATENDIMENTOS (FILTERING & RENDERING) ---
  function getFilteredTickets() {
    return state.tickets.filter(ticket => {
      // Busca textual (CPF, Nome, Código)
      const matchesSearch = !state.filters.search ||
        ticket.name.toLowerCase().includes(state.filters.search) ||
        ticket.cpf.toLowerCase().includes(state.filters.search) ||
        ticket.code.toLowerCase().includes(state.filters.search) ||
        ticket.city.toLowerCase().includes(state.filters.search);

      // Filtro Status
      const matchesStatus = state.filters.status === 'all' || ticket.status === state.filters.status;

      // Filtro Categoria
      const matchesCategory = state.filters.category === 'all' || ticket.category === state.filters.category;

      // Filtro Prioridade
      const matchesPriority = state.filters.priority === 'all' || ticket.priority === state.filters.priority;

      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });
  }

  function renderTicketsTable() {
    const tbody = document.getElementById('ticketsTableBody');
    const emptyState = document.getElementById('emptyState');
    const filtered = getFilteredTickets();

    tbody.innerHTML = '';

    if (filtered.length === 0) {
      emptyState.style.display = 'flex';
      return;
    } else {
      emptyState.style.display = 'none';
    }

    filtered.forEach(ticket => {
      const tr = document.createElement('tr');

      const statusBadge = getStatusBadgeHTML(ticket.status);
      const priorityBadge = getPriorityBadgeHTML(ticket.priority);

      tr.innerHTML = `
        <td><span class="protocol-code">${ticket.code}</span></td>
        <td>
          <div class="citizen-info">
            <span class="citizen-name">${escapeHTML(ticket.name)}</span>
            <span class="citizen-cpf">CPF: ${escapeHTML(ticket.cpf)}</span>
          </div>
        </td>
        <td>${escapeHTML(ticket.category)}</td>
        <td>${escapeHTML(ticket.city)}</td>
        <td>${priorityBadge}</td>
        <td>${statusBadge}</td>
        <td>${ticket.createdAt}</td>
        <td>
          <div class="action-cell">
            <button class="icon-btn primary" title="Visualizar Detalhes" onclick="window.SAS.viewTicketDetails('${ticket.id}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </button>
            <button class="icon-btn" title="Excluir Protocolo" onclick="window.SAS.deleteTicket('${ticket.id}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </td>
      `;

      tbody.appendChild(tr);
    });
  }

  // --- GERADORES DE BADGES ---
  function getStatusBadgeHTML(status) {
    const labels = {
      pending: 'Pendente',
      triage: 'Em Triagem',
      in_progress: 'Em Atendimento',
      completed: 'Concluído'
    };
    const label = labels[status] || status;
    return `<span class="badge badge-${status}"><span class="badge-dot"></span>${label}</span>`;
  }

  function getPriorityBadgeHTML(priority) {
    const prioLower = priority.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return `<span class="badge badge-priority-${prioLower}">${priority}</span>`;
  }

  // --- CRIAÇÃO DE NOVO ATENDIMENTO ---
  function handleCreateTicket(e) {
    e.preventDefault();

    const name = document.getElementById('inputName').value.trim();
    const cpf = document.getElementById('inputCPF').value.trim();
    const phone = document.getElementById('inputPhone').value.trim();
    const category = document.getElementById('inputCategory').value;
    const priority = document.getElementById('inputPriority').value;
    const city = document.getElementById('inputCity').value;
    const bairro = document.getElementById('inputBairro').value.trim();
    const description = document.getElementById('inputDescription').value.trim();

    if (!name || !cpf || !phone || !category || !description) {
      showToast('Preencha todos os campos obrigatórios.', 'warning');
      return;
    }

    const now = new Date();
    const dateFormatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Gerar código no formato SAS-2026-XXXX
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `SAS-${now.getFullYear()}-${randomNum}`;
    const newId = String(Date.now());

    const newTicket = {
      id: newId,
      code: code,
      name: name,
      cpf: cpf,
      phone: phone,
      category: category,
      priority: priority,
      city: city,
      bairro: bairro || 'Não informado',
      status: 'pending',
      createdAt: dateFormatted,
      description: description,
      history: [
        { date: dateFormatted, user: 'Atendente SAS', text: 'Protocolo de atendimento gerado no sistema.' }
      ]
    };

    state.tickets.unshift(newTicket);
    saveTickets();

    showToast(`Protocolo ${code} gerado com sucesso!`, 'success');
    closeModal('modalNewTicket');
    document.getElementById('formNewTicket').reset();
    renderApp();
  }

  // --- VISUALIZAR DETALHES DE ATENDIMENTO ---
  function viewTicketDetails(ticketId) {
    const ticket = state.tickets.find(t => t.id === ticketId);
    if (!ticket) return;

    document.getElementById('detailProtocolCode').textContent = ticket.code;
    document.getElementById('detailDate').textContent = `Registrado em ${ticket.createdAt}`;
    document.getElementById('detailCitizenName').textContent = ticket.name;
    document.getElementById('detailBadgeStatus').innerHTML = getStatusBadgeHTML(ticket.status);
    document.getElementById('detailCPF').textContent = ticket.cpf;
    document.getElementById('detailPhone').textContent = ticket.phone;
    document.getElementById('detailLocation').textContent = `${ticket.city} (${ticket.bairro})`;
    document.getElementById('detailCategory').textContent = ticket.category;
    document.getElementById('detailDescription').textContent = ticket.description;

    // Configurar form de atualização
    document.getElementById('updateTicketId').value = ticket.id;
    document.getElementById('updateStatusSelect').value = ticket.status;
    document.getElementById('updateNoteText').value = '';

    // Renderizar Timeline de Histórico
    renderTimeline(ticket.history);

    openModal('modalViewTicket');
  }

  function renderTimeline(historyList) {
    const container = document.getElementById('detailTimeline');
    container.innerHTML = '';

    if (!historyList || historyList.length === 0) {
      container.innerHTML = '<p style="font-size: 0.8rem; color: var(--text-muted);">Sem registros anteriores.</p>';
      return;
    }

    historyList.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'timeline-item';
      itemEl.innerHTML = `
        <div class="timeline-marker"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-title">${escapeHTML(item.user)}</span>
            <span>${item.date}</span>
          </div>
          <div class="timeline-body">${escapeHTML(item.text)}</div>
        </div>
      `;
      container.appendChild(itemEl);
    });
  }

  // --- ATUALIZAR STATUS DE ATENDIMENTO ---
  function handleUpdateStatus(e) {
    e.preventDefault();
    const id = document.getElementById('updateTicketId').value;
    const newStatus = document.getElementById('updateStatusSelect').value;
    const noteText = document.getElementById('updateNoteText').value.trim();

    const ticketIndex = state.tickets.findIndex(t => t.id === id);
    if (ticketIndex === -1) return;

    const now = new Date();
    const dateFormatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    state.tickets[ticketIndex].status = newStatus;

    if (noteText) {
      state.tickets[ticketIndex].history.unshift({
        date: dateFormatted,
        user: 'Assistente Social (Sistema)',
        text: `[Alterado para ${getStatusLabel(newStatus)}] ${noteText}`
      });
    } else {
      state.tickets[ticketIndex].history.unshift({
        date: dateFormatted,
        user: 'Assistente Social (Sistema)',
        text: `Status alterado para "${getStatusLabel(newStatus)}".`
      });
    }

    saveTickets();
    showToast('Atendimento atualizado com sucesso!', 'info');
    closeModal('modalViewTicket');
    renderApp();
  }

  function getStatusLabel(status) {
    const map = {
      pending: 'Pendente',
      triage: 'Em Triagem',
      in_progress: 'Em Atendimento',
      completed: 'Concluído'
    };
    return map[status] || status;
  }

  // --- EXCLUIR PROTOCOLO ---
  function deleteTicket(ticketId) {
    if (confirm('Tem certeza de que deseja remover este protocolo de atendimento?')) {
      state.tickets = state.tickets.filter(t => t.id !== ticketId);
      saveTickets();
      showToast('Protocolo removido.', 'danger');
      renderApp();
    }
  }

  // --- VISÃO DE TRIAGEM ---
  function renderTriageView() {
    const container = document.getElementById('triageCardsContainer');
    container.innerHTML = '';

    const pendingOrTriage = state.tickets.filter(t => t.status === 'pending' || t.status === 'triage');

    if (pendingOrTriage.length === 0) {
      container.innerHTML = `
        <div class="card-panel" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
          <h4 style="color: var(--primary); font-size: 1.1rem; margin-bottom: 0.5rem;">Todas as triagens em dia!</h4>
          <p style="color: var(--text-secondary); font-size: 0.85rem;">Não há protocolos pendentes de encaminhamento técnico neste momento.</p>
        </div>
      `;
      return;
    }

    pendingOrTriage.forEach(ticket => {
      const card = document.createElement('div');
      card.className = 'card-panel';
      card.innerHTML = `
        <div class="panel-header" style="margin-bottom: 0.75rem;">
          <span class="protocol-code">${ticket.code}</span>
          ${getPriorityBadgeHTML(ticket.priority)}
        </div>
        <h4 style="font-size: 0.95rem; color: var(--text-primary); margin-bottom: 0.35rem;">${escapeHTML(ticket.name)}</h4>
        <p style="font-size: 0.78rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
          <strong>CPF:</strong> ${ticket.cpf} | <strong>Município:</strong> ${ticket.city}
        </p>
        <p style="font-size: 0.82rem; color: var(--text-secondary); background-color: var(--bg-surface); padding: 0.65rem; border-radius: var(--radius-sm); margin-bottom: 1rem;">
          ${escapeHTML(ticket.description)}
        </p>
        <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
          <button class="btn btn-secondary btn-sm" onclick="window.SAS.viewTicketDetails('${ticket.id}')">Ver Detalhes</button>
          <button class="btn btn-primary btn-sm" onclick="window.SAS.quickTriageForward('${ticket.id}')">Iniciar Atendimento</button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function quickTriageForward(ticketId) {
    const ticket = state.tickets.find(t => t.id === ticketId);
    if (!ticket) return;

    ticket.status = 'in_progress';
    const now = new Date();
    const dateFormatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    ticket.history.unshift({
      date: dateFormatted,
      user: 'Triagem Rápida',
      text: 'Encaminhado para atendimento técnico direto.'
    });

    saveTickets();
    showToast(`Atendimento ${ticket.code} iniciado!`, 'success');
    renderApp();
  }

  // --- RENDERIZADOR DE GRÁFICOS (VANILLA CANVAS API) ---
  function renderCharts() {
    const canvas = document.getElementById('categoryChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth || 400;
    const height = 240;

    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Contar atendimentos por categoria
    const categoriesCount = {};
    state.tickets.forEach(t => {
      categoriesCount[t.category] = (categoriesCount[t.category] || 0) + 1;
    });

    const labels = Object.keys(categoriesCount);
    const data = Object.values(categoriesCount);

    ctx.clearRect(0, 0, width, height);

    if (labels.length === 0) return;

    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];
    const total = data.reduce((a, b) => a + b, 0);

    // Desenhar Gráfico Donut
    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = Math.min(width, height) / 2.4 - 10;
    const innerRadius = outerRadius * 0.6;

    let startAngle = -Math.PI / 2;

    for (let i = 0; i < data.length; i++) {
      const sliceAngle = (data[i] / total) * (2 * Math.PI);
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.arc(centerX, centerY, outerRadius, startAngle, endAngle);
      ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
      ctx.closePath();

      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();

      startAngle = endAngle;
    }

    // Texto Central
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 22px Outfit, sans-serif';
    ctx.fillStyle = state.theme === 'dark' ? '#f9fafb' : '#111827';
    ctx.fillText(total, centerX, centerY - 6);

    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = state.theme === 'dark' ? '#9ca3af' : '#6b7280';
    ctx.fillText('TOTAL', centerX, centerY + 14);
  }

  function renderCategorySummary() {
    const container = document.getElementById('categoryListSummary');
    if (!container) return;

    const categoriesCount = {};
    state.tickets.forEach(t => {
      categoriesCount[t.category] = (categoriesCount[t.category] || 0) + 1;
    });

    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];
    let idx = 0;

    container.innerHTML = '';

    for (const [cat, count] of Object.entries(categoriesCount)) {
      const color = colors[idx % colors.length];
      const item = document.createElement('div');
      item.className = 'category-item';
      item.innerHTML = `
        <div class="category-info">
          <div class="category-dot" style="background-color: ${color}"></div>
          <span>${escapeHTML(cat)}</span>
        </div>
        <span class="category-count">${count} chamados</span>
      `;
      container.appendChild(item);
      idx++;
    }
  }

  // --- EXPORTAR PARA CSV ---
  function exportToCSV() {
    const ticketsToExport = getFilteredTickets();
    if (ticketsToExport.length === 0) {
      showToast('Nenhum dado disponível para exportação.', 'warning');
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "Codigo;Nome;CPF;Telefone;Categoria;Prioridade;Municipio;Status;DataRegistro\n";

    ticketsToExport.forEach(t => {
      const row = [
        t.code,
        `"${t.name.replace(/"/g, '""')}"`,
        t.cpf,
        t.phone,
        `"${t.category}"`,
        t.priority,
        t.city,
        getStatusLabel(t.status),
        t.createdAt
      ].join(";");
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SAS_PE_Relatorio_Atendimentos_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Relatório CSV exportado com sucesso!', 'success');
  }

  // --- MÁSCARAS DE ENTRADA (CPF & TELEFONE) ---
  function setupInputMasks() {
    const cpfInput = document.getElementById('inputCPF');
    const phoneInput = document.getElementById('inputPhone');

    if (cpfInput) {
      cpfInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        if (v.length > 11) v = v.substring(0, 11);
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = v;
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        if (v.length > 11) v = v.substring(0, 11);
        v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
        v = v.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = v;
      });
    }
  }

  // --- MODAIS ---
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('active');
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span>${escapeHTML(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // --- RELÓGIO DIGITAL ---
  function startClock() {
    const clockEl = document.getElementById('clockTime');
    function update() {
      const now = new Date();
      if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString('pt-BR');
      }
    }
    update();
    setInterval(update, 1000);
  }

  // --- UTILS ---
  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&rawgt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // --- GLOBAL EXPORTS PARA EVEN HANDLERS INLINE ---
  window.SAS = {
    viewTicketDetails,
    deleteTicket,
    quickTriageForward
  };

  // Inicializar quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
