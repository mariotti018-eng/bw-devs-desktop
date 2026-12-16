import React, { useState, useEffect } from 'react'
import {
  LayoutDashboard, Wrench, Package, Search, Plus, Trash2, CheckCircle2, AlertTriangle, Printer
} from 'lucide-react'

export default function App() {
  const [aba, setAba] = useState('Dashboard')
  const [busca, setBusca] = useState('')

  const [ordens, setOrdens] = useState(() => {
    const salvo = localStorage.getItem('bw_ordens')
    return salvo ? JSON.parse(salvo) : [
      { id: 1025, cliente: 'Carlos Silva', placa: 'ABC-1D23', veiculo: 'Honda Civic', servico: 'Troca de óleo e filtros', valor: 450, status: 'Em andamento' },
      { id: 1024, cliente: 'Mariana Souza', placa: 'XYZ-9A88', veiculo: 'Toyota Corolla', servico: 'Revisão freios dianteiros', valor: 890, status: 'Aguardando peças' },
      { id: 1023, cliente: 'Roberto Lima', placa: 'DEF-4E56', veiculo: 'Fiat Strada', servico: 'Alinhamento e balanceamento', valor: 180, status: 'Concluída' }
    ]
  })

  const [estoque, setEstoque] = useState(() => {
    const salvo = localStorage.getItem('bw_estoque')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, peca: 'Pastilha de Freio Dianteira', qtd: 2, minimo: 5, preco: 140 },
      { id: 2, peca: 'Óleo de Motor 5W30 Sintético', qtd: 1, minimo: 6, preco: 65 },
      { id: 3, peca: 'Filtro de Óleo Universal', qtd: 12, minimo: 4, preco: 35 }
    ]
  })

  const [novaOS, setNovaOS] = useState({ cliente: '', placa: '', veiculo: '', servico: '', valor: '' })

  useEffect(() => { localStorage.setItem('bw_ordens', JSON.stringify(ordens)) }, [ordens])
  useEffect(() => { localStorage.setItem('bw_estoque', JSON.stringify(estoque)) }, [estoque])

  const adicionarOS = (e) => {
    e.preventDefault()
    if (!novaOS.cliente || !novaOS.placa || !novaOS.veiculo) return
    const novoId = ordens.length > 0 ? Math.max(...ordens.map(o => o.id)) + 1 : 1001
    setOrdens([{ id: novoId, ...novaOS, valor: Number(novaOS.valor) || 0, status: 'Em andamento' }, ...ordens])
    setNovaOS({ cliente: '', placa: '', veiculo: '', servico: '', valor: '' })
  }

  const alternarStatus = (id) => {
    const fluxo = ['Em andamento', 'Aguardando peças', 'Concluída']
    setOrdens(ordens.map(os => {
      if (os.id !== id) return os
      const proximo = fluxo[(fluxo.indexOf(os.status) + 1) % fluxo.length]
      return { ...os, status: proximo }
    }))
  }

  const faturamento = ordens.reduce((acc, o) => acc + Number(o.valor), 0)
  const emAndamento = ordens.filter(o => o.status !== 'Concluída').length
  const estoqueBaixo = estoque.filter(p => p.qtd <= p.minimo)

  const ordensFiltradas = ordens.filter(o =>
    o.placa.toLowerCase().includes(busca.toLowerCase()) ||
    o.cliente.toLowerCase().includes(busca.toLowerCase()) ||
    o.veiculo.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="flex h-screen bg-[#0b1120] text-slate-100 overflow-hidden">
      <aside className="w-64 bg-[#0f172a] border-r border-slate-800 flex flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-3 px-2 py-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg">BW</div>
            <div>
              <h1 className="font-bold text-lg leading-none">BW Devs</h1>
              <span className="text-xs text-slate-400">Gestão Automotiva</span>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { nome: 'Dashboard', icone: LayoutDashboard },
              { nome: 'Ordens de Serviço', icone: Wrench },
              { nome: 'Estoque', icone: Package },
            ].map(item => {
              const Icone = item.icone
              return (
                <button
                  key={item.nome}
                  onClick={() => setAba(item.nome)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                    aba === item.nome ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icone size={18} />
                  {item.nome}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-800/50 rounded-xl p-3">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 size={16} />
            <span>Sistema Offline Ativo</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Dados salvos localmente no PC</p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between px-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por placa, cliente ou veículo..."
              className="w-full bg-[#1e293b] text-sm text-white pl-10 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">BW</div>
            <div className="text-xs">
              <p className="font-semibold">Oficina Mecânica</p>
              <p className="text-slate-400">Administrador</p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl">
              <p className="text-xs text-slate-400">Veículos / OS em Aberto</p>
              <p className="text-2xl font-bold mt-1">{emAndamento}</p>
            </div>
            <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl">
              <p className="text-xs text-slate-400">Faturamento Registrado</p>
              <p className="text-2xl font-bold mt-1 text-emerald-400">R$ {faturamento.toFixed(2)}</p>
            </div>
            <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl">
              <p className="text-xs text-slate-400">Alertas de Estoque Baixo</p>
              <p className="text-2xl font-bold mt-1 text-amber-400">{estoqueBaixo.length} itens</p>
            </div>
          </div>

          {(aba === 'Dashboard' || aba === 'Ordens de Serviço') && (
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
              <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                <Plus size={18} className="text-blue-400" /> Abrir Nova Ordem de Serviço
              </h2>
              <form onSubmit={adicionarOS} className="grid grid-cols-6 gap-3">
                <input
                  placeholder="Placa (ex: ABC-1D23)"
                  value={novaOS.placa}
                  onChange={e => setNovaOS({ ...novaOS, placa: e.target.value.toUpperCase() })}
                  className="bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                />
                <input
                  placeholder="Veículo (ex: Gol 1.6)"
                  value={novaOS.veiculo}
                  onChange={e => setNovaOS({ ...novaOS, veiculo: e.target.value })}
                  className="bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                />
                <input
                  placeholder="Nome do Cliente"
                  value={novaOS.cliente}
                  onChange={e => setNovaOS({ ...novaOS, cliente: e.target.value })}
                  className="bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                />
                <input
                  placeholder="Serviço a realizar"
                  value={novaOS.servico}
                  onChange={e => setNovaOS({ ...novaOS, servico: e.target.value })}
                  className="bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Valor (R$)"
                  value={novaOS.valor}
                  onChange={e => setNovaOS({ ...novaOS, valor: e.target.value })}
                  className="bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">
                  Salvar OS
                </button>
              </form>
            </div>
          )}

          {(aba === 'Dashboard' || aba === 'Ordens de Serviço') && (
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
              <h2 className="font-semibold text-white mb-4">Ordens de Serviço (Clique no status para alterar)</h2>
              <div className="space-y-2.5">
                {ordensFiltradas.map(os => (
                  <div key={os.id} className="flex items-center justify-between bg-[#1e293b]/60 p-3.5 rounded-lg text-sm">
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-blue-400">#{os.id}</span>
                      <span className="bg-slate-800 px-2.5 py-0.5 rounded font-mono text-xs border border-slate-700">{os.placa}</span>
                      <div>
                        <p className="font-semibold text-white">{os.veiculo} — {os.cliente}</p>
                        <p className="text-xs text-slate-400">{os.servico}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-emerald-400">R$ {Number(os.valor).toFixed(2)}</span>
                      <button
                        onClick={() => alternarStatus(os.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
                          os.status === 'Concluída' ? 'bg-emerald-500/20 text-emerald-400' :
                          os.status === 'Aguardando peças' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {os.status}
                      </button>
                      <button onClick={() => window.print()} title="Imprimir OS" className="text-slate-400 hover:text-white">
                        <Printer size={16} />
                      </button>
                      <button onClick={() => setOrdens(ordens.filter(item => item.id !== os.id))} className="text-slate-500 hover:text-red-400">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(aba === 'Dashboard' || aba === 'Estoque') && (
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
              <h2 className="font-semibold text-white mb-4">Controle de Estoque</h2>
              <div className="space-y-2.5">
                {estoque.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-[#1e293b]/60 p-3 rounded-lg text-sm">
                    <div className="flex items-center gap-2">
                      {item.qtd <= item.minimo && <AlertTriangle size={16} className="text-amber-400" />}
                      <span>{item.peca}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">R$ {item.preco.toFixed(2)}</span>
                      <button
                        onClick={() => setEstoque(estoque.map(p => p.id === item.id && p.qtd > 0 ? { ...p, qtd: p.qtd - 1 } : p))}
                        className="bg-slate-700 px-2.5 py-0.5 rounded hover:bg-slate-600"
                      >-</button>
                      <span className="font-bold w-8 text-center">{item.qtd}</span>
                      <button
                        onClick={() => setEstoque(estoque.map(p => p.id === item.id ? { ...p, qtd: p.qtd + 1 } : p))}
                        className="bg-slate-700 px-2.5 py-0.5 rounded hover:bg-slate-600"
                      >+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
