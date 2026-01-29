import React from 'react';
import { APPS } from '../../constants';
import { Code, BookOpen, Users, TrendingUp, Zap } from 'lucide-react';

const AppBadgeCard: React.FC<{ app: any }> = ({ app }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'code': return <Code className="w-8 h-8" />;
      case 'book': return <BookOpen className="w-8 h-8" />;
      case 'users': return <Users className="w-8 h-8" />;
      case 'trending-up': return <TrendingUp className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center transition-all duration-500 hover:-translate-y-2 no-underline"
    >
      <div className="relative mb-5 p-2">
        <div className="absolute inset-0 bg-brand/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
        <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-[2.2rem] border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.04)] flex items-center justify-center text-brand transition-all duration-500 group-hover:shadow-[0_25px_50px_rgba(2,161,255,0.2)] group-hover:scale-110 relative z-10 overflow-hidden">
          <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="transform transition-transform duration-500 group-hover:scale-110">
            {getIcon(app.icon)}
          </div>
        </div>
        <div className="absolute top-0 right-0 px-2.5 py-1 bg-brand text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20">
          Launch
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-base font-black text-slate-900 tracking-tight group-hover:text-brand transition-colors">
          {app.title}
        </h3>
        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mt-1 block">
          {app.badge}
        </span>
      </div>
    </a>
  );
};

const Apps: React.FC = () => (
  <section className="py-24 bg-slate-50/40 border-y border-slate-50">
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-6">The Ecosystem.</h2>
        <div className="w-20 h-2 bg-brand mx-auto rounded-full mb-8" />
        <p className="max-w-md mx-auto text-slate-400 text-xs font-black uppercase tracking-[0.25em]">Interconnected high-impact solutions</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 max-w-6xl mx-auto">
        {APPS.map((app, idx) => (
          <AppBadgeCard app={app} key={app.id} />
        ))}
      </div>
    </div>
  </section>
);

export default Apps;
