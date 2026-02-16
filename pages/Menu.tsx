
import React from 'react';
import { Calendar, Download, Printer } from 'lucide-react';
import { weeklyMenu } from '../mockData';

const Menu: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Weekly Menu</h2>
          <p className="text-slate-500 mt-1">Complete food schedule for the week</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Printer size={16} />
            Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm transition-colors shadow-sm">
            <Download size={16} />
            Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {weeklyMenu.map((menu) => (
          <div key={menu.day} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Calendar size={16} className="text-blue-500" />
                {menu.day}
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Breakfast</span>
                <p className="text-sm text-slate-700 font-medium mt-0.5">{menu.breakfast}</p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Lunch</span>
                <p className="text-sm text-slate-700 font-medium mt-0.5">{menu.lunch}</p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Dinner</span>
                <p className="text-sm text-slate-700 font-medium mt-0.5">{menu.dinner}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
