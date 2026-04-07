import React, { useState } from 'react';
import { 
  Calendar, CheckCircle, Clock, Download,
  IndianRupee, ShieldCheck, Users as UsersIcon, Wallet, Activity,
  Cpu, Layers, Briefcase, GraduationCap, Globe
} from 'lucide-react';

const Users = () => {
  const [users] = useState([
    { 
      id: 'USR-26-001', name: 'John Doe', course: 'Java Full Stack', 
      type: 'Both', specialization: 'Java', joinDate: '12 March 2026', 
      totalFee: 50000, paidAmount: 50000, education: 'B.Tech CS',
      mode: 'Online' // Added mode
    },
    { 
      id: 'USR-26-002', name: 'Jane Smith', course: 'Python Mastery', 
      type: 'Course', specialization: 'Python', joinDate: '15 March 2026', 
      totalFee: 40000, paidAmount: 20000, education: 'B.Des Visual',
      mode: 'Offline' // Added mode
    },
    { 
      id: 'USR-26-003', name: 'Mike Ross', course: 'Data Science', 
      type: 'Internship', specialization: 'Python', joinDate: '01 April 2026', 
      totalFee: 60000, paidAmount: 15000, education: 'B.Sc Statistics',
      mode: 'Hybrid' // Added mode
    },
  ]);

  const totalReceived = users.reduce((a, b) => a + b.paidAmount, 0);
  const totalPending = users.reduce((a, b) => a + (b.totalFee - b.paidAmount), 0);

  const downloadReport = () => window.print();

  return (
    <div className="min-h-screen bg-[#F4F7FE] p-4 md:p-6 lg:p-10 font-sans text-slate-900">
      <style dangerouslySetInnerHTML={{ __html: `
        @media print { .print-hidden { display: none !important; } .print-area { border: none !important; box-shadow: none !important; } }
      `}} />

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center gap-6 print-hidden">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="bg-indigo-600 p-3 rounded-2xl shadow-xl shadow-indigo-100">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Elite <span className="text-indigo-600">Registry</span></h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Management Portal</p>
          </div>
        </div>
        <button onClick={downloadReport} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-2xl font-bold shadow-lg active:scale-95 text-xs uppercase tracking-widest transition-all">
          <Download size={18} /> Generate PDF
        </button>
      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8 print-hidden">
        {[
          { label: 'Students', val: users.length, icon: <UsersIcon />, color: 'blue' },
          { label: 'Received', val: `₹${totalReceived.toLocaleString()}`, icon: <Wallet />, color: 'emerald' },
          { label: 'Pending', val: `₹${totalPending.toLocaleString()}`, icon: <Activity />, color: 'amber' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-sm flex items-center gap-5">
            <div className={`bg-${stat.color}-50 p-4 rounded-2xl text-${stat.color}-600`}>{stat.icon}</div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-800">{stat.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto">
        
        {/* MOBILE VIEW (CARDS) */}
        <div className="grid grid-cols-1 gap-4 lg:hidden">
          {users.map((u) => {
            const balance = u.totalFee - u.paidAmount;
            const progress = (u.paidAmount / u.totalFee) * 100;
            return (
              <div key={u.id} className="bg-white rounded-[2rem] p-6 shadow-xl shadow-blue-900/5 border border-blue-50">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl border border-indigo-100">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-black text-slate-800">{u.name}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{u.id}</p>
                    </div>
                  </div>
                  <div className="relative w-10 h-10">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100" strokeWidth="4" />
                      <circle cx="18" cy="18" r="16" fill="none" className={balance === 0 ? "stroke-emerald-400" : "stroke-indigo-500"} strokeWidth="4" strokeDasharray={`${progress}, 100`} strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black">{Math.round(progress)}%</span>
                  </div>
                </div>

                {/* Training Mode - Mobile Badge */}
                <div className="mb-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase ${u.mode === 'Online' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : u.mode === 'Offline' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${u.mode === 'Online' ? 'bg-emerald-500 animate-pulse' : u.mode === 'Offline' ? 'bg-rose-500' : 'bg-indigo-500'}`} />
                        {u.mode} Mode
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-slate-50 p-3 rounded-xl">
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Specialization</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
                      <Cpu size={12} className="text-indigo-400" /> {u.specialization}
                    </div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl">
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Type</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
                      <Briefcase size={12} className="text-indigo-400" /> {u.type}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Payment</p>
                    <div className="flex items-center font-black text-slate-800 text-sm">
                      <IndianRupee size={12} /> {u.paidAmount.toLocaleString()}
                    </div>
                  </div>
                  {balance > 0 ? (
                    <div className="bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase border border-amber-100">
                      Due: ₹{balance.toLocaleString()}
                    </div>
                  ) : (
                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase border border-emerald-100">
                      Fully Paid
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP VIEW (TABLE) */}
        <div className="hidden lg:block bg-white rounded-[2.5rem] border border-blue-100 shadow-2xl shadow-blue-900/5 overflow-hidden print-area">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-blue-50">
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Profile</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Specialization</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Mode</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Type</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Status</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50/50">
              {users.map((u) => {
                const balance = u.totalFee - u.paidAmount;
                const progress = (u.paidAmount / u.totalFee) * 100;
                return (
                  <tr key={u.id} className="hover:bg-indigo-50/5 transition-colors">
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-base border border-indigo-100">{u.name.charAt(0)}</div>
                        <div>
                          <p className="font-black text-slate-800 text-sm">{u.name}</p>
                          <p className="text-[9px] font-bold text-slate-400 uppercase">{u.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase border border-blue-100">
                        <Cpu size={12} /> {u.specialization}
                      </div>
                    </td>
                    {/* New Mode Column for Desktop */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-tight">
                        <Globe size={14} className="text-indigo-400" /> {u.mode}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-tight">
                        <Briefcase size={12} className="text-indigo-300" /> {u.type}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex justify-center">
                        <div className="relative w-10 h-10">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100" strokeWidth="4" />
                            <circle cx="18" cy="18" r="16" fill="none" className={balance === 0 ? "stroke-emerald-400" : "stroke-indigo-500"} strokeWidth="4" strokeDasharray={`${progress}, 100`} strokeLinecap="round" />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black">{Math.round(progress)}%</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <div className="font-black text-slate-800 text-sm">₹{u.paidAmount.toLocaleString()}</div>
                      <div className={`text-[9px] font-black uppercase mt-1 ${balance > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {balance > 0 ? `Due: ₹${balance.toLocaleString()}` : 'Full Paid'}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;