// src/componentes/CylinderHistoryChart.js
import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';


const CylinderHistoryChart = ({ title, tagAvancado, tagRecuado, value, corSemaforo }) => {
  const [data, setData] = useState([]);

  const SEMAFORO_CHART_COLORS = {
    VERDE: '#22c55e',    // Verde
    AMARELO: '#facc15', // Amarelo
    VERMELHO: '#ef4444', // Vermelho
  };

  const chartColor = SEMAFORO_CHART_COLORS[corSemaforo] || '#8884d8';

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const [historyAvancado, historyRecuado] = await Promise.all([
          fetch(`http://localhost:5000/api/cylinder/history?tag=${tagAvancado}`).then(res => res.json()),
          fetch(`http://localhost:5000/api/cylinder/history?tag=${tagRecuado}`).then(res => res.json())
        ]);

        // junta e ordena todos os timestamps válidos
        const allTimestamps = Array.from(new Set([
          ...historyAvancado.map(d => d.ts),
          ...historyRecuado.map(d => d.ts)
        ])).filter(ts => {
          const date = new Date(ts);
          return !isNaN(date.getTime());
        }).sort((a, b) => new Date(a) - new Date(b));

        // indexa por ts pra lookup rápido
        const mapAv = new Map(historyAvancado.map(d => [d.ts, d.valor]));
        const mapRe = new Map(historyRecuado.map(d => [d.ts, d.valor]));

        // carry-forward: começa recuado (0) e mantém o último valor
        let lastValor = 0; // 0 = Recuado, 1 = Avançado
        const newDataForChart = allTimestamps.map(ts => {
          const av = mapAv.get(ts) === 1;
          const re = mapRe.get(ts) === 1;

          let valor;
          if (av) valor = 1;
          else if (re) valor = 0;
          else valor = lastValor; // repete o último status conhecido

          lastValor = valor;
          return { ts, valor };
        });

        // mantém só os últimos 20 pontos
        setData(newDataForChart.slice(-20));
      } catch (error) {
        console.error('Erro ao buscar histórico:', error);
      }
    };

    fetchHistory();
    const interval = setInterval(fetchHistory, 1000);
    return () => clearInterval(interval);
  }, [tagAvancado, tagRecuado]);

  const formatYAxis = (tick) => {
    if (tick === 1) return 'Avançado';
    if (tick === 0) return 'Recuado';
    return '';
  };

  const tooltipFormatter = (value) => (value === 1 ? 'Avançado' : 'Recuado');
  const tooltipLabelFormatter = (ts) => {
    const date = new Date(ts);
    return !isNaN(date.getTime()) ? date.toLocaleTimeString() : '';
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-xl w-full">
      <h2 className="text-xl font-bold mb-4">{title} - Histórico</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={chartColor} stopOpacity={0.8}/>
              <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="ts"
            tickFormatter={(ts) => {
              const date = new Date(ts);
              return !isNaN(date.getTime()) ? date.toLocaleTimeString() : '';
            }}
          />
          <YAxis
            domain={[0, 1]}
            ticks={[0, 1]}               // apenas 0 e 1
            tickFormatter={formatYAxis}  // sem "Indefinido"
            allowDecimals={false}
          />
          <Tooltip
            formatter={tooltipFormatter}
            labelFormatter={tooltipLabelFormatter}
          />
          <Area
            type="stepAfter"
            dataKey="valor"
            stroke={chartColor}
            fillOpacity={1}
            fill="url(#colorValor)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 text-center text-lg font-semibold">
        Status Atual:{' '}
        <span
          className={
            value === 'AVANÇADO'
              ? 'text-green-500'
              : 'text-red-500'
          }
        >
          {value === 'AVANÇADO' ? 'AVANÇADO' : 'RECUADO'}
        </span>
      </div>
    </div>
  );
};

export default CylinderHistoryChart;
