import { useState, useEffect } from 'react';
import './App.css';

const API_URL = "http://localhost:5000/solicitacoes"; 

function App() {
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [solicitante, setSolicitante] = useState('');
  const [status, setStatus] = useState('Pendente');
  const [filtro, setFiltro] = useState('Todos');

  useEffect(() => {
    carregarSolicitacoes();
  }, []);

  const carregarSolicitacoes = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const data = await res.json();
        setSolicitacoes(data);
      }
    } catch (error) {
      console.error("Erro ao carregar dados", error);
    }
  };

  const salvarSolicitacao = async (e) => {
    e.preventDefault();
    if (!titulo.trim() || !status.trim()) {
      alert("Título e Status são obrigatórios!");
      return;
    }

    const novaSolicitacao = { titulo, solicitante, status };

    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novaSolicitacao)
    });

    setTitulo('');
    setSolicitante('');
    setStatus('Pendente');
    carregarSolicitacoes();
  };

  const atualizarStatus = async (id, novoStatus) => {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: novoStatus })
    });
    carregarSolicitacoes();
  };

  const solicitacoesFiltradas = solicitacoes.filter(s => filtro === 'Todos' || s.status === filtro);
  
  const pendentes = solicitacoes.filter(s => s.status === 'Pendente').length;
  const concluidas = solicitacoes.filter(s => s.status === 'Concluída').length;
  const total = solicitacoes.length;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Controle de Solicitações</h1>
        </div>
      </header>

      <div className="summary-cards">
        <div className="card">
          <div className="card-info">
            <span>Total</span>
            <h2>{total}</h2>
          </div>
        </div>
        
        <div className="card">
          <div className="card-info">
            <span>Pendentes</span>
            <h2>{pendentes}</h2>
          </div>
        </div>

        <div className="card">
          <div className="card-info">
            <span>Concluídas</span>
            <h2>{concluidas}</h2>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="form-section">
          <h3>Nova solicitação</h3>
          <form onSubmit={salvarSolicitacao}>
            <div className="input-group">
              <label>Título *</label>
              <input type="text" placeholder="Ex: Revisar contrato" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
            </div>
            
            <div className="input-group">
              <label>Solicitante</label>
              <input type="text" placeholder="Nome do solicitante" value={solicitante} onChange={(e) => setSolicitante(e.target.value)} />
            </div>

            <div className="input-group">
              <label>Status *</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Pendente">Pendente</option>
                <option value="Concluída">Concluída</option>
              </select>
            </div>

            <button type="submit" className="btn-salvar">
              + Salvar solicitação
            </button>
          </form>
        </div>

        <div className="table-section">
          <div className="table-header">
            <h3>Solicitações</h3>
            <div className="filter-group">
              <label>Filtrar:</label>
              <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
                <option value="Todos">Todos</option>
                <option value="Pendente">Pendente</option>
                <option value="Concluída">Concluída</option>
              </select>
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título</th>
                  <th>Solicitante</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {solicitacoesFiltradas.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">Nenhuma solicitação encontrada.</td>
                  </tr>
                ) : (
                  solicitacoesFiltradas.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.titulo}</td>
                      <td>{s.solicitante || '-'}</td>
                      <td>
                        <span className={`status-badge ${s.status === 'Pendente' ? 'status-pendente' : 'status-concluida'}`}>
                          {s.status}
                        </span>
                      </td>
                      <td>
                        {s.status === 'Pendente' ? (
                          <button className="btn-acao btn-concluir" onClick={() => atualizarStatus(s.id, 'Concluída')}>Concluir</button>
                        ) : (
                           <button className="btn-acao btn-reabrir" onClick={() => atualizarStatus(s.id, 'Pendente')}>Reabrir</button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;