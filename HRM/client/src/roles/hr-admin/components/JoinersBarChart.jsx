import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const joiners = payload.find(p => p.dataKey === 'joiners')?.value ?? 0;
  const exits = payload.find(p => p.dataKey === 'exits')?.value ?? 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-3 text-sm" style={{minWidth:120}}>
      <div className="text-xs text-gray-400 mb-1">{label}</div>
      <div className="flex items-center gap-2">
        <span className="inline-block w-3 h-3 rounded-full" style={{background:'linear-gradient(180deg,#334EEC,#5B8CFF)'}}></span>
        <div className="flex-1 text-gray-700">Joiners</div>
        <div className="font-semibold text-gray-800">{joiners}</div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span className="inline-block w-3 h-3 rounded-full" style={{background:'linear-gradient(180deg,#A3D8FF,#60A5FA)'}}></span>
        <div className="flex-1 text-gray-700">Exits</div>
        <div className="font-semibold text-gray-800">{exits}</div>
      </div>
    </div>
  );
}

export default function JoinersBarChart({ monthly = [] }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const data = monthly.length ? monthly : months.map(m => ({ month: m, joiners: 0, exits: 0 }));

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold" style={{color:'#0F172A'}}>Employee Joiners/Exits</h3>
          <p className="text-sm text-gray-500">Monthly comparison of new hires and employee exits.</p>
        </div>

        <div className="flex gap-4 items-center text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{background:'#334EEC', boxShadow:'0 6px 18px rgba(51,78,236,0.12)'}}></span>
            <span className="text-gray-600">Joiners</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{background:'#60A5FA', boxShadow:'0 6px 18px rgba(96,165,250,0.12)'}}></span>
            <span className="text-gray-600">Exits</span>
          </div>
        </div>
      </div>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 6 }} barCategoryGap="30%">
            <defs>
              <linearGradient id="gradJoiners" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334EEC" stopOpacity={1} />
                <stop offset="100%" stopColor="#5B8CFF" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="gradExits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A3D8FF" stopOpacity={1} />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity={1} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 6" stroke="#EEF2FF" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize:12 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0,100]} ticks={[0,25,50,75,100]} tick={{ fill: "#6B7280", fontSize:12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip/>} wrapperStyle={{ outline: 'none' }} />

            <Bar dataKey="joiners" name="Joiners" barSize={22} fill="url(#gradJoiners)" radius={[8,8,8,8]} />
            <Bar dataKey="exits" name="Exits" barSize={22} fill="url(#gradExits)" radius={[8,8,8,8]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
