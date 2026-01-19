
import React, { useState, useEffect } from 'react';
import { Expense, ExpenseType, SalaryInfo } from './types';
import ExpenseForm from './components/ExpenseForm';
import Dashboard from './components/Dashboard';
import { analyzeFinances } from './services/geminiService';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('financa_pro_data');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [salary, setSalary] = useState<SalaryInfo>(() => {
    const saved = localStorage.getItem('financa_pro_salary');
    return saved ? JSON.parse(saved) : { bruto: 1518, valeInternet: 95, liquido: 1548.40 };
  });

  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'TUDO' | 'MINHAS_CONTAS' | 'CASA'>('TUDO');
  const [showSalaryConfig, setShowSalaryConfig] = useState(false);

  useEffect(() => {
    localStorage.setItem('financa_pro_data', JSON.stringify(expenses));
    localStorage.setItem('financa_pro_salary', JSON.stringify(salary));
  }, [expenses, salary]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses(prev => [{ ...expense, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const handleAiConsult = async () => {
    setIsAnalyzing(true);
    const result = await analyzeFinances(expenses, salary);
    setAiInsight(result);
    setIsAnalyzing(false);
  };

  const filteredExpenses = expenses.filter(e => {
    if (activeTab === 'MINHAS_CONTAS') return e.type === ExpenseType.MINHAS_CONTAS;
    if (activeTab === 'CASA') return e.type === ExpenseType.CASA;
    return true;
  });

  return (
    <div className="min-h-screen bg-black font-sans text-slate-300 pb-20">
      {/* Navbar Minimalista Dark */}
      <header className="bg-slate-950/80 backdrop-blur-md border-b border-emerald-500/20 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-black shadow-lg shadow-emerald-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white leading-none">Minha<span className="text-emerald-500">Planilha</span></h1>
              <p className="text-[10px] font-bold text-emerald-500/60 uppercase tracking-widest mt-1">Dark Finance Mode</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowSalaryConfig(!showSalaryConfig)}
              className="hidden sm:block text-xs font-black uppercase text-slate-400 hover:text-emerald-500 transition-colors"
            >
              Ajustar Salário
            </button>
            <button 
              onClick={handleAiConsult}
              disabled={isAnalyzing || expenses.length === 0}
              className="flex items-center gap-2 bg-emerald-500 text-black px-6 py-3 rounded-2xl font-black text-xs hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 disabled:opacity-50"
            >
              {isAnalyzing ? "CONSULTANDO..." : "PENSAR IA"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Editor de Salário Dark */}
        {showSalaryConfig && (
          <div className="mb-8 bg-slate-900 text-white p-8 rounded-[40px] shadow-2xl border border-emerald-500/30 relative overflow-hidden animate-in fade-in slide-in-from-top-4">
            <div className="relative z-10">
              <h3 className="text-lg font-black mb-6 flex items-center gap-2 text-emerald-400">Configuração da Base</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase opacity-60">Salário Bruto</label>
                  <input 
                    type="number" 
                    className="w-full bg-black/50 border-slate-700 border-2 rounded-2xl px-4 py-3 outline-none focus:border-emerald-500 transition-all font-bold text-emerald-500"
                    value={salary.bruto}
                    onChange={e => setSalary({...salary, bruto: parseFloat(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase opacity-60">Vale Internet</label>
                  <input 
                    type="number" 
                    className="w-full bg-black/50 border-slate-700 border-2 rounded-2xl px-4 py-3 outline-none focus:border-emerald-500 transition-all font-bold text-emerald-500"
                    value={salary.valeInternet}
                    onChange={e => setSalary({...salary, valeInternet: parseFloat(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase opacity-60">Líquido Final</label>
                  <input 
                    type="number" 
                    className="w-full bg-emerald-500/10 border-emerald-500/40 border-2 rounded-2xl px-4 py-3 outline-none font-black text-emerald-400"
                    value={salary.liquido}
                    onChange={e => setSalary({...salary, liquido: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>
              <button 
                onClick={() => setShowSalaryConfig(false)}
                className="mt-8 text-xs font-black uppercase tracking-widest bg-emerald-500 text-black px-8 py-3 rounded-xl hover:bg-emerald-400 transition-colors"
              >
                Concluir
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Coluna Lateral Dark */}
          <div className="lg:col-span-4 space-y-6">
            <ExpenseForm onAdd={addExpense} />
            
            {aiInsight && (
              <div className="bg-emerald-950/30 p-8 rounded-[40px] shadow-2xl border-2 border-emerald-500/20 relative overflow-hidden backdrop-blur-sm">
                <div className="w-12 h-12 bg-emerald-500 rounded-full mb-4 flex items-center justify-center text-black font-black text-xl italic shadow-lg shadow-emerald-500/20">i</div>
                <h4 className="text-emerald-400 font-black text-lg mb-4 uppercase tracking-tighter">Insights da IA</h4>
                <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-medium">{aiInsight}</p>
                <button onClick={() => setAiInsight(null)} className="mt-6 text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:text-white transition-colors">Ignorar análise</button>
              </div>
            )}
          </div>

          {/* Coluna Principal Dark */}
          <div className="lg:col-span-8 space-y-8">
            <Dashboard expenses={expenses} salary={salary} />

            <div className="bg-slate-900 rounded-[40px] shadow-sm border border-emerald-500/10 overflow-hidden">
              <div className="flex bg-black/40 p-2 gap-2">
                {(['TUDO', 'MINHAS_CONTAS', 'CASA'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 rounded-[25px] text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    {tab.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-[10px] font-black uppercase tracking-widest text-emerald-500/50 border-b border-emerald-500/10">
                    <tr>
                      <th className="px-8 py-6">Data</th>
                      <th className="px-8 py-6">Item / Categoria</th>
                      <th className="px-8 py-6 text-right">Valor</th>
                      <th className="px-8 py-6"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-500/5 bg-slate-900">
                    {filteredExpenses.map(expense => (
                      <tr key={expense.id} className="group hover:bg-emerald-500/5 transition-colors">
                        <td className="px-8 py-6 text-slate-500 font-bold text-xs">{new Date(expense.date).toLocaleDateString('pt-BR')}</td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full shadow-[0_0_8px] ${expense.type === ExpenseType.CASA ? 'bg-emerald-500 shadow-emerald-500' : 'bg-lime-400 shadow-lime-400'}`} />
                            <div>
                              <p className="text-sm font-black text-white">{expense.category}</p>
                              <p className="text-[9px] font-black text-emerald-500/60 uppercase tracking-tighter">{expense.type.replace('_', ' ')}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <p className="text-sm font-black text-emerald-400">{expense.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button 
                            onClick={() => deleteExpense(expense.id)}
                            className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-rose-500 transition-all p-2"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredExpenses.length === 0 && (
                  <div className="p-20 text-center text-slate-700 font-black text-sm uppercase tracking-widest italic">
                    Nenhum registro encontrado.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
