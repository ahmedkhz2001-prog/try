import React, { useState } from 'react';
import { Calculator, PieChart, Home } from 'lucide-react';
import { StandardCalculator } from './components/StandardCalculator';
import { BalloonCalculator } from './components/BalloonCalculator';

enum Tab {
  STANDARD = 'STANDARD',
  BALLOON = 'BALLOON'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.STANDARD);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Navbar */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-500 p-2 rounded-lg">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">Aqari Pro</h1>
              <p className="text-xs text-slate-400">حاسبة الاستثمار العقاري الذكية</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        
        {/* Intro */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-3">حساب خطط الدفع</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            اختر نوع الحساب المناسب لمشروعك. يمكنك حساب الأقساط الثابتة أو تصميم خطة دفع مخصصة بدفعات سنوية.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 inline-flex">
            <button
              onClick={() => setActiveTab(Tab.STANDARD)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeTab === Tab.STANDARD
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Calculator className="w-4 h-4" />
              حساب الأقساط (عادي)
            </button>
            <button
              onClick={() => setActiveTab(Tab.BALLOON)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeTab === Tab.BALLOON
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <PieChart className="w-4 h-4" />
              حساب الدفعات السنوية
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="animate-fade-in-up">
          {activeTab === Tab.STANDARD ? <StandardCalculator /> : <BalloonCalculator />}
        </div>

      </main>

      {/* Footer */}
      <footer className="text-center text-slate-400 text-sm mt-12 mb-6">
        <p>© {new Date().getFullYear()} Aqari Pro. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};

export default App;