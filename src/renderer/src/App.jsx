import React, { useState, useEffect } from 'react'
import {
  LayoutDashboard, Users, Car, FileText, Wrench, Package,
  DollarSign, BarChart3, UserCog, Settings, Search, Bell,
  Plus, Trash2, CheckCircle2, AlertTriangle, Printer,
  MessageCircle, X, TrendingUp, TrendingDown, Clock, Star,
  RefreshCw, UserPlus, CarFront, FilePlus2, WrenchIcon
} from 'lucide-react'

export default function App() {
  const [aba, setAba] = useState('Dashboard')
  const [busca, setBusca] = useState('')
  const [osImpressao, setOsImpressao] = useState(null)

  // --- DADOS SALVOS LOCALMENTE ---
  const [clientes, setClientes] = useState(() => {
    const salvo = localStorage.getItem('bw_clientes')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, nome: 'Carlos Silva', telefone: '18999991111', documento: '123.456.789-00', placa: 'ABC-1D23', veiculo: 'Honda Civic', totalGasto: 3450, visitas: 6 },
      { id: 2, nome: 'Mariana Souza', telefone: '18999992222', documento: '234.567.890-11', placa: 'XYZ-9A88', veiculo: 'Toyota Corolla', totalGasto: 2180, visitas: 4 },
      { id: 3, nome: 'Roberto Lima', telefone: '18999993333', documento: '345.678.901-22', placa: 'DEF-4E56', veiculo: 'Fiat Strada', totalGasto: 1640, visitas: 3 }
    ]
  })

  const [ordens, setOrdens] = useState(() => {
    const salvo = localStorage.getItem('bw_ordens')
    return salvo ? JSON.parse(salvo) : [
      { id: 1025, cliente: 'Carlos Silva', telefone: '18999991111', placa: 'ABC-1D23', veiculo: 'Honda Civic', servico: 'Troca de óleo e filtros', pecas: 'Óleo 5W30 + Filtro', valor: 450, status: 'Em andamento', data: 'Início: 15/12 - 14:30' },
      { id: 1024, cliente: 'Mariana Souza', telefone: '18999992222', placa: 'XYZ-9A88', veiculo: 'Toyota Corolla', servico: 'Revisão freios dianteiros', pecas: 'Pastilha Dianteira', valor: 890, status: 'Aguardando peças', data: 'Início: 15/12 - 10:20' },
      { id: 1023, cliente: 'Roberto Lima', telefone: '18999993333', placa: 'DEF-4E56', veiculo: 'Fiat Strada', servico: 'Alinhamento e balanceamento', pecas: 'Nenhuma', valor: 180, status: 'Concluída', data: 'Finalizado: 15/12 - 12:45' }
    ]
  })

  const [estoque, setEstoque] = useState(() => {
    const salvo = localStorage.getItem('bw_estoque')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, peca: 'Pastilha de Freio (Dianteira)', qtd: 2, minimo: 5, preco: 140 },
      { id: 2, peca: 'Óleo de Motor 5W30', qtd: 1, minimo: 6, preco: 65 },
      { id: 3, peca: 'Filtro de Óleo Universal', qtd: 12, minimo: 4, preco: 35 }
    ]
  })

  const [despesas, setDespesas] = useState(() => {
    const salvo = localStorage.getItem('bw_despesas')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, descricao: 'Compra de peças distribuidora', valor: 620, data: '14/12/2026' },
      { id: 2, descricao: 'Conta de Energia Oficina', valor: 380, data: '10/12/2026' }
    ]
  })

  const [agendamentos, setAgendamentos] = useState([
    { id: 1, hora: '14:30', cliente: 'Lucas Mendes', veiculo: 'VW Polo', servico: 'Revisão 40.000 km' },
    { id: 2, hora: '16:00', cliente: 'Fernanda Alves', veiculo: 'Jeep Renegade', servico: 'Troca de bateria' }
  ])

  const [novaOS, setNovaOS] = useState({ cliente: '', telefone: '', placa: '', veiculo: '', servico: '', pecas: '', valor: '' })
  const [novoCliente, setNovoCliente] = useState({ nome: '', telefone: '', documento: '', placa: '', veiculo: '' })
  const [novaPeca, setNovaPeca] = useState({ peca: '', qtd: '', minimo: '', preco: '' })
  const [novaDespesa, setNovaDespesa] = useState({ descricao: '', valor: '' })

  useEffect(() => { localStorage.setItem('bw_clientes', JSON.stringify(clientes)) }, [clientes])
  useEffect(() => { localStorage.setItem('bw_ordens', JSON.stringify(ordens)) }, [ordens])
  useEffect(() => { localStorage.setItem('bw_estoque', JSON.stringify(estoque)) }, [estoque])
  useEffect(() => { localStorage.setItem('bw_despesas', JSON.stringify(despesas)) }, [despesas])

  const adicionarOS = (e) => {
    e.preventDefault()
    if (!novaOS.cliente || !novaOS.placa || !novaOS.veiculo) return
    const novoId = ordens.length > 0 ? Math.max(...ordens.map(o => o.id)) + 1 : 1001
    const agora = new Date()
    const dataFmt = `Início: ${agora.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} - ${agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
    setOrdens([{ id: novoId, ...novaOS, valor: Number(novaOS.valor) || 0, status: 'Em andamento', data: dataFmt }, ...ordens])
    setNovaOS({ cliente: '', telefone: '', placa: '', veiculo: '', servico: '', pecas: '', valor: '' })
  }

  const adicionarCliente = (e) => {
    e.preventDefault()
    if (!novoCliente.nome || !novoCliente.placa) return
    setClientes([{ id: Date.now(), ...novoCliente, totalGasto: 0, visitas: 1 }, ...clientes])
    setNovoCliente({ nome: '', telefone: '', documento: '', placa: '', veiculo: '' })
  }

  const adicionarPeca = (e) => {
    e.preventDefault()
    if (!novaPeca.peca) return
    setEstoque([{ id: Date.now(), peca: novaPeca.peca, qtd: Number(novaPeca.qtd) || 0, minimo: Number(novaPeca.minimo) || 2, preco: Number(novaPeca.preco) || 0 }, ...estoque])
    setNovaPeca({ peca: '', qtd: '', minimo: '', preco: '' })
  }

  const adicionarDespesa = (e) => {
    e.preventDefault()
    if (!novaDespesa.descricao || !novaDespesa.valor) return
    setDespesas([{ id: Date.now(), descricao: novaDespesa.descricao, valor: Number(novaDespesa.valor), data: new Date().toLocaleDateString('pt-BR') }, ...despesas])
    setNovaDespesa({ descricao: '', valor: '' })
  }

  const alternarStatus = (id) => {
    const fluxo = ['Em andamento', 'Aguardando peças', 'Concluída']
    setOrdens(ordens.map(os => {
      if (os.id !== id) return os
      const proximo = fluxo[(fluxo.indexOf(os.status) + 1) % fluxo.length]
      return { ...os, status: proximo }
    }))
  }

  const enviarWhatsApp = (os) => {
    const num = (os.telefone || '').replace(/\D/g, '')
    const texto = `*BW Devs - Gestão Automotiva*%0AOlá *${os.cliente}*! Segue o resumo da sua Ordem de Serviço *#${os.id}*:%0A🚗 *Veículo:* ${os.veiculo} (${os.placa})%0A🔧 *Serviço:* ${os.servico}%0A📦 *Peças:* ${os.pecas || 'Nenhuma'}%0A💰 *Valor Total:* R$ ${Number(os.valor).toFixed(2)}%0A📌 *Status:* ${os.status}`
    window.open(`https://wa.me{num}?text=${texto}`, '_blank')
  }

  const totalEntradas = ordens.reduce((acc, o) => acc + Number(o.valor), 0)
  const totalDespesas = despesas.reduce((acc, d) => acc + Number(d.valor), 0)
  const lucroLiquido = totalEntradas - totalDespesas
  const emAndamento = ordens.filter(o => o.status !== 'Concluída').length
  const estoqueBaixo = estoque.filter(p => p.qtd <= p.minimo)
  const clienteDestaque = clientes[0] || { nome: 'Carlos Silva', veiculo: 'Honda Civic', totalGasto: 3450, visitas: 6 }

  const ordensFiltradas = ordens.filter(o =>
    o.placa.toLowerCase().includes(busca.toLowerCase()) ||
    o.cliente.toLowerCase().includes(busca.toLowerCase()) ||
    o.veiculo.toLowerCase().includes(busca.toLowerCase())
  )

  const clientesFiltrados = clientes.filter(c =>
    c.nome.toLowerCase().includes(busca.toLowerCase()) ||
    c.placa.toLowerCase().includes(busca.toLowerCase()) ||
    c.veiculo.toLowerCase().includes(busca.toLowerCase())
  )

  const menuItens = [
    { nome: 'Dashboard', icone: LayoutDashboard },
    { nome: 'Clientes', icone: Users },
    { nome: 'Veículos', icone: Car },
    { nome: 'Orçamentos', icone: FileText },
    { nome: 'Ordens de Serviço', icone: Wrench },
    { nome: 'Estoque', icone: Package },
    { nome: 'Financeiro', icone: DollarSign },
    { nome: 'Relatórios', icone: BarChart3 },
    { nome: 'Funcionários', icone: UserCog },
    { nome: 'Configurações', icone: Settings },
  ]

  const historicoMeses = [
    { mes: 'Jul', valor: 32000 },
    { mes: 'Ago', valor: 38500 },
    { mes: 'Set', valor: 35000 },
    { mes: 'Out', valor: 41200 },
    { mes: 'Nov', valor: 44900 },
    { mes: 'Dez', valor: 48750 }
  ]
  const maxValorGrafico = 55000

  return (
    <div className="flex h-screen bg-[#090e1a] text-slate-100 overflow-hidden font-sans">
      {/* SIDEBAR IDÊNTICA À FOTO */}
      <aside className="w-60 bg-[#0d1424] border-r border-slate-800/80 flex flex-col justify-between p-3.5 print:hidden">
        <div>
          <div className="flex items-center gap-3 px-2 py-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-extrabold text-base shadow-lg shadow-blue-600/30">
              BW
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight text-white leading-none">BW Devs</h1>
              <span className="text-[11px] text-slate-400">Gestão Automotiva</span>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItens.map(item => {
              const Icone = item.icone
              const ativo = aba === item.nome
              return (
                <button
                  key={item.nome}
                  onClick={() => setAba(item.nome)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${
                    ativo
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <Icone size={16} />
                  {item.nome}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="space-y-2">
          <div className="bg-emerald-950/35 border border-emerald-800/40 rounded-xl p-3">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <CheckCircle2 size={15} />
              <span>Sistema Online</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Última sincronização: Hoje às 16:45</p>
          </div>
          <p className="text-[10px] text-slate-500 text-center">BW Devs © 2026 • v1.0.0</p>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 flex flex-col overflow-hidden print:hidden">
        {/* HEADER */}
        <header className="h-14 bg-[#0d1424]/95 border-b border-slate-800/80 flex items-center justify-between px-6">
          <div className="relative w-80">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar clientes, veículos, OS..."
              className="w-full bg-[#161f33] text-xs text-slate-200 pl-9 pr-4 py-2 rounded-lg border border-slate-700/70 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-5">
            <button className="relative text-slate-400 hover:text-white">
              <Bell size={18} />
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {estoqueBaixo.length + 1}
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">DN</div>
              <div className="text-xs leading-tight">
                <p className="font-semibold text-white">Davi Nogueira</p>
                <p className="text-[11px] text-slate-400">Administrador</p>
              </div>
            </div>
          </div>
        </header>

        {/* CONTEÚDO */}
        <main className="flex-1 overflow-y-auto p-5 space-y-5">
          {aba === 'Dashboard' && (
            <>
              {/* BANNER DE BOAS-VINDAS */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-r from-[#0f172a] via-[#131d33] to-[#1e293b] p-6">
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white">Bem-vindo, Davi!</h2>
                  <p className="text-xs text-slate-400 mt-1">Aqui está um resumo da sua oficina hoje.</p>
                </div>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none">
                  <Wrench size={96} />
                </div>
              </div>

              {/* 4 KPIs COM ÍCONES IGUAIS À FOTO */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#111827] border border-slate-800/90 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Clientes Ativos</p>
                    <p className="text-2xl font-bold mt-1">{245 + clientes.length}</p>
                    <span className="text-[11px] text-emerald-400 font-medium">↑ +12%</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center">
                    <Users size={20} />
                  </div>
                </div>

                <div className="bg-[#111827] border border-slate-800/90 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Serviços em Andamento</p>
                    <p className="text-2xl font-bold mt-1">{10 + emAndamento}</p>
                    <span className="text-[11px] text-emerald-400 font-medium">↑ +1%</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Wrench size={20} />
                  </div>
                </div>

                <div className="bg-[#111827] border border-slate-800/90 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Faturamento do Mês</p>
                    <p className="text-2xl font-bold mt-1">R$ {(47230 + totalEntradas).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    <span className="text-[11px] text-emerald-400 font-medium">↑ +18%</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                    <DollarSign size={20} />
                  </div>
                </div>

                <div className="bg-[#111827] border border-slate-800/90 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Veículos na Oficina</p>
                    <p className="text-2xl font-bold mt-1">{6 + emAndamento}</p>
                    <span className="text-[11px] text-amber-400 font-medium">↑ +2%</span>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center">
                    <Car size={20} />
                  </div>
                </div>
              </div>

              {/* LINHA CENTRAL: GRÁFICO DE FATURAMENTO + ORDENS DE SERVIÇO RECENTES */}
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-5 bg-[#111827] border border-slate-800/90 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm text-white">Faturamento dos Últimos 6 Meses</h3>
                    <span className="text-[11px] text-slate-400">2026</span>
                  </div>
                  <div className="flex items-end justify-between h-44 gap-3 pt-4">
                    {historicoMeses.map((item) => {
                      const altura = Math.round((item.valor / maxValorGrafico) * 100)
                      return (
                        <div key={item.mes} className="flex-1 flex flex-col items-center gap-2">
                          <span className="text-[10px] text-slate-400">R$ {(item.valor / 1000).toFixed(0)}k</span>
                          <div className="w-full bg-slate-800/60 rounded-t-md h-32 flex items-end overflow-hidden">
                            <div style={{ height: `${altura}%` }} className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-md" />
                          </div>
                          <span className="text-xs text-slate-400">{item.mes}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="col-span-7 bg-[#111827] border border-slate-800/90 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm text-white">Ordens de Serviço Recentes</h3>
                    <button onClick={() => setAba('Ordens de Serviço')} className="text-xs text-blue-400 hover:underline">
                      Ver todas / Nova OS
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {ordensFiltradas.slice(0, 4).map(os => (
                      <div key={os.id} className="flex items-center justify-between bg-[#161f33] px-3.5 py-2.5 rounded-lg text-xs">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-blue-400">#{os.id}</span>
                          <div>
                            <p className="font-semibold text-white">{os.veiculo} <span className="text-slate-400 font-normal">({os.placa})</span></p>
                            <p className="text-[11px] text-slate-400">{os.servico}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => alternarStatus(os.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer ${
                            os.status === 'Concluída' ? 'bg-emerald-500/20 text-emerald-400' :
                            os.status === 'Aguardando peças' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {os.status}
                        </button>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-400">{os.data}</span>
                          <button onClick={() => enviarWhatsApp(os)} title="WhatsApp" className="text-emerald-400 hover:text-emerald-300"><MessageCircle size={14} /></button>
                          <button onClick={() => setOsImpressao(os)} title="Imprimir" className="text-slate-400 hover:text-white"><Printer size={14} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* LINHA INFERIOR: PRÓXIMOS ATENDIMENTOS, ESTOQUE BAIXO, CLIENTE DESTAQUE & AÇÕES RÁPIDAS */}
              <div className="grid grid-cols-3 gap-5">
                {/* PRÓXIMOS ATENDIMENTOS */}
                <div className="bg-[#111827] border border-slate-800/90 rounded-xl p-5">
                  <h3 className="font-semibold text-sm text-white mb-3 flex items-center gap-2">
                    <Clock size={16} className="text-blue-400" /> Próximos Atendimentos
                  </h3>
                  <div className="space-y-2.5">
                    {agendamentos.map(ag => (
                      <div key={ag.id} className="flex items-center justify-between bg-[#161f33] p-3 rounded-lg text-xs">
                        <div>
                          <p className="font-semibold text-white">{ag.veiculo} — {ag.cliente}</p>
                          <p className="text-[11px] text-slate-400">{ag.servico}</p>
                        </div>
                        <span className="bg-blue-600/20 text-blue-400 px-2.5 py-1 rounded font-semibold">{ag.hora}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ESTOQUE BAIXO */}
                <div className="bg-[#111827] border border-slate-800/90 rounded-xl p-5">
                  <h3 className="font-semibold text-sm text-white mb-3 flex items-center gap-2">
                    <AlertTriangle size={16} className="text-amber-400" /> Estoque Baixo
                  </h3>
                  <div className="space-y-2.5">
                    {estoqueBaixo.map(item => (
                      <div key={item.id} className="flex items-center justify-between bg-[#161f33] p-3 rounded-lg text-xs">
                        <span className="text-slate-200">{item.peca}</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${item.qtd <= 1 ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>
                          {item.qtd} un.
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CLIENTE EM DESTAQUE + AÇÕES RÁPIDAS */}
                <div className="space-y-4">
                  <div className="bg-[#111827] border border-slate-800/90 rounded-xl p-4">
                    <h3 className="font-semibold text-xs text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                      <Star size={14} className="text-amber-400" /> Cliente em Destaque
                    </h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-white">{clienteDestaque.nome}</p>
                        <p className="text-[11px] text-slate-400">{clienteDestaque.veiculo} • {clienteDestaque.visitas || 6} serviços</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">R$ {(clienteDestaque.totalGasto || 3450).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="bg-[#111827] border border-slate-800/90 rounded-xl p-4">
                    <h3 className="font-semibold text-xs text-slate-400 uppercase mb-3">Ações Rápidas</h3>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button onClick={() => setAba('Clientes')} className="bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white py-2 px-3 rounded-lg flex items-center gap-2 transition">
                        <UserPlus size={14} /> Novo Cliente
                      </button>
                      <button onClick={() => setAba('Veículos')} className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 px-3 rounded-lg flex items-center gap-2 transition">
                        <CarFront size={14} /> Novo Veículo
                      </button>
                      <button onClick={() => setAba('Orçamentos')} className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 px-3 rounded-lg flex items-center gap-2 transition">
                        <FilePlus2 size={14} /> Orçamento
                      </button>
                      <button onClick={() => setAba('Ordens de Serviço')} className="bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white py-2 px-3 rounded-lg flex items-center gap-2 transition">
                        <Plus size={14} /> Nova OS
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TELAS COMPLETAS DAS OUTRAS ABAS */}
          {(aba === 'Ordens de Serviço' || aba === 'Orçamentos') && (
            <div className="space-y-5">
              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <Plus size={18} className="text-blue-400" /> {aba === 'Orçamentos' ? 'Criar Novo Orçamento' : 'Abrir Nova Ordem de Serviço'}
                </h2>
                <form onSubmit={adicionarOS} className="grid grid-cols-4 gap-3">
                  <input placeholder="Placa (ex: ABC-1D23)" value={novaOS.placa} onChange={e => setNovaOS({ ...novaOS, placa: e.target.value.toUpperCase() })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Veículo (ex: Honda Civic)" value={novaOS.veiculo} onChange={e => setNovaOS({ ...novaOS, veiculo: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Nome do Cliente" value={novaOS.cliente} onChange={e => setNovaOS({ ...novaOS, cliente: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="WhatsApp (ex: 18999990000)" value={novaOS.telefone} onChange={e => setNovaOS({ ...novaOS, telefone: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Serviço realizado" value={novaOS.servico} onChange={e => setNovaOS({ ...novaOS, servico: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Peças utilizadas" value={novaOS.pecas} onChange={e => setNovaOS({ ...novaOS, pecas: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Valor Total (R$)" value={novaOS.valor} onChange={e => setNovaOS({ ...novaOS, valor: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Salvar Registro</button>
                </form>
              </div>

              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 space-y-2.5">
                <h2 className="font-semibold text-white mb-3">Lista Completa ({ordensFiltradas.length})</h2>
                {ordensFiltradas.map(os => (
                  <div key={os.id} className="flex items-center justify-between bg-[#161f33] p-3.5 rounded-lg text-sm">
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-blue-400">#{os.id}</span>
                      <span className="bg-slate-800 px-2.5 py-0.5 rounded font-mono text-xs border border-slate-700">{os.placa}</span>
                      <div>
                        <p className="font-semibold text-white">{os.veiculo} — {os.cliente}</p>
                        <p className="text-xs text-slate-400">{os.servico} • Peças: {os.pecas || 'Nenhuma'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-emerald-400">R$ {Number(os.valor).toFixed(2)}</span>
                      <button onClick={() => alternarStatus(os.id)} className={`px-3 py-1 rounded-full text-xs font-medium ${os.status === 'Concluída' ? 'bg-emerald-500/20 text-emerald-400' : os.status === 'Aguardando peças' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>{os.status}</button>
                      <button onClick={() => enviarWhatsApp(os)} className="p-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white rounded-lg"><MessageCircle size={16} /></button>
                      <button onClick={() => setOsImpressao(os)} className="p-1.5 bg-slate-700 text-slate-200 hover:bg-blue-600 rounded-lg"><Printer size={16} /></button>
                      <button onClick={() => setOrdens(ordens.filter(item => item.id !== os.id))} className="text-slate-500 hover:text-red-400 p-1"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(aba === 'Clientes' || aba === 'Veículos') && (
            <div className="space-y-5">
              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4">Cadastrar Cliente e Veículo</h2>
                <form onSubmit={adicionarCliente} className="grid grid-cols-6 gap-3">
                  <input placeholder="Nome Completo" value={novoCliente.nome} onChange={e => setNovoCliente({ ...novoCliente, nome: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="WhatsApp" value={novoCliente.telefone} onChange={e => setNovoCliente({ ...novoCliente, telefone: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="CPF ou CNPJ" value={novoCliente.documento} onChange={e => setNovoCliente({ ...novoCliente, documento: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Placa" value={novoCliente.placa} onChange={e => setNovoCliente({ ...novoCliente, placa: e.target.value.toUpperCase() })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Modelo do Veículo" value={novoCliente.veiculo} onChange={e => setNovoCliente({ ...novoCliente, veiculo: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Cadastrar</button>
                </form>
              </div>

              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 space-y-2.5">
                <h2 className="font-semibold text-white mb-3">Registros Cadastrados ({clientesFiltrados.length})</h2>
                {clientesFiltrados.map(c => (
                  <div key={c.id} className="flex items-center justify-between bg-[#161f33] p-3.5 rounded-lg text-sm">
                    <div className="flex items-center gap-4">
                      <Car size={18} className="text-blue-400" />
                      <div>
                        <p className="font-semibold text-white">{c.nome} <span className="text-xs text-slate-400">({c.documento || 'Sem doc.'})</span></p>
                        <p className="text-xs text-slate-400">Veículo: {c.veiculo} • Placa: <strong className="text-slate-200">{c.placa}</strong> • Tel: {c.telefone}</p>
                      </div>
                    </div>
                    <button onClick={() => setClientes(clientes.filter(item => item.id !== c.id))} className="text-slate-500 hover:text-red-400"><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {aba === 'Estoque' && (
            <div className="space-y-5">
              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4">Cadastrar Nova Peça</h2>
                <form onSubmit={adicionarPeca} className="grid grid-cols-5 gap-3">
                  <input placeholder="Nome da Peça" value={novaPeca.peca} onChange={e => setNovaPeca({ ...novaPeca, peca: e.target.value })} className="col-span-2 bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Qtd Atual" value={novaPeca.qtd} onChange={e => setNovaPeca({ ...novaPeca, qtd: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Qtd Mínima" value={novaPeca.minimo} onChange={e => setNovaPeca({ ...novaPeca, minimo: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Adicionar</button>
                </form>
              </div>

              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 space-y-2.5">
                <h2 className="font-semibold text-white mb-3">Controle de Estoque</h2>
                {estoque.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-[#161f33] p-3 rounded-lg text-sm">
                    <div className="flex items-center gap-2">
                      {item.qtd <= item.minimo && <AlertTriangle size={16} className="text-amber-400" />}
                      <span>{item.peca} <span className="text-xs text-slate-400">(Mín: {item.minimo})</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => setEstoque(estoque.map(p => p.id === item.id && p.qtd > 0 ? { ...p, qtd: p.qtd - 1 } : p))} className="bg-slate-700 px-2.5 py-0.5 rounded">-</button>
                      <span className="font-bold w-8 text-center">{item.qtd}</span>
                      <button onClick={() => setEstoque(estoque.map(p => p.id === item.id ? { ...p, qtd: p.qtd + 1 } : p))} className="bg-slate-700 px-2.5 py-0.5 rounded">+</button>
                      <button onClick={() => setEstoque(estoque.filter(p => p.id !== item.id))} className="text-slate-500 hover:text-red-400 ml-2"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(aba === 'Financeiro' || aba === 'Relatórios') && (
            <div className="space-y-5">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                  <div><p className="text-xs text-slate-400">Total Entradas (OS)</p><p className="text-xl font-bold text-emerald-400">R$ {totalEntradas.toFixed(2)}</p></div>
                  <TrendingUp className="text-emerald-400" />
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                  <div><p className="text-xs text-slate-400">Total Despesas</p><p className="text-xl font-bold text-red-400">R$ {totalDespesas.toFixed(2)}</p></div>
                  <TrendingDown className="text-red-400" />
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                  <div><p className="text-xs text-slate-400">Lucro Líquido</p><p className="text-xl font-bold text-blue-400">R$ {lucroLiquido.toFixed(2)}</p></div>
                  <DollarSign className="text-blue-400" />
                </div>
              </div>

              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4">Lançar Despesa</h2>
                <form onSubmit={adicionarDespesa} className="grid grid-cols-4 gap-3">
                  <input placeholder="Descrição da despesa" value={novaDespesa.descricao} onChange={e => setNovaDespesa({ ...novaDespesa, descricao: e.target.value })} className="col-span-2 bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Valor (R$)" value={novaDespesa.valor} onChange={e => setNovaDespesa({ ...novaDespesa, valor: e.target.value })} className="bg-[#161f33] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Registrar</button>
                </form>
              </div>

              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 space-y-2.5">
                <h2 className="font-semibold text-white mb-3">Histórico de Despesas</h2>
                {despesas.map(d => (
                  <div key={d.id} className="flex items-center justify-between bg-[#161f33] p-3 rounded-lg text-sm">
                    <span>{d.descricao} <span className="text-xs text-slate-400">({d.data})</span></span>
                    <div className="flex items-center gap-3">
                      <span className="text-red-400 font-semibold">- R$ {Number(d.valor).toFixed(2)}</span>
                      <button onClick={() => setDespesas(despesas.filter(item => item.id !== d.id))} className="text-slate-500 hover:text-red-400"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(aba === 'Funcionários' || aba === 'Configurações') && (
            <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="font-bold text-lg text-white">{aba}</h2>
              <p className="text-sm text-slate-400">Oficina: <strong className="text-white">BW Devs - Gestão Automotiva</strong> • Responsável: <strong className="text-white">Davi Nogueira</strong></p>
              <div className="bg-[#161f33] p-4 rounded-lg text-xs text-slate-300 space-y-1">
                <p>• Mecânico Chefe: Davi Nogueira (Administrador)</p>
                <p>• Armazenamento: Banco Local Offline (Ativo)</p>
                <p>• Versão do Aplicativo Desktop: v1.0.0</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL DE IMPRESSÃO / COMPROVANTE */}
      {osImpressao && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 print:bg-white print:p-0">
          <div className="bg-white text-slate-900 w-full max-w-xl rounded-xl p-8 space-y-6 shadow-2xl print:shadow-none print:max-w-full">
            <div className="flex justify-between items-start border-b pb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">BW Devs - Gestão Automotiva</h2>
                <p className="text-xs text-slate-500">Comprovante de Ordem de Serviço • {osImpressao.data}</p>
              </div>
              <span className="text-lg font-bold bg-slate-100 px-3 py-1 rounded">OS #{osImpressao.id}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-lg">
              <div><p className="text-xs text-slate-500">Cliente</p><p className="font-bold">{osImpressao.cliente}</p></div>
              <div><p className="text-xs text-slate-500">Telefone</p><p className="font-bold">{osImpressao.telefone || 'Não informado'}</p></div>
              <div><p className="text-xs text-slate-500">Veículo</p><p className="font-bold">{osImpressao.veiculo}</p></div>
              <div><p className="text-xs text-slate-500">Placa</p><p className="font-bold font-mono">{osImpressao.placa}</p></div>
            </div>
            <div className="space-y-3 text-sm">
              <div><p className="text-xs text-slate-500 font-semibold uppercase">Serviço</p><p className="p-3 border rounded-lg mt-1">{osImpressao.servico}</p></div>
              <div><p className="text-xs text-slate-500 font-semibold uppercase">Peças</p><p className="p-3 border rounded-lg mt-1">{osImpressao.pecas || 'Nenhuma'}</p></div>
            </div>
            <div className="flex justify-between items-center border-t pt-4">
              <span className="text-sm font-medium">Status: <strong>{osImpressao.status}</strong></span>
              <span className="text-xl font-bold text-emerald-700">Total: R$ {Number(osImpressao.valor).toFixed(2)}</span>
            </div>
            <div className="flex justify-end gap-3 pt-2 print:hidden">
              <button onClick={() => setOsImpressao(null)} className="px-4 py-2 rounded-lg border text-sm hover:bg-slate-100 flex items-center gap-1"><X size={16} /> Fechar</button>
              <button onClick={() => window.print()} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 flex items-center gap-2"><Printer size={16} /> Imprimir / PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
