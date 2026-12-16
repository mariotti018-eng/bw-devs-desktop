import React, { useState, useEffect } from 'react'
import {
  LayoutDashboard, Users, Car, FileText, Wrench, Package,
  DollarSign, BarChart3, UserCog, Settings, Search, Bell,
  Plus, Trash2, CheckCircle2, AlertTriangle, Printer,
  MessageCircle, X, Clock, Star, RefreshCw, UserPlus,
  CarFront, FilePlus2, Zap, ShieldCheck, Download, ChevronDown
} from 'lucide-react'

export default function App() {
  const [aba, setAba] = useState('Dashboard')
  const [busca, setBusca] = useState('')
  const [osImpressao, setOsImpressao] = useState(null)
  const [menuNotifAberto, setMenuNotifAberto] = useState(false)
  const [menuPerfilAberto, setMenuPerfilAberto] = useState(false)

  const [clientes, setClientes] = useState(() => {
    const salvo = localStorage.getItem('bw_clientes')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, nome: 'João Silva Santos', telefone: '(18) 99777-6655', documento: '123.456.789-00', placa: 'ABC-1D23', veiculo: 'Honda Civic', totalGasto: 8750, visitas: 12, desde: '12/03/2023' },
      { id: 2, nome: 'Mariana Souza', telefone: '(18) 99888-2211', documento: '234.567.890-11', placa: 'XYZ-9A88', veiculo: 'Toyota Corolla', totalGasto: 2180, visitas: 4, desde: '10/08/2024' },
      { id: 3, nome: 'Roberto Lima', telefone: '(18) 99666-3344', documento: '345.678.901-22', placa: 'DEF-4E56', veiculo: 'Fiat Strada', totalGasto: 1640, visitas: 3, desde: '05/01/2025' }
    ]
  })

  const [ordens, setOrdens] = useState(() => {
    const salvo = localStorage.getItem('bw_ordens')
    return salvo ? JSON.parse(salvo) : [
      { id: 1025, cliente: 'João Silva Santos', telefone: '18997776655', placa: 'ABC-1D23', veiculo: 'Honda Civic', servico: 'Revisão completa e óleo', pecas: 'Óleo 5W30 + Filtro', valor: 450, status: 'Em andamento', data: 'Início: 15/12 - 14:30' },
      { id: 1024, cliente: 'Mariana Souza', telefone: '18998882211', placa: 'XYZ-9A88', veiculo: 'Toyota Corolla', servico: 'Troca de pastilhas', pecas: 'Pastilha Dianteira', valor: 890, status: 'Aguardando peças', data: 'Início: 15/12 - 10:20' },
      { id: 1023, cliente: 'Roberto Lima', telefone: '18996663344', placa: 'DEF-4E56', veiculo: 'Fiat Strada', servico: 'Alinhamento 3D', pecas: 'Nenhuma', valor: 180, status: 'Concluída', data: 'Finalizado: 15/12 - 12:45' },
      { id: 1022, cliente: 'Lucas Mendes', telefone: '18995554433', placa: 'GHI-7J89', veiculo: 'VW Polo', servico: 'Diagnóstico injeção', pecas: 'Velas de Ignição', valor: 320, status: 'Em andamento', data: 'Início: 15/12 - 09:10' },
      { id: 1021, cliente: 'Fernanda Alves', telefone: '18994441122', placa: 'JKL-2M34', veiculo: 'Chevrolet Onix', servico: 'Troca de óleo e filtro', pecas: 'Óleo 5W30', valor: 260, status: 'Concluída', data: 'Finalizado: 14/12 - 17:20' }
    ]
  })

  const [estoque, setEstoque] = useState(() => {
    const salvo = localStorage.getItem('bw_estoque')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, peca: 'Pastilha de Freio (Dianteira)', qtd: 2, minimo: 5, preco: 140 },
      { id: 2, peca: 'Óleo de Motor 5W30', qtd: 1, minimo: 6, preco: 65 },
      { id: 3, peca: 'Filtro de Óleo', qtd: 3, minimo: 5, preco: 35 },
      { id: 4, peca: 'Velas de Ignição', qtd: 1, minimo: 4, preco: 95 }
    ]
  })

  const [despesas, setDespesas] = useState(() => {
    const salvo = localStorage.getItem('bw_despesas')
    return salvo ? JSON.parse(salvo) : [
      { id: 1, descricao: 'Compra de peças distribuidora', valor: 620, data: '14/12/2026' },
      { id: 2, descricao: 'Conta de Energia Oficina', valor: 380, data: '10/12/2026' }
    ]
  })

  const agendamentos = [
    { id: 1, hora: 'Hoje às 17:00', servico: 'Troca de óleo', veiculo: 'Chevrolet Onix', status: 'Confirmado' },
    { id: 2, hora: 'Amanhã às 08:30', servico: 'Revisão', veiculo: 'Ford Ka', status: 'Confirmado' },
    { id: 3, hora: 'Amanhã às 10:00', servico: 'Freios', veiculo: 'Hyundai HB20', status: 'Confirmado' },
    { id: 4, hora: '17/12 às 14:00', servico: 'Alinhamento', veiculo: 'Toyota Corolla', status: 'Agendado' }
  ]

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
    setClientes([{ id: Date.now(), ...novoCliente, totalGasto: 0, visitas: 1, desde: new Date().toLocaleDateString('pt-BR') }, ...clientes])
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
    const texto = `*BWD - Bossoni Auto Center*%0AOlá *${os.cliente}*! Segue o resumo da sua Ordem de Serviço *#${os.id}*:%0A🚗 *Veículo:* ${os.veiculo} (${os.placa})%0A🔧 *Serviço:* ${os.servico}%0A📦 *Peças:* ${os.pecas || 'Nenhuma'}%0A💰 *Valor Total:* R$ ${Number(os.valor).toFixed(2)}%0A📌 *Status:* ${os.status}`
    window.open(`https://wa.me{num}?text=${texto}`, "_blank", "noopener,noreferrer")
  }

  const baixarBackup = () => {
    const dados = { clientes, ordens, estoque, despesas, exportadoEm: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `backup-bwd-bossoni-${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.json`
    a.click()
    setMenuPerfilAberto(false)
  }

  const totalEntradas = ordens.reduce((acc, o) => acc + Number(o.valor), 0)
  const totalDespesas = despesas.reduce((acc, d) => acc + Number(d.valor), 0)
  const lucroLiquido = totalEntradas - totalDespesas
  const emAndamento = ordens.filter(o => o.status !== 'Concluída').length
  const estoqueBaixo = estoque.filter(p => p.qtd <= p.minimo)
  const clienteDestaque = clientes[0] || { nome: "Sem clientes", telefone: "", desde: "Hoje", visitas: 0, totalGasto: 0 }
  const totalAlertas = estoqueBaixo.length + ordens.filter(o => o.status === 'Aguardando peças').length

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
    { mes: 'Jul', valor: 32400 },
    { mes: 'Ago', valor: 35700 },
    { mes: 'Set', valor: 37100 },
    { mes: 'Out', valor: 40200 },
    { mes: 'Nov', valor: 42800 },
    { mes: 'Dez', valor: 48750 }
  ]

  return (
    <div className="flex h-screen bg-[#080d18] text-slate-100 overflow-hidden font-sans select-none">
      {/* SIDEBAR COM LOGO SILHUETA + BOSSONI AUTO CENTER */}
      <aside className="w-60 bg-[#0c1322] border-r border-slate-800/80 flex flex-col justify-between p-3.5 print:hidden">
        <div>
          <div className="flex flex-col items-center py-2.5 mb-3 border-b border-slate-800/60">
            <svg viewBox="0 0 220 52" className="w-44 h-10 mb-0.5">
              <path d="M 38 34 Q 112 2 186 42" fill="none" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M 16 44 Q 22 31 52 30 L 88 29 Q 106 16 132 21 Q 152 25 168 36 L 154 36 Q 142 27 124 26 Q 108 25 98 33 L 146 37 L 146 40 L 84 38 Q 52 36 22 45 Z" fill="#e2e8f0" />
              <path d="M 162 39 L 175 41 L 166 34 Z" fill="#3b82f6" />
            </svg>

            <div className="flex items-center gap-1.5 leading-none tracking-tight italic">
              <span className="font-black text-2xl bg-gradient-to-b from-blue-400 to-blue-600 bg-clip-text text-transparent">
                BW
              </span>
              <span className="font-black text-2xl bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
                Devs
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1.5 w-full justify-center">
              <span className="h-[1px] w-3 bg-slate-500"></span>
              <span className="text-[11px] font-semibold text-slate-200 tracking-wide">
                Bossoni Auto Center
              </span>
              <span className="h-[1px] w-3 bg-slate-500"></span>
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
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md shadow-blue-600/25'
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
          <div className="bg-emerald-950/35 border border-emerald-700/40 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 size={15} />
              </div>
              <div>
                <p className="text-emerald-400 text-xs font-semibold leading-none">Sistema Online</p>
                <p className="text-[10px] text-slate-400 mt-1">Última sincronização:<br />Hoje às 16:45</p>
              </div>
            </div>
            <RefreshCw size={13} className="text-slate-400" />
          </div>
          <p className="text-[10px] text-slate-500 text-center">v1.0.0 | BWD • Bossoni Auto Center</p>
        </div>
      </aside>

      {/* CONTEÚDO */}
      <div className="flex-1 flex flex-col overflow-hidden print:hidden">
        <header className="h-14 bg-[#0c1322]/95 border-b border-slate-800/80 flex items-center justify-between px-6 relative z-30">
          <div className="relative w-80">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar clientes, veículos, OS..."
              className="w-full bg-[#151e32] text-xs text-slate-200 pl-9 pr-4 py-2 rounded-lg border border-slate-700/70 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => { setMenuNotifAberto(!menuNotifAberto); setMenuPerfilAberto(false) }}
                className="relative p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"
              >
                <Bell size={18} />
                {totalAlertas > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {totalAlertas}
                  </span>
                )}
              </button>

              {menuNotifAberto && (
                <div className="absolute right-0 mt-2 w-80 bg-[#101726] border border-slate-700 rounded-xl shadow-2xl p-3 space-y-2 z-50">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-white">Notificações ({totalAlertas})</span>
                    <button onClick={() => setMenuNotifAberto(false)} className="text-slate-400 hover:text-white"><X size={14} /></button>
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {estoqueBaixo.map(p => (
                      <div key={p.id} onClick={() => { setAba('Estoque'); setMenuNotifAberto(false) }} className="bg-[#151e32] hover:bg-slate-800 p-2.5 rounded-lg text-xs cursor-pointer flex items-center gap-2.5">
                        <AlertTriangle size={15} className="text-amber-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-slate-200">Estoque baixo: {p.peca}</p>
                          <p className="text-[11px] text-slate-400">Restam apenas {p.qtd} unidades</p>
                        </div>
                      </div>
                    ))}
                    {ordens.filter(o => o.status === 'Aguardando peças').map(os => (
                      <div key={os.id} onClick={() => { setAba('Ordens de Serviço'); setMenuNotifAberto(false) }} className="bg-[#151e32] hover:bg-slate-800 p-2.5 rounded-lg text-xs cursor-pointer flex items-center gap-2.5">
                        <Wrench size={15} className="text-blue-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-slate-200">OS #{os.id} aguardando peças</p>
                          <p className="text-[11px] text-slate-400">{os.veiculo} ({os.placa})</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => { setMenuPerfilAberto(!menuPerfilAberto); setMenuNotifAberto(false) }}
                className="flex items-center gap-2.5 hover:bg-slate-800/70 px-2.5 py-1.5 rounded-lg transition"
              >
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">DN</div>
                <div className="text-xs text-left leading-tight">
                  <p className="font-semibold text-white">Davi Nogueira</p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">Administrador <ChevronDown size={11} /></p>
                </div>
              </button>

              {menuPerfilAberto && (
                <div className="absolute right-0 mt-2 w-56 bg-[#101726] border border-slate-700 rounded-xl shadow-2xl p-2 space-y-1 z-50 text-xs">
                  <button onClick={() => { setAba('Configurações'); setMenuPerfilAberto(false) }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-200">
                    <Settings size={14} className="text-blue-400" /> Configurações da Oficina
                  </button>
                  <button onClick={() => { setAba('Funcionários'); setMenuPerfilAberto(false) }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-200">
                    <UserCog size={14} className="text-blue-400" /> Equipe e Mecânicos
                  </button>
                  <button onClick={baixarBackup} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-800 text-emerald-400 font-medium">
                    <Download size={14} /> Baixar Backup (.json)
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-5 space-y-4">
          {aba === 'Dashboard' && (
            <>
              {/* BANNER COM SUA IMAGEM REAL DO AUDI NA OFICINA */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1424] p-7 flex items-center justify-between min-h-[120px]">
                <img
                  src="./banner-audi.png.webp"
                  alt="Bossoni Auto Center"
                  className="absolute inset-0 w-full h-full object-cover object-right opacity-90"
                />
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white drop-shadow">Bem-vindo, Davi!</h2>
                  <p className="text-xs text-slate-300 mt-1 drop-shadow">Aqui está um resumo da <strong className="text-white">Bossoni Auto Center</strong> hoje.</p>
                </div>
              </div>

              {/* 4 KPIS COLORIDOS */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-[#12223d] to-[#0f172a] border border-blue-800/40 p-4 rounded-xl flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center"><Users size={22} /></div>
                  <div>
                    <p className="text-xs text-slate-300">Clientes Ativos</p>
                    <p className="text-2xl font-bold leading-tight">{245 + clientes.length}</p>
                    <span className="text-[11px] text-emerald-400 font-semibold">↑ +12%</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#112925] to-[#0f172a] border border-emerald-800/40 p-4 rounded-xl flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center"><Wrench size={22} /></div>
                  <div>
                    <p className="text-xs text-slate-300">Serviços em Andamento</p>
                    <p className="text-2xl font-bold leading-tight">{9 + emAndamento}</p>
                    <span className="text-[11px] text-emerald-400 font-semibold">↑ +1%</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#1f1938] to-[#0f172a] border border-purple-800/40 p-4 rounded-xl flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center"><DollarSign size={22} /></div>
                  <div>
                    <p className="text-xs text-slate-300">Faturamento do Mês</p>
                    <p className="text-2xl font-bold leading-tight">R$ 48.750,00</p>
                    <span className="text-[11px] text-emerald-400 font-semibold">↑ +18%</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#2b2114] to-[#0f172a] border border-amber-800/40 p-4 rounded-xl flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center"><Car size={22} /></div>
                  <div>
                    <p className="text-xs text-slate-300">Veículos na Oficina</p>
                    <p className="text-2xl font-bold leading-tight">{5 + emAndamento}</p>
                    <span className="text-[11px] text-amber-400 font-semibold">↑ +2%</span>
                  </div>
                </div>
              </div>

              {/* GRÁFICO + ORDENS DE SERVIÇO RECENTES */}
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-5 bg-[#101726] border border-slate-800/90 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-white flex items-center gap-2"><BarChart3 size={16} className="text-blue-400" /> Faturamento dos Últimos 6 Meses</h3>
                    <button onClick={() => setAba('Relatórios')} className="text-[11px] text-blue-400 hover:underline">Ver Relatórios →</button>
                  </div>
                  <div className="flex items-end justify-between h-44 gap-3 pt-4 px-1">
                    {historicoMeses.map((item) => {
                      const altura = Math.round((item.valor / 55000) * 100)
                      return (
                        <div key={item.mes} className="flex-1 flex flex-col items-center gap-1.5">
                          <span className="text-[10px] text-slate-300 font-medium">R$ {(item.valor / 1000).toFixed(1)}k</span>
                          <div className="w-full bg-slate-800/50 rounded-t-md h-32 flex items-end overflow-hidden">
                            <div style={{ height: `${altura}%` }} className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-md" />
                          </div>
                          <span className="text-xs text-slate-400">{item.mes}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="col-span-7 bg-[#101726] border border-slate-800/90 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-white flex items-center gap-2"><Wrench size={16} className="text-blue-400" /> Ordens de Serviço Recentes</h3>
                    <button onClick={() => setAba('Ordens de Serviço')} className="text-[11px] text-blue-400 hover:underline">Ver Todas →</button>
                  </div>
                  <div className="space-y-2">
                    {ordensFiltradas.slice(0, 5).map(os => (
                      <div key={os.id} className="flex items-center justify-between bg-[#151e32] px-3.5 py-2 rounded-lg text-xs">
                        <div className="flex items-center gap-2.5 w-48">
                          <span className="font-bold text-slate-300">#{os.id}</span>
                          <span className="text-slate-500">—</span>
                          <span className="font-semibold text-white truncate">{os.veiculo}</span>
                        </div>
                        <button
                          onClick={() => alternarStatus(os.id)}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer ${
                            os.status === 'Concluída' ? 'bg-emerald-500/20 text-emerald-400' :
                            os.status === 'Aguardando peças' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {os.status}
                        </button>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-400">{os.data}</span>
                          <button onClick={() => enviarWhatsApp(os)} title="WhatsApp" className="text-emerald-400 hover:text-emerald-300"><MessageCircle size={13} /></button>
                          <button onClick={() => setOsImpressao(os)} title="Imprimir" className="text-slate-400 hover:text-white"><Printer size={13} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* TERCEIRA LINHA */}
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-5 bg-[#101726] border border-slate-800/90 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-white flex items-center gap-2"><Clock size={15} className="text-blue-400" /> Próximos Atendimentos</h3>
                    <span className="text-[11px] text-blue-400">Ver Agenda →</span>
                  </div>
                  <div className="space-y-2">
                    {agendamentos.map(ag => (
                      <div key={ag.id} className="flex items-center justify-between bg-[#151e32] px-3 py-2 rounded-lg text-xs">
                        <span className="text-slate-300 truncate">{ag.hora} — <strong className="text-white">{ag.servico}</strong> — {ag.veiculo}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${ag.status === 'Confirmado' ? 'bg-blue-600/30 text-blue-300' : 'bg-slate-700 text-slate-300'}`}>{ag.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-4 bg-[#101726] border border-slate-800/90 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-white flex items-center gap-2"><AlertTriangle size={15} className="text-amber-400" /> Estoque Baixo</h3>
                    <button onClick={() => setAba('Estoque')} className="text-[11px] text-blue-400 hover:underline">Ver Estoque →</button>
                  </div>
                  <div className="space-y-2">
                    {estoqueBaixo.slice(0, 4).map(item => (
                      <div key={item.id} className="flex items-center justify-between bg-[#151e32] px-3 py-2 rounded-lg text-xs">
                        <span className="flex items-center gap-2 text-slate-200 truncate"><AlertTriangle size={13} className="text-amber-400 shrink-0" /> {item.peca}</span>
                        <span className="font-bold text-amber-300 shrink-0">{item.qtd} un.</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-3 relative overflow-hidden rounded-xl border border-blue-800/40 bg-gradient-to-br from-[#132442] to-[#0d1424] p-4 flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mb-2"><ShieldCheck size={18} /></div>
                    <h4 className="font-bold text-sm text-white leading-snug">Sua oficina mais eficiente!</h4>
                    <p className="text-[11px] text-slate-300 mt-1">Com a Bossoni Auto Center, você tem controle total do seu negócio.</p>
                  </div>
                  <button onClick={() => setAba('Ordens de Serviço')} className="mt-3 w-fit bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">Saiba mais →</button>
                </div>
              </div>

              {/* QUARTA LINHA */}
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-4 bg-[#101726] border border-slate-800/90 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-white flex items-center gap-2"><Star size={15} className="text-blue-400" /> Cliente em Destaque</h3>
                    <button onClick={() => setAba('Clientes')} className="text-[11px] text-blue-400 hover:underline">Ver Perfil →</button>
                  </div>
                  <div className="flex items-center justify-between bg-[#151e32] p-3 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-sm">JS</div>
                      <div>
                        <p className="font-bold text-xs text-white">{clienteDestaque.nome}</p>
                        <p className="text-[11px] text-slate-400">{clienteDestaque.telefone}</p>
                        <p className="text-[10px] text-slate-500">Cliente desde: {clienteDestaque.desde || '12/03/2023'}</p>
                      </div>
                    </div>
                    <div className="text-right text-[11px] space-y-1">
                      <p className="text-slate-300 font-semibold">{clienteDestaque.visitas || 12} OS realizadas</p>
                      <p className="text-emerald-400 font-bold">R$ {(clienteDestaque.totalGasto || 8750).toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 bg-[#101726] border border-slate-800/90 rounded-xl p-4">
                  <h3 className="font-semibold text-sm text-white mb-3 flex items-center gap-2"><Zap size={15} className="text-blue-400" /> Ações Rápidas</h3>
                  <div className="grid grid-cols-4 gap-2.5">
                    <button onClick={() => setAba('Clientes')} className="bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 p-3 rounded-xl flex flex-col items-center justify-center gap-1.5 text-center transition">
                      <UserPlus size={18} /><span className="text-[11px] font-semibold leading-tight">Novo Cliente</span>
                    </button>
                    <button onClick={() => setAba('Veículos')} className="bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 p-3 rounded-xl flex flex-col items-center justify-center gap-1.5 text-center transition">
                      <CarFront size={18} /><span className="text-[11px] font-semibold leading-tight">Novo Veículo</span>
                    </button>
                    <button onClick={() => setAba('Orçamentos')} className="bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 p-3 rounded-xl flex flex-col items-center justify-center gap-1.5 text-center transition">
                      <FilePlus2 size={18} /><span className="text-[11px] font-semibold leading-tight">Novo Orçamento</span>
                    </button>
                    <button onClick={() => setAba('Ordens de Serviço')} className="bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 p-3 rounded-xl flex flex-col items-center justify-center gap-1.5 text-center transition">
                      <Wrench size={18} /><span className="text-[11px] font-semibold leading-tight">Nova OS</span>
                    </button>
                  </div>
                </div>

                <div className="col-span-3 bg-[#101726] border border-slate-800/90 rounded-xl p-4 flex flex-col justify-between">
                  <h3 className="font-semibold text-sm text-white flex items-center gap-2"><RefreshCw size={15} className="text-blue-400" /> Sincronização</h3>
                  <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-lg p-3 flex items-center gap-3">
                    <CheckCircle2 size={22} className="text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-emerald-400">Tudo atualizado!</p>
                      <p className="text-[10px] text-slate-400">Última sincronização:<br />Hoje às 16:45</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* DEMAIS ABAS */}
          {(aba === 'Ordens de Serviço' || aba === 'Orçamentos') && (
            <div className="space-y-5">
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4 flex items-center gap-2"><Plus size={18} className="text-blue-400" /> {aba === 'Orçamentos' ? 'Novo Orçamento' : 'Abrir Nova Ordem de Serviço'}</h2>
                <form onSubmit={adicionarOS} className="grid grid-cols-4 gap-3">
                  <input placeholder="Placa (ex: ABC-1D23)" value={novaOS.placa} onChange={e => setNovaOS({ ...novaOS, placa: e.target.value.toUpperCase() })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Veículo" value={novaOS.veiculo} onChange={e => setNovaOS({ ...novaOS, veiculo: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Nome do Cliente" value={novaOS.cliente} onChange={e => setNovaOS({ ...novaOS, cliente: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="WhatsApp" value={novaOS.telefone} onChange={e => setNovaOS({ ...novaOS, telefone: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Serviço" value={novaOS.servico} onChange={e => setNovaOS({ ...novaOS, servico: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Peças" value={novaOS.pecas} onChange={e => setNovaOS({ ...novaOS, pecas: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Valor (R$)" value={novaOS.valor} onChange={e => setNovaOS({ ...novaOS, valor: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Salvar</button>
                </form>
              </div>
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5 space-y-2.5">
                {ordensFiltradas.map(os => (
                  <div key={os.id} className="flex items-center justify-between bg-[#151e32] p-3.5 rounded-lg text-sm">
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-blue-400">#{os.id}</span>
                      <span className="bg-slate-800 px-2.5 py-0.5 rounded font-mono text-xs border border-slate-700">{os.placa}</span>
                      <div><p className="font-semibold text-white">{os.veiculo} — {os.cliente}</p><p className="text-xs text-slate-400">{os.servico}</p></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-emerald-400">R$ {Number(os.valor).toFixed(2)}</span>
                      <button onClick={() => alternarStatus(os.id)} className={`px-3 py-1 rounded-full text-xs font-medium ${os.status === 'Concluída' ? 'bg-emerald-500/20 text-emerald-400' : os.status === 'Aguardando peças' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>{os.status}</button>
                      <button onClick={() => enviarWhatsApp(os)} className="p-1.5 bg-emerald-600/20 text-emerald-400 rounded-lg"><MessageCircle size={16} /></button>
                      <button onClick={() => setOsImpressao(os)} className="p-1.5 bg-slate-700 text-slate-200 rounded-lg"><Printer size={16} /></button>
                      <button onClick={() => setOrdens(ordens.filter(item => item.id !== os.id))} className="text-slate-500 hover:text-red-400 p-1"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(aba === 'Clientes' || aba === 'Veículos') && (
            <div className="space-y-5">
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4">Cadastrar Cliente e Veículo</h2>
                <form onSubmit={adicionarCliente} className="grid grid-cols-6 gap-3">
                  <input placeholder="Nome Completo" value={novoCliente.nome} onChange={e => setNovoCliente({ ...novoCliente, nome: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="WhatsApp" value={novoCliente.telefone} onChange={e => setNovoCliente({ ...novoCliente, telefone: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="CPF ou CNPJ" value={novoCliente.documento} onChange={e => setNovoCliente({ ...novoCliente, documento: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Placa" value={novoCliente.placa} onChange={e => setNovoCliente({ ...novoCliente, placa: e.target.value.toUpperCase() })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input placeholder="Veículo" value={novoCliente.veiculo} onChange={e => setNovoCliente({ ...novoCliente, veiculo: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Cadastrar</button>
                </form>
              </div>
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5 space-y-2.5">
                {clientesFiltrados.map(c => (
                  <div key={c.id} className="flex items-center justify-between bg-[#151e32] p-3.5 rounded-lg text-sm">
                    <div className="flex items-center gap-4">
                      <Car size={18} className="text-blue-400" />
                      <div><p className="font-semibold text-white">{c.nome}</p><p className="text-xs text-slate-400">Veículo: {c.veiculo} • Placa: {c.placa} • Tel: {c.telefone}</p></div>
                    </div>
                    <button onClick={() => setClientes(clientes.filter(item => item.id !== c.id))} className="text-slate-500 hover:text-red-400"><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {aba === 'Estoque' && (
            <div className="space-y-5">
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5">
                <h2 className="font-semibold text-white mb-4">Cadastrar Peça</h2>
                <form onSubmit={adicionarPeca} className="grid grid-cols-5 gap-3">
                  <input placeholder="Nome da Peça" value={novaPeca.peca} onChange={e => setNovaPeca({ ...novaPeca, peca: e.target.value })} className="col-span-2 bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Qtd" value={novaPeca.qtd} onChange={e => setNovaPeca({ ...novaPeca, qtd: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Mínimo" value={novaPeca.minimo} onChange={e => setNovaPeca({ ...novaPeca, minimo: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg px-4 py-2 text-sm">Adicionar</button>
                </form>
              </div>
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5 space-y-2.5">
                {estoque.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-[#151e32] p-3 rounded-lg text-sm">
                    <span>{item.peca}</span>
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
                <div className="bg-[#101726] border border-slate-800 p-4 rounded-xl"><p className="text-xs text-slate-400">Entradas</p><p className="text-xl font-bold text-emerald-400">R$ {totalEntradas.toFixed(2)}</p></div>
                <div className="bg-[#101726] border border-slate-800 p-4 rounded-xl"><p className="text-xs text-slate-400">Despesas</p><p className="text-xl font-bold text-red-400">R$ {totalDespesas.toFixed(2)}</p></div>
                <div className="bg-[#101726] border border-slate-800 p-4 rounded-xl"><p className="text-xs text-slate-400">Lucro</p><p className="text-xl font-bold text-blue-400">R$ {lucroLiquido.toFixed(2)}</p></div>
              </div>
              <div className="bg-[#101726] border border-slate-800 rounded-xl p-5">
                <form onSubmit={adicionarDespesa} className="grid grid-cols-4 gap-3">
                  <input placeholder="Descrição" value={novaDespesa.descricao} onChange={e => setNovaDespesa({ ...novaDespesa, descricao: e.target.value })} className="col-span-2 bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Valor (R$)" value={novaDespesa.valor} onChange={e => setNovaDespesa({ ...novaDespesa, valor: e.target.value })} className="bg-[#151e32] border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className="bg-red-600 text-white rounded-lg px-4 py-2 text-sm">Lançar Despesa</button>
                </form>
              </div>
            </div>
          )}

          {(aba === 'Funcionários' || aba === 'Configurações') && (
            <div className="bg-[#101726] border border-slate-800 rounded-xl p-6 space-y-3">
              <h2 className="font-bold text-lg text-white">{aba}</h2>
              <p className="text-sm text-slate-400">BWD • Bossoni Auto Center • Davi Nogueira (Administrador) • v1.0.0</p>
              <button onClick={baixarBackup} className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2">
                <Download size={15} /> Baixar Cópia de Segurança (Backup)
              </button>
            </div>
          )}
        </main>
      </div>

      {/* MODAL IMPRESSÃO */}
      {osImpressao && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 print:bg-white print:p-0">
          <div className="bg-white text-slate-900 w-full max-w-xl rounded-xl p-8 space-y-6 print:shadow-none print:max-w-full">
            <div className="flex justify-between items-start border-b pb-4">
              <div><h2 className="text-2xl font-bold">BWD — Bossoni Auto Center</h2><p className="text-xs text-slate-500">{osImpressao.data}</p></div>
              <span className="text-lg font-bold bg-slate-100 px-3 py-1 rounded">OS #{osImpressao.id}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-lg">
              <div><p className="text-xs text-slate-500">Cliente</p><p className="font-bold">{osImpressao.cliente}</p></div>
              <div><p className="text-xs text-slate-500">Veículo / Placa</p><p className="font-bold">{osImpressao.veiculo} ({osImpressao.placa})</p></div>
            </div>
            <div className="text-sm"><p className="text-xs text-slate-500 uppercase font-bold">Serviço</p><p className="p-3 border rounded-lg mt-1">{osImpressao.servico}</p></div>
            <div className="flex justify-between items-center border-t pt-4">
              <span>Status: <strong>{osImpressao.status}</strong></span>
              <span className="text-xl font-bold text-emerald-700">Total: R$ {Number(osImpressao.valor).toFixed(2)}</span>
            </div>
            <div className="flex justify-end gap-3 print:hidden">
              <button onClick={() => setOsImpressao(null)} className="px-4 py-2 rounded-lg border text-sm">Fechar</button>
              <button onClick={() => window.print()} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm">Imprimir / PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
