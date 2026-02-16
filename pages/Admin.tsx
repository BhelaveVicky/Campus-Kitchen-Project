
import React, { useState } from 'react';
import { 
  Users, Calendar, ClipboardList, Check, X, Trash2, 
  Save, Plus, ShieldCheck, UserPlus, Search, Edit3 
} from 'lucide-react';
import { mockStudents, weeklyMenu, mockRequests } from '../mockData';
import { Student, MenuItem, SkipRequest } from '../types';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'students' | 'menu' | 'requests'>('students');
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [menu, setMenu] = useState<MenuItem[]>(weeklyMenu);
  const [requests, setRequests] = useState<SkipRequest[]>(mockRequests);
  const [searchTerm, setSearchTerm] = useState('');

  // Tab Button Component
  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all duration-200 ${
        activeTab === id 
          ? 'bg-slate-900 text-white shadow-lg shadow-slate-200 scale-105' 
          : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  // Student Handlers
  const toggleStudentStatus = (id: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s));
  };

  const deleteStudent = (id: string) => {
    if (confirm('Are you sure you want to remove this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  // Request Handlers
  const handleRequest = (id: string, status: 'approved' | 'rejected') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 text-emerald-600 font-bold uppercase tracking-widest text-[11px] mb-2">
            <ShieldCheck size={14} />
            Administrator Control
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">System Management</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0">
          <TabButton id="students" label="Students" icon={Users} />
          <TabButton id="menu" label="Menu" icon={Calendar} />
          <TabButton id="requests" label="Requests" icon={ClipboardList} />
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200/60 shadow-sm overflow-hidden">
        {activeTab === 'students' && (
          <div className="animate-in fade-in duration-300">
            <div className="p-8 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/30">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Filter students..."
                  className="pl-12 pr-4 py-3 w-full border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all font-medium text-slate-700"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all text-sm shadow-lg shadow-emerald-100">
                <UserPlus size={18} />
                Add Student
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-50">
                    <th className="px-8 py-5">Student Details</th>
                    <th className="px-8 py-5">Current Status</th>
                    <th className="px-8 py-5">Team</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map(student => (
                    <tr key={student.id} className="hover:bg-slate-50/50 transition-all group">
                      <td className="px-8 py-6">
                        <div className="font-bold text-slate-900">{student.name}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Room: {student.room}</div>
                      </td>
                      <td className="px-8 py-6">
                        <button 
                          onClick={() => toggleStudentStatus(student.id)}
                          className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                            student.status === 'active' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                              : 'bg-rose-50 text-rose-700 border-rose-100'
                          }`}
                        >
                          {student.status}
                        </button>
                      </td>
                      <td className="px-8 py-6 font-bold text-slate-600 text-sm">{student.team}</td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => deleteStudent(student.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="p-8 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-extrabold text-slate-900">Weekly Menu Master List</h3>
              <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-xl shadow-slate-100">
                <Save size={18} />
                Save Changes
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menu.map((item, idx) => (
                <div key={item.day} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-black text-slate-900">{item.day}</span>
                    <span className="text-[10px] font-bold text-emerald-600">Day {idx + 1}</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Breakfast</label>
                      <input 
                        className="w-full bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 focus:border-emerald-500 focus:outline-none transition-all"
                        defaultValue={item.breakfast}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Lunch</label>
                      <input 
                        className="w-full bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 focus:border-emerald-500 focus:outline-none transition-all"
                        defaultValue={item.lunch}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Dinner</label>
                      <input 
                        className="w-full bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 focus:border-emerald-500 focus:outline-none transition-all"
                        defaultValue={item.dinner}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="animate-in fade-in duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
              <h3 className="text-xl font-extrabold text-slate-900">Duty Skip Requests</h3>
              <div className="px-4 py-1.5 bg-rose-100 text-rose-700 rounded-full text-xs font-black uppercase tracking-wider">
                {requests.filter(r => r.status === 'pending').length} Action Required
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {requests.map(request => (
                <div key={request.id} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-slate-50/50 transition-all">
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                      request.status === 'pending' ? 'bg-amber-100 text-amber-600' : 
                      request.status === 'approved' ? 'bg-emerald-100 text-emerald-600' : 
                      'bg-rose-100 text-rose-600'
                    }`}>
                      <ClipboardList size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900">{request.studentName}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">• {request.date}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-500 mt-1 italic">"{request.reason}"</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {request.status === 'pending' ? (
                      <>
                        <button 
                          onClick={() => handleRequest(request.id, 'approved')}
                          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-xs hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-50"
                        >
                          <Check size={16} strokeWidth={3} />
                          Approve
                        </button>
                        <button 
                          onClick={() => handleRequest(request.id, 'rejected')}
                          className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-600 rounded-xl font-bold text-xs hover:bg-rose-100 transition-all border border-rose-100"
                        >
                          <X size={16} strokeWidth={3} />
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                        request.status === 'approved' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                          : 'bg-rose-50 text-rose-700 border-rose-100'
                      }`}>
                        {request.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {requests.length === 0 && (
              <div className="py-24 text-center text-slate-400 font-bold">
                No requests found in the archive.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
