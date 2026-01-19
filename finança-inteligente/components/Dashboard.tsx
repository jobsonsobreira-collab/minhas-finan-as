
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Expense, ExpenseType, SalaryInfo } from '../types';

interface DashboardProps {
  expenses: Expense[];
  salary: SalaryInfo;
}

const Dashboard: React.FC<DashboardProps> = ({ expenses, salary }) => {
  const totalMinhasContas = expenses
    .filter(e => e.type === ExpenseType.MINHAS_CONTAS)
    .reduce((sum, e) => sum + e.amount, 0);
  
  const totalCasa = expenses
    .filter(e => e.type === ExpenseType.CASA)
    .reduce((sum, e) => sum + e.amount, 0);

  const totalGeral = totalMinhasContas + totalCasa;
  const saldoDevedor = salary.liquido - totalGeral;

  const barData = [
    { name: 'Minhas Contas', valor: totalMinhasContas, color: '#10b981' },
    { name: 'Casa', valor: totalCasa, color: '#a3e635' }
  ];

  const pieData = expenses.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  const COLORS = ['#10b981', '#a3e635', '#059669', '#84cc16', '#34d399', '#bef264'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-6 rounded-3xl border border-emerald-500/10 shadow-sm">
          <p className="text-[10px] font-black text-emerald-500/50 uppercase tracking-widest">Salário Líquido</p>
          <p className="text-2xl font-black text-white mt-1">
            {salary.liquido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-emerald-500/10 shadow-sm">
          <p className="text-[10px] font-black text-rose-500/50 uppercase tracking-widest">Total Saídas</p>
          <p className="text-2xl font-black text-rose-400 mt-1">
            {totalGeral.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        </div>
        <div className={`p-6 rounded-3xl border shadow-xl ${saldoDevedor >= 0 ? 'bg-emerald-500 text-black shadow-emerald-500/10' : 'bg-rose-600 text-white shadow-rose-500/10'}`}>
          <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Saldo Disponível</p>
          <p className="text-2xl font-black mt-1">
            {saldoDevedor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-emerald-500/10 shadow-sm">
          <p className="text-[10px] font-black text-lime-500/50 uppercase tracking-widest">Vale Internet</p>
          <p className="text-2xl font-black text-lime-400 mt-1">
            {salary.valeInternet.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-8 rounded-[40px] border border-emerald-500/10 shadow-sm min-h-[350px]">
          <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500/50 mb-8">Fluxo por Seção</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10, fontWeight: 900}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{backgroundColor: '#0f172a', border: '1px solid #10b981', borderRadius: '12px'}}
                itemStyle={{color: '#10b981', fontWeight: 800}}
                cursor={{fill: '#10b981', opacity: 0.05}} 
                formatter={(val: number) => `R$ ${val.toFixed(2)}`} 
              />
              <Bar dataKey="valor" radius={[10, 10, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 p-8 rounded-[40px] border border-emerald-500/10 shadow-sm min-h-[350px]">
          <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500/50 mb-8">Concentração de Gastos</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={65}
                outerRadius={85}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{backgroundColor: '#0f172a', border: '1px solid #10b981', borderRadius: '12px'}}
              />
              <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', color: '#94a3b8'}} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
