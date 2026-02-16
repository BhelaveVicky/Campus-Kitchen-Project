
import React from 'react';
import { Users, UtensilsCrossed, CalendarDays, ClipboardCheck, Clock } from 'lucide-react';
import StatCard from '../components/StatCard';
import { mockStudents, weeklyMenu } from '../mockData';

const Dashboard: React.FC = () => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = today.toLocaleDateString('en-US', options);
  const currentDay = today.toLocaleDateString('en-US', { weekday: 'long' });
  
  const todayMenu = weeklyMenu.find(m => m.day === currentDay) || weeklyMenu[0];
  const activeStudents = mockStudents.filter(s => s.status === 'active').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Kitchen Dashboard</h2>
          <p className="text-slate-500 mt-1">Today's menu and kitchen team</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm text-slate-600 font-medium">
          <CalendarDays size={18} className="text-blue-500" />
          {formattedDate}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Menu Box */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <UtensilsCrossed className="text-orange-500" size={24} />
            <h3 className="text-lg font-bold text-slate-800">Today's Menu</h3>
          </div>
          <p className="text-sm text-slate-500 mb-4">Meals for {currentDay}</p>
          <div className="space-y-4">
            <div className="flex items-start justify-between p-3 bg-slate-50 rounded-lg">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Breakfast</p>
                <p className="text-slate-800 font-medium">{todayMenu.breakfast}</p>
              </div>
              <Clock size={16} className="text-slate-300 mt-1" />
            </div>
            <div className="flex items-start justify-between p-3 bg-slate-50 rounded-lg">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Lunch</p>
                <p className="text-slate-800 font-medium">{todayMenu.lunch}</p>
              </div>
              <Clock size={16} className="text-slate-300 mt-1" />
            </div>
            <div className="flex items-start justify-between p-3 bg-slate-50 rounded-lg">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dinner</p>
                <p className="text-slate-800 font-medium">{todayMenu.dinner}</p>
              </div>
              <Clock size={16} className="text-slate-300 mt-1" />
            </div>
          </div>
        </div>

        {/* Today's Kitchen Team Box */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Users className="text-blue-500" size={24} />
            <h3 className="text-lg font-bold text-slate-800">Today's Kitchen Team</h3>
          </div>
          <p className="text-sm text-slate-500 mb-4">Students on duty for today</p>
          <div className="space-y-3">
            {mockStudents.slice(0, 4).map((student, idx) => (
              <div key={student.id} className="flex items-center justify-between p-3 border-b border-slate-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${idx % 2 === 0 ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{student.name}</p>
                    <p className="text-xs text-slate-500">Room: {student.room}</p>
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded-full text-slate-600">
                  {student.team}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Students" value={mockStudents.length} icon={Users} color="blue" />
        <StatCard label="Active Students" value={activeStudents} icon={ClipboardCheck} color="green" />
        <StatCard label="Kitchen Teams" value={4} icon={UtensilsCrossed} color="orange" />
        <StatCard label="Menu Items" value={weeklyMenu.length * 3} icon={CalendarDays} color="purple" />
      </div>
    </div>
  );
};

export default Dashboard;
