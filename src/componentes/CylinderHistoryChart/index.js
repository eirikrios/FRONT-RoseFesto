// src/componentes/CylinderHistoryChart.js (Este arquivo permanece o mesmo)
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CylinderHistoryChart = ({ title, tagAvancado, tagRecuado, value }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // ... lógica de fetchHistory e setData (permanece igual) ...
    const fetchHistory = async () => {
        try {
            const [historyAvancado, historyRecuado] = await Promise.all([
                fetch(`http://localhost:5000/api/cylinder/history?tag=${tagAvancado}`).then(res => res.json()),
                fetch(`http://localhost:5000/api/cylinder/history?tag=${tagRecuado}`).then(res => res.json())
            ]);
            
            const allTimestamps = [...new Set([
                ...historyAvancado.map(d => d.ts),
                ...historyRecuado.map(d => d.ts)
            ])];

            const newDataForChart = allTimestamps.map(ts => {
                const avanco = historyAvancado.find(d => d.ts === ts);
                const recuo = historyRecuado.find(d => d.ts === ts);
                let valor = 0.5;

                if (avanco && avanco.valor === 1) {
                    valor = 1;
                } else if (recuo && recuo.valor === 1) {
                    valor = 0;
                }

                return { ts, valor };
            }).filter(point => {
                const date = new Date(point.ts);
                return !isNaN(date.getTime());
            });

            setData(prevData => {
                const existingTimestamps = new Set(prevData.map(d => d.ts));
                const uniqueNewPoints = newDataForChart.filter(point => !existingTimestamps.has(point.ts));

                const updatedData = [...prevData, ...uniqueNewPoints];
                
                const sortedData = updatedData.sort((a, b) => new Date(a.ts) - new Date(b.ts)).slice(-20);
                
                return sortedData;
            });

        } catch (error) {
            console.error("Erro ao buscar histórico:", error);
        }
    };

    const interval = setInterval(fetchHistory, 3000);
    fetchHistory();

    return () => clearInterval(interval);
  }, [tagAvancado, tagRecuado]);

  const formatYAxis = (tickItem) => {
    if (tickItem === 1) return 'Avançado';
    if (tickItem === 0) return 'Recuado';
    if (tickItem === 0.5) return 'Indefinido';
    return '';
  };
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-xl w-full"> {/* Apenas a div interna do gráfico */}
      <h2 className="text-xl font-bold mb-4">{title} - Histórico</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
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
            ticks={[0, 0.5, 1]} 
            tickFormatter={formatYAxis} 
          />
          <Tooltip />
          <Area 
            type="stepAfter" 
            dataKey="valor" 
            stroke="#8884d8" 
            fillOpacity={1} 
            fill="url(#colorValor)" 
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 text-center text-lg font-semibold">
        Status Atual: <span className={value === 'AVANÇADO' ? 'text-green-500' : value === 'RECUADO' ? 'text-red-500' : 'text-gray-500'}>{value}</span>
      </div>
    </div>
  );
};

export default CylinderHistoryChart;