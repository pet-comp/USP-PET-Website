import React, { useState, useEffect } from 'react';
import styles from './Admin.module.css';

// Ícones Vetoriais
const CubeIcon = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);
const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);
const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

// Hook para Persistência no LocalStorage
function useStickyState(defaultValue, key) {
  const [value, setValue] = useState(() => {
    const stickyValue = window.localStorage.getItem(key);
    return stickyValue !== null ? JSON.parse(stickyValue) : defaultValue;
  });
  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

// Helper para gerar avatares com iniciais
const getInitials = (name = '') => name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Estados Persistentes (LocalStorage)
  const [logs, setLogs] = useStickyState([
    { id: 1, texto: 'Painel administrativo inicializado com sucesso.', data: new Date().toLocaleString('pt-BR') }
  ], 'pet_logs');

  const [projetos, setProjetos] = useStickyState([
    { id: 1, nome: 'PET Code', frente: 'Ensino', status: 'Ativo', desc: 'Aulas semanais de lógica de programação e algoritmos avançados.' },
    { id: 2, nome: 'Manual do Calouro', frente: 'Extensão', status: 'Ativo', desc: 'Guia ilustrado completo para recepção dos novos calouros do ICMC.' },
    { id: 3, nome: 'Minicurso React', frente: 'Ensino', status: 'Inativo', desc: 'Minicurso prático sobre desenvolvimento frontend moderno.' }
  ], 'pet_projetos');

  const [membros, setMembros] = useStickyState([
    { id: 1, nome: 'Arthur Silva', frentes: 'Projetos, Ensino', ano: '2022', status: 'Ativo' },
    { id: 2, nome: 'Lorena Souza', frentes: 'Comunicação', ano: '2023', status: 'Ativo' },
    { id: 3, nome: 'Rafael Noventa', frentes: 'Extensão', ano: '2021', status: 'Inativo' }
  ], 'pet_membros');

  const [atividades, setAtividades] = useStickyState([
    { id: 1, nome: 'Minicurso Semcomp', data: '25 OCT', status: 'Ativo', desc: 'Workshop prático durante a Semana de Computação.' },
    { id: 2, nome: 'Reunião Geral Semestral', data: '12 NOV', status: 'Ativo', desc: 'Alocação de frentes e definição de metas.' }
  ], 'pet_atividades');

  const [frentes, setFrentes] = useStickyState([
    { id: 1, nome: 'Ensino', coordenador: 'Arthur Silva', status: 'Ativo' },
    { id: 2, nome: 'Extensão', coordenador: 'Rafael Noventa', status: 'Ativo' },
    { id: 3, nome: 'Comunicação', coordenador: 'Lorena Souza', status: 'Ativo' }
  ], 'pet_frentes');

  const [usuarios, setUsuarios] = useStickyState([
    { id: 1, nome: 'Petrícia Petalas', role: 'Admin', status: 'Ativo' },
    { id: 2, nome: 'Guilherme Editor', role: 'Editor', status: 'Ativo' }
  ], 'pet_usuarios');

  const [fontes, setFontes] = useStickyState([
    { id: 1, nome: 'Planilha Geral de Membros', link: 'docs.google.com/spreadsheets/d/1A2B3C...', status: 'Ativo' },
    { id: 2, nome: 'Planilha de Alocação de Frentes', link: 'docs.google.com/spreadsheets/d/9X8Y7Z...', status: 'Ativo' }
  ], 'pet_fontes');

  const [paginas, setPaginas] = useStickyState([
    { id: 1, nome: 'Página Inicial', rota: '/', ativo: true, obrigatorio: true },
    { id: 2, nome: 'Sobre Nós', rota: '/sobre-nos', ativo: true, obrigatorio: false },
    { id: 3, nome: 'Projetos', rota: '/projetos', ativo: true, obrigatorio: false },
    { id: 4, nome: 'Processo Seletivo', rota: '/processo-seletivo', ativo: false, obrigatorio: false }
  ], 'pet_paginas');

  const [institucional, setInstitucional] = useStickyState({
    email: 'pet@icmc.usp.br', desc: 'Programa de Educação Tutorial da Computação USP São Carlos.', insta: 'https://instagram.com/petcompusp'
  }, 'pet_institucional');

  // Sistema Centralizado de Registro de Logs
  const registerLog = (mensagem) => {
    const novoLog = { id: Date.now(), texto: mensagem, data: new Date().toLocaleString('pt-BR') };
    setLogs(prev => [novoLog, ...prev]);
  };

  // Estado do Modal
  const [modal, setModal] = useState({ isOpen: false, title: '', type: '', editId: null });
  const [formData, setFormData] = useState({});

  const openModal = (title, type, itemToEdit = null) => {
    setModal({ isOpen: true, title, type, editId: itemToEdit ? itemToEdit.id : null });
    setFormData(itemToEdit || { status: 'Ativo' });
  };
  const closeModal = () => { setModal({ isOpen: false, title: '', type: '', editId: null }); setFormData({}); };
  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  // Mapeamento Dinâmico das Entidades para Operações CRUD
  const entityMap = {
    projetos: { state: projetos, setter: setProjetos, name: 'Projeto' },
    membros: { state: membros, setter: setMembros, name: 'Membro' },
    atividades: { state: atividades, setter: setAtividades, name: 'Atividade' },
    frentes: { state: frentes, setter: setFrentes, name: 'Frente' },
    usuarios: { state: usuarios, setter: setUsuarios, name: 'Usuário' },
    fontes: { state: fontes, setter: setFontes, name: 'Fonte de Dados' }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const entity = entityMap[modal.type];
    if (modal.editId) {
      entity.setter(entity.state.map(item => item.id === modal.editId ? { ...formData, id: item.id } : item));
      registerLog(`Petrícia atualizou o(a) ${entity.name}: "${formData.nome}"`);
    } else {
      entity.setter([...entity.state, { ...formData, id: Date.now() }]);
      registerLog(`Petrícia adicionou um(a) novo(a) ${entity.name}: "${formData.nome}"`);
    }
    closeModal();
  };

  const handleRemove = (type, id) => {
    if (!window.confirm('Tem certeza que deseja remover este item?')) return;
    const entity = entityMap[type];
    const itemTarget = entity.state.find(i => i.id === id);
    entity.setter(entity.state.filter(i => i.id !== id));
    registerLog(`Petrícia removeu o(a) ${entity.name}: "${itemTarget?.nome || 'Item'}"`);
  };

  const handleTogglePagina = (id) => {
    setPaginas(paginas.map(p => {
      if (p.id === id) {
        registerLog(`Petrícia ${!p.ativo ? 'ativou' : 'desativou'} a página: "${p.nome}"`);
        return { ...p, ativo: !p.ativo };
      }
      return p;
    }));
  };

  const handleSaveInstitucional = (e) => {
    e.preventDefault();
    registerLog(`Petrícia atualizou as Informações Institucionais do PET.`);
    alert('Informações atualizadas com sucesso!');
  };

  const menuGroups = [
    { title: 'PAINEL', items: [{ id: 'dashboard', label: 'Dashboard' }, { id: 'logs', label: 'Logs' }] },
    { title: 'CONTEÚDO', items: [{ id: 'atividades', label: 'Atividades' }, { id: 'membros', label: 'Membros' }, { id: 'projetos', label: 'Projetos' }, { id: 'frentes', label: 'Frentes' }, { id: 'institucional', label: 'Institucional' }] },
    { title: 'FERRAMENTAS', items: [{ id: 'fontes', label: 'Fontes de Dados' }, { id: 'paginas', label: 'Páginas Ativas' }, { id: 'usuarios', label: 'Usuários' }] }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <div className={styles.welcomeSubtitle}>BEM VINDA, PETRÍCIA PETALAS!</div>
            <h1 className={styles.pageTitle}>Dashboard Administrativo</h1>
            <p className={styles.pageDescription}>Gerencie o conteúdo do site oficial do PET Computação de forma simples e organizada.</p>

            <div className={styles.metricsGrid}>
              {[
                { title: 'Projetos', sub: 'Publicados', val: projetos.filter(p => p.status === 'Ativo').length },
                { title: 'Atividades', sub: 'Anunciadas', val: atividades.length },
                { title: 'Membros', sub: 'Ativos', val: membros.filter(m => m.status === 'Ativo').length },
                { title: 'Frentes', sub: 'Ativas', val: frentes.length }
              ].map(m => (
                <div key={m.title} className={styles.metricCard}>
                  <div className={styles.metricIcon}><CubeIcon size={32} /></div>
                  <span className={styles.metricValue}>{m.val}</span>
                  <div className={styles.metricLabelBox}>
                    <span className={styles.metricTitle}>{m.title}</span>
                    <span className={styles.metricSubtitle}>{m.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.sectionCard}>
              <h3 className={styles.pageTitle} style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Logs Recentes do Sistema</h3>
              <div className={styles.logsFeed}>
                {logs.slice(0, 3).map(log => (
                  <div key={log.id} className={styles.logItem}>
                    <span className={styles.logTime}>{log.data}</span>
                    <span className={styles.logText}>{log.texto}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'projetos': // GRID DE CARDS DE PROJETOS
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Gerenciar Projetos</h2>
              <button className={styles.primaryBtn} onClick={() => openModal('Novo Projeto', 'projetos')}><PlusIcon /> Novo Projeto</button>
            </div>
            <div className={styles.projectsGrid}>
              {projetos.map(p => (
                <div key={p.id} className={styles.projectCard}>
                  <div>
                    <div className={styles.projectCardHeader}>
                      <h3 className={styles.projectTitle}>{p.nome}</h3>
                      <span className={styles.badge}>{p.frente}</span>
                    </div>
                    <p className={styles.projectDesc}>{p.desc}</p>
                  </div>
                  <div className={styles.projectFooter}>
                    <span className={`${styles.statusTag} ${p.status === 'Ativo' ? styles.statusActive : styles.statusSuspended}`}>{p.status}</span>
                    <div className={styles.actionsGroup}>
                      <button className={styles.iconBtn} onClick={() => openModal('Editar Projeto', 'projetos', p)}><EditIcon /></button>
                      <button className={`${styles.iconBtn} ${styles.suspend}`} onClick={() => handleRemove('projetos', p.id)}><TrashIcon /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'membros': // CARDS DE PERFIL DE MEMBROS
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Quadro de Membros</h2>
              <button className={styles.primaryBtn} onClick={() => openModal('Adicionar Membro', 'membros')}><PlusIcon /> Adicionar Membro</button>
            </div>
            <div className={styles.membersGrid}>
              {membros.map(m => (
                <div key={m.id} className={styles.memberCard}>
                  <div className={styles.memberCardActions}>
                    <div className={styles.actionsGroup}>
                      <button className={styles.iconBtn} onClick={() => openModal('Editar Membro', 'membros', m)}><EditIcon /></button>
                      <button className={`${styles.iconBtn} ${styles.suspend}`} onClick={() => handleRemove('membros', m.id)}><TrashIcon /></button>
                    </div>
                  </div>
                  <div className={styles.memberAvatar}>{getInitials(m.nome)}</div>
                  <h3 className={styles.memberName}>{m.nome}</h3>
                  <span className={styles.memberSub}>Ingressou em {m.ano}</span>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '12px' }}>
                    <span className={styles.badge}>{m.frentes}</span>
                  </div>
                  <span className={`${styles.statusTag} ${m.status === 'Ativo' ? styles.statusActive : styles.statusSuspended}`}>{m.status}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'atividades': // TIMELINE DE ATIVIDADES
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Agenda de Atividades</h2>
              <button className={styles.primaryBtn} onClick={() => openModal('Nova Atividade', 'atividades')}><PlusIcon /> Nova Atividade</button>
            </div>
            <div className={styles.timelineList}>
              {atividades.map(a => (
                <div key={a.id} className={styles.timelineCard}>
                  <div className={styles.dateBlock}>{a.data}</div>
                  <div className={styles.activityInfo}>
                    <div className={styles.activityTitle}>{a.nome}</div>
                    <div className={styles.pageDescription} style={{ margin: 0 }}>{a.desc}</div>
                  </div>
                  <span className={`${styles.statusTag} ${a.status === 'Ativo' ? styles.statusActive : styles.statusSuspended}`}>{a.status}</span>
                  <div className={styles.actionsGroup} style={{ marginLeft: '16px' }}>
                    <button className={styles.iconBtn} onClick={() => openModal('Editar Atividade', 'atividades', a)}><EditIcon /></button>
                    <button className={`${styles.iconBtn} ${styles.suspend}`} onClick={() => handleRemove('atividades', a.id)}><TrashIcon /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'frentes': // CARDS DE FRENTES
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Frentes de Atuação</h2>
              <button className={styles.primaryBtn} onClick={() => openModal('Nova Frente', 'frentes')}><PlusIcon /> Nova Frente</button>
            </div>
            <div className={styles.frentesGrid}>
              {frentes.map(f => (
                <div key={f.id} className={styles.frenteCard}>
                  <div>
                    <h3 className={styles.frenteTitle}>{f.nome}</h3>
                    <div className={styles.coordBox}>
                      <div className={styles.coordAvatar}>{getInitials(f.coordenador)}</div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#868e96' }}>Coordenação</div>
                        <div style={{ fontSize: '0.88rem', fontWeight: '700' }}>{f.coordenador}</div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.projectFooter}>
                    <span className={`${styles.statusTag} ${f.status === 'Ativo' ? styles.statusActive : styles.statusSuspended}`}>{f.status}</span>
                    <div className={styles.actionsGroup}>
                      <button className={styles.iconBtn} onClick={() => openModal('Editar Frente', 'frentes', f)}><EditIcon /></button>
                      <button className={`${styles.iconBtn} ${styles.suspend}`} onClick={() => handleRemove('frentes', f.id)}><TrashIcon /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'fontes': // CARTÕES DE CONEXÃO
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Fontes de Dados & Integradores</h2>
              <button className={styles.primaryBtn} onClick={() => openModal('Nova Fonte de Dados', 'fontes')}><PlusIcon /> Adicionar Fonte</button>
            </div>
            <div className={styles.connectionsGrid}>
              {fontes.map(ft => (
                <div key={ft.id} className={styles.connectionCard}>
                  <div>
                    <div className={styles.connectionHeader}>
                      <div className={styles.connectionIcon}>GS</div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '1rem' }}>{ft.nome}</h4>
                        <span className={styles.statusTag + ' ' + styles.statusActive} style={{ fontSize: '0.65rem' }}>Conectado</span>
                      </div>
                    </div>
                    <div className={styles.connectionUrl}>{ft.link}</div>
                  </div>
                  <div className={styles.projectFooter}>
                    <button className={styles.secondaryBtn} onClick={() => registerLog(`Sincronização manual executada para: ${ft.nome}`)}>Sincronizar</button>
                    <div className={styles.actionsGroup}>
                      <button className={styles.iconBtn} onClick={() => openModal('Editar Fonte', 'fontes', ft)}><EditIcon /></button>
                      <button className={`${styles.iconBtn} ${styles.suspend}`} onClick={() => handleRemove('fontes', ft.id)}><TrashIcon /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'paginas': // TOGGLES DE VISIBILIDADE
        return (
          <div className={styles.sectionCard}>
            <h2 className={styles.pageTitle}>Visibilidade de Páginas do Site</h2>
            <p className={styles.pageDescription}>Ative ou desative seções públicas em tempo real.</p>
            <div className={styles.toggleList}>
              {paginas.map(p => (
                <div key={p.id} className={styles.toggleRow}>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{p.nome}</div>
                    <div style={{ fontSize: '0.8rem', color: '#868e96', fontFamily: 'monospace' }}>{p.rota}</div>
                  </div>
                  <label className={styles.toggleSwitch}>
                    <input type="checkbox" checked={p.ativo} onChange={() => handleTogglePagina(p.id)} disabled={p.obrigatorio} />
                    <span className={styles.slider}></span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );

      case 'usuarios': // LISTA DE USUÁRIOS COM ROLES
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Usuários e Permissões</h2>
              <button className={styles.primaryBtn} onClick={() => openModal('Novo Usuário', 'usuarios')}><PlusIcon /> Novo Usuário</button>
            </div>
            <div className={styles.usersList}>
              {usuarios.map(u => (
                <div key={u.id} className={styles.userRow}>
                  <div className={styles.userRowLeft}>
                    <div className={styles.userRowAvatar}>{getInitials(u.nome)}</div>
                    <div>
                      <div style={{ fontWeight: '700' }}>{u.nome}</div>
                      <span className={styles.badge}>{u.role}</span>
                    </div>
                  </div>
                  <div className={styles.actionsGroup}>
                    <button className={styles.iconBtn} onClick={() => openModal('Editar Usuário', 'usuarios', u)}><EditIcon /></button>
                    <button className={`${styles.iconBtn} ${styles.suspend}`} onClick={() => handleRemove('usuarios', u.id)}><TrashIcon /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'institucional': // FORMULÁRIO DE CONFIGURAÇÕES INSTITUCIONAIS
        return (
          <div className={styles.sectionCard}>
            <h2 className={styles.pageTitle}>Informações Institucionais</h2>
            <form onSubmit={handleSaveInstitucional} style={{ maxWidth: '600px' }}>
              <div className={styles.formGroup}>
                <label>E-mail Oficial</label>
                <input type="email" value={institucional.email} onChange={(e) => setInstitucional({ ...institucional, email: e.target.value })} className={styles.formInput} required />
              </div>
              <div className={styles.formGroup}>
                <label>Link do Instagram</label>
                <input type="url" value={institucional.insta} onChange={(e) => setInstitucional({ ...institucional, insta: e.target.value })} className={styles.formInput} required />
              </div>
              <div className={styles.formGroup}>
                <label>Descrição do Grupo (Exibida no Rodapé / Sobre Nós)</label>
                <textarea value={institucional.desc} onChange={(e) => setInstitucional({ ...institucional, desc: e.target.value })} className={styles.formTextarea} required></textarea>
              </div>
              <button type="submit" className={styles.primaryBtn} style={{ marginTop: '12px' }}>Salvar Alterações</button>
            </form>
          </div>
        );

      case 'logs': // FEED DE LOGS DO SISTEMA
        return (
          <div className={styles.sectionCard}>
            <div className={styles.actionHeader}>
              <h2 className={styles.pageTitle} style={{ margin: 0 }}>Histórico de Logs de Auditoria</h2>
              <button className={styles.secondaryBtn} onClick={() => { if (window.confirm('Deseja limpar todo o histórico de logs?')) setLogs([]); }}>Limpar Histórico</button>
            </div>
            <div className={styles.logsFeed}>
              {logs.map(log => (
                <div key={log.id} className={styles.logItem}>
                  <span className={styles.logTime}>{log.data}</span>
                  <span className={styles.logText}>{log.texto}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.adminContainer}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.brand}>
            <CubeIcon size={30} color="#ffffff" />
            <div className={styles.brandText}>
              <span className={styles.brandName}>pet</span>
              <span className={styles.brandSub}>computação</span>
            </div>
          </div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.userProfile}>
            <div className={styles.avatar}>PP</div>
            <div className={styles.userInfo}>
              <span className={styles.userName}>Petrícia Petalas</span>
              <span className={styles.userRole}>Administrador(a)</span>
            </div>
          </div>
        </div>
      </header>

      <div className={styles.bodyLayout}>
        <aside className={styles.sidebar}>
          {menuGroups.map((group, groupIdx) => (
            <div key={groupIdx} className={styles.navGroup}>
              <span className={styles.groupTitle}>{group.title}</span>
              {group.items.map(item => (
                <button
                  key={item.id}
                  className={`${styles.navItem} ${activeTab === item.id ? styles.navItemActive : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className={styles.navIcon}>
                    <CubeIcon size={18} color={activeTab === item.id ? '#0b6832' : '#6c757d'} />
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <main className={styles.mainContent}>
          {renderContent()}
        </main>
      </div>

      {/* MODAL DINÂMICO DE CRIAÇÃO E EDIÇÃO */}
      {modal.isOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>{modal.title}</h3>
              <button className={styles.closeBtn} onClick={closeModal}>&times;</button>
            </div>
            <div className={styles.modalBody}>
              <form id="admin-modal-form" onSubmit={handleSave}>
                <div className={styles.formGroup}>
                  <label>Nome / Título</label>
                  <input type="text" name="nome" value={formData.nome || ''} onChange={handleChange} className={styles.formInput} required autoFocus />
                </div>

                {modal.type === 'projetos' && (
                  <>
                    <div className={styles.formGroup}>
                      <label>Frente de Atuação</label>
                      <input type="text" name="frente" value={formData.frente || ''} onChange={handleChange} className={styles.formInput} required />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Descrição Curta</label>
                      <textarea name="desc" value={formData.desc || ''} onChange={handleChange} className={styles.formTextarea} required></textarea>
                    </div>
                  </>
                )}

                {modal.type === 'membros' && (
                  <>
                    <div className={styles.formGroup}>
                      <label>Frentes</label>
                      <input type="text" name="frentes" value={formData.frentes || ''} onChange={handleChange} className={styles.formInput} placeholder="Ex: Ensino, Projetos" required />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Ano de Entrada</label>
                      <input type="number" name="ano" value={formData.ano || ''} onChange={handleChange} className={styles.formInput} required />
                    </div>
                  </>
                )}

                {modal.type === 'atividades' && (
                  <>
                    <div className={styles.formGroup}>
                      <label>Selo de Data (Ex: 25 OCT)</label>
                      <input type="text" name="data" value={formData.data || ''} onChange={handleChange} className={styles.formInput} required />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Descrição</label>
                      <textarea name="desc" value={formData.desc || ''} onChange={handleChange} className={styles.formTextarea} required></textarea>
                    </div>
                  </>
                )}

                {modal.type === 'frentes' && (
                  <div className={styles.formGroup}>
                    <label>Coordenador(a)</label>
                    <input type="text" name="coordenador" value={formData.coordenador || ''} onChange={handleChange} className={styles.formInput} required />
                  </div>
                )}

                {modal.type === 'usuarios' && (
                  <div className={styles.formGroup}>
                    <label>Função / Permissão</label>
                    <select name="role" value={formData.role || 'Editor'} onChange={handleChange} className={styles.formSelect}>
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Visualizador">Visualizador</option>
                    </select>
                  </div>
                )}

                {modal.type === 'fontes' && (
                  <div className={styles.formGroup}>
                    <label>Link da Planilha (URL)</label>
                    <input type="text" name="link" value={formData.link || ''} onChange={handleChange} className={styles.formInput} required />
                  </div>
                )}

                <div className={styles.formGroup}>
                  <label>Status</label>
                  <select name="status" value={formData.status || 'Ativo'} onChange={handleChange} className={styles.formSelect}>
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>
              </form>
            </div>
            <div className={styles.modalFooter}>
              <button type="button" className={styles.secondaryBtn} onClick={closeModal}>Cancelar</button>
              <button type="submit" form="admin-modal-form" className={styles.primaryBtn}>Salvar Registro</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}