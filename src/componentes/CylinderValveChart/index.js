// src/componentes/CylinderValveChart.js
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


const CylinderValveChart = ({ title, tagV1, tagV2 }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const [historyV1, historyV2] = await Promise.all([
          fetch(`http://localhost:5000/api/cylinder/history?tag=${tagV1}`).then(res => res.json()),
          fetch(`http://localhost:5000/api/cylinder/history?tag=${tagV2}`).then(res => res.json())
        ]);

        const allTimestamps = [...new Set([
          ...historyV1.map(d => d.ts),
          ...historyV2.map(d => d.ts)
        ])];

        const newDataForChart = allTimestamps.map(ts => {
          const v1 = historyV1.find(d => d.ts === ts)?.valor || 0;
          const v2 = historyV2.find(d => d.ts === ts)?.valor || 0;

          return { ts, v1, v2 };
        }).filter(point => !isNaN(new Date(point.ts).getTime()));

        setData(prevData => {
          const existingTimestamps = new Set(prevData.map(d => d.ts));
          const uniqueNewPoints = newDataForChart.filter(p => !existingTimestamps.has(p.ts));
          const updatedData = [...prevData, ...uniqueNewPoints]
            .sort((a, b) => new Date(a.ts) - new Date(b.ts))
            .slice(-20); // Últimos 20 pontos
          return updatedData;
        });

      } catch (error) {
        console.error("Erro ao buscar histórico das válvulas:", error);
      }
    };

    fetchHistory();
    const interval = setInterval(fetchHistory, 3000);
    return () => clearInterval(interval);
  }, [tagV1, tagV2]);


  return (
    <div className="bg-white rounded-lg p-6 shadow-xl w-full mt-6">
      <h2 className="text-xl font-bold mb-4">{title} - Válvulas</h2>
        <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
            dataKey="ts"
            tickFormatter={(ts) => {
                const date = new Date(ts);
                return !isNaN(date.getTime()) ? date.toLocaleTimeString() : '';
            }}
            />
            <YAxis domain={[0,1]} ticks={[0,1]} tickFormatter={(t) => t === 1 ? 'Aberta' : 'Fechada'} />
            <Tooltip />
            <Line type="stepAfter" dataKey="v1" stroke="#0088FE" dot={{ r: 3 }} name={tagV1} />
            <Line type="stepAfter" dataKey="v2" stroke="#FFBB28" dot={{ r: 3 }} name={tagV2} />
        </LineChart>
        </ResponsiveContainer>
    </div>
  );
};

export default CylinderValveChart;
