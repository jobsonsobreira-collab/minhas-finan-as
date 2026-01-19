
import React, { useState } from 'react';
import { ExpenseType, Expense } from '../types';

interface ExpenseFormProps {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAdd }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Faculdade');
  const [type, setType] = useState<ExpenseType>(ExpenseType.MINHAS_CONTAS);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categoriesMap = {
    [ExpenseType.MINHAS_CONTAS]: ['Faculdade', 'Consórcio', 'Tim', 'Inter', 'Apartamento', 'Outros'],
    [ExpenseType.CASA]: ['Feira', 'Água e Luz', 'Gás e Internet', 'Limpeza']
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    onAdd({
      description: category,
      amount: parseFloat(amount),
      category,
      type,
      date
    });

    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-[40px] shadow-2xl border border-emerald-500/20">
      <h3 className="text-xl font-black mb-6 text-white flex items-center gap-3">
        <span className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center text-black text-sm font-black shadow-lg shadow-emerald-500/20">
          +
        </span>
        Lançar Gasto
      </h3>
      
      <div className="space-y-5">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-emerald-500/60 mb-2">Seção do Item</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setType(ExpenseType.MINHAS_CONTAS); setCategory('Faculdade'); }}
              className={`flex-1 py-3 rounded-xl border-2 font-black text-[10px] tracking-widest transition-all ${type === ExpenseType.MINHAS_CONTAS ? 'bg-emerald-500 border-emerald-500 text-black' : 'bg-black/40 border-slate-800 text-slate-500'}`}
            >
              CONTAS
            </button>
            <button
              type="button"
              onClick={() => { setType(ExpenseType.CASA); setCategory('Feira'); }}
              className={`flex-1 py-3 rounded-xl border-2 font-black text-[10px] tracking-widest transition-all ${type === ExpenseType.CASA ? 'bg-lime-500 border-lime-500 text-black' : 'bg-black/40 border-slate-800 text-slate-500'}`}
            >
              CASA
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-emerald-500/60 mb-2">Categoria</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border-2 border-slate-800 text-white focus:border-emerald-500 outline-none transition-all font-bold text-sm"
            >
              {categoriesMap[type].map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-emerald-500/60 mb-2">Valor</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border-2 border-slate-800 text-emerald-400 focus:border-emerald-500 outline-none transition-all font-black text-sm"
              placeholder="0,00"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-emerald-500/60 mb-2">Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-black/60 border-2 border-slate-800 text-white focus:border-emerald-500 outline-none transition-all font-bold text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded-2xl shadow-xl shadow-emerald-500/10 transition-all active:scale-95 mt-4 uppercase tracking-widest text-xs"
        >
          Salvar Agora
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
