
import { GoogleGenAI } from "@google/genai";
import { Expense, SalaryInfo } from "../types";

export const analyzeFinances = async (expenses: Expense[], salary: SalaryInfo) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const expenseSummary = expenses.reduce((acc: any, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const prompt = `Aja como um consultor financeiro sênior. Analise meus gastos de acordo com os dados abaixo:
  
  SALÁRIO:
  - Bruto: R$ ${salary.bruto}
  - Líquido: R$ ${salary.liquido}
  
  GASTOS POR CATEGORIA:
  ${JSON.stringify(expenseSummary, null, 2)}
  
  As categorias de "Minhas Contas" incluem Faculdade, Consórcio, Tim, Inter e Apartamento.
  As categorias de "Casa" incluem Feira, Água e Luz, Gás e Internet.
  
  Por favor, forneça em português:
  1. Uma análise de quanto o salário líquido está sendo comprometido.
  2. Dicas específicas para reduzir custos em "Casa" ou otimizar as "Minhas Contas".
  3. Um veredito se o saldo atual é saudável.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Não foi possível gerar os insights agora. Verifique seus lançamentos e tente novamente.";
  }
};
