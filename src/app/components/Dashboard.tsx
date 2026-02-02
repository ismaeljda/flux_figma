import React from 'react';
import { motion } from 'framer-motion';
import { BloomChat } from '@/app/components/BloomChat';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Layout, 
  ChevronRight,
  Settings,
  MoreVertical,
  Play
} from 'lucide-react';
import { AppStep } from '@/app/App';

interface DashboardProps {
  onNavigate: (step: AppStep) => void;
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
      {/* Navbar Premium */}
      <nav className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-300/50">
                  <span className="text-white font-black text-lg">B</span>
                </div>
                <div>
                  <h1 className="text-xl font-black text-slate-900">Bloumy</h1>
                  <p className="text-xs text-slate-500 font-semibold">Marketing Intelligence</p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-1 bg-slate-100 rounded-xl p-1">
                <button className="px-4 py-2 bg-white text-slate-900 font-bold text-sm rounded-lg shadow-sm">
                  Dashboard
                </button>
                <button className="px-4 py-2 text-slate-600 font-semibold text-sm hover:text-slate-900 transition-colors">
                  Campagnes
                </button>
                <button
                  onClick={() => onNavigate('audit-intro')}
                  className="px-4 py-2 text-slate-600 font-semibold text-sm hover:text-slate-900 transition-colors"
                >
                  Audit
                </button>
                <button className="px-4 py-2 text-slate-600 font-semibold text-sm hover:text-slate-900 transition-colors">
                  Analytics
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden md:flex items-center gap-2 px-4 py-2 text-slate-600 font-semibold text-sm hover:text-slate-900 transition-colors">
                <BarChart3 className="w-4 h-4" />
                Rapports
              </button>
              <button className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 hover:text-blue-600 transition-all">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-300/50 cursor-pointer hover:scale-105 transition-transform">
                A
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Header Premium */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
              Bonjour Alex ! 👋
            </h1>
            <p className="text-slate-500 font-semibold flex items-center gap-3">
              <span>Lundi 2 Février 2026</span>
              <span className="text-slate-300">•</span>
              <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold">
                FitZone Studio
              </span>
            </p>
          </div>
          <div className="flex gap-3">
            <button className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-all hover:shadow-md">
              <Settings className="w-6 h-6" />
            </button>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black shadow-xl shadow-blue-300/50">
              A
            </div>
          </div>
        </div>

        <BloomChat message="Salut ! Voici ton résumé du jour. Tes campagnes Meta performent bien, mais j'ai détecté une opportunité sur le mobile 📱" />

        {/* Goal Progression Card Premium */}
        <div className="bg-gradient-to-br from-white to-blue-50/50 p-8 rounded-[40px] border border-slate-200 shadow-xl shadow-blue-100/50 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/20 blur-3xl rounded-full"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <h2 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Target className="w-4 h-4" /> OBJECTIF FÉVRIER 2026
              </h2>
              <p className="text-2xl font-black text-slate-900 mb-1">145 nouvelles inscriptions</p>
              <p className="text-sm text-slate-500 font-semibold">Deadline: 28/02/2026 • 26 jours restants</p>
            </div>
            <div className="text-right bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
              <span className="text-4xl font-black bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">62%</span>
              <p className="text-xs font-bold text-green-600 flex items-center gap-1 justify-end mt-1">
                <TrendingUp className="w-4 h-4" /> +12 vs semaine dernière
              </p>
            </div>
          </div>
          <div className="space-y-4 relative z-10">
            <div className="h-7 bg-gradient-to-r from-slate-100 to-slate-50 rounded-full overflow-hidden shadow-inner border border-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "62%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-purple-500 shadow-lg relative"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/30"></div>
              </motion.div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-700">90 / 145 inscriptions</span>
              <span className="text-sm font-bold text-green-600 bg-green-50 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                <CheckCircle2 className="w-4 h-4" /> En avance (projection: 152)
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* KPIs Section Premium */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              KPIs de la semaine
            </h2>
            <div className="bg-white rounded-[32px] border border-slate-200 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 px-6 py-4 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Performance vs Cibles</span>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Semaine 5</span>
                </div>
              </div>
              <div className="p-2">
                {[
                  { kpi: "CVR /inscription", actual: "1.38%", target: "2.5%", status: "warning", progress: 55 },
                  { kpi: "CPA Meta Ads", actual: "61€", target: "55€", status: "warning", progress: 89 },
                  { kpi: "ROAS Global", actual: "4.71", target: "5.0", status: "good", progress: 94 },
                  { kpi: "Inscriptions", actual: "90", target: "145", status: "good", progress: 62 },
                ].map((row, i) => (
                  <div key={i} className="p-4 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{row.kpi}</span>
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${row.status === 'good' ? 'bg-green-100' : 'bg-orange-100'}`}>
                        {row.status === 'good' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-orange-500" />
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${row.status === 'good' ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-orange-400 to-amber-500'}`}
                            style={{ width: `${row.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-black text-slate-900">{row.actual}</span>
                        <span className="text-xs text-slate-400 font-semibold">/ {row.target}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button className="w-full py-3 text-blue-600 font-bold text-sm hover:bg-blue-50 rounded-2xl transition-all border border-blue-100 hover:border-blue-200">
              Voir toutes les métriques →
            </button>
          </div>

          {/* Action Plan Premium */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                Plan d'action
              </h2>
              <span className="bg-gradient-to-br from-blue-100 to-purple-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black shadow-sm">
                7/12 complétées
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-red-500" />
                  <p className="text-xs font-black text-red-600 uppercase tracking-widest">Urgent • 3 tâches</p>
                </div>
                {[
                  { task: "Réduire formulaire à 5 champs", time: "30min", priority: "HIGH" },
                  { task: "Optimiser performance mobile", time: "2h", priority: "HIGH" },
                  { task: "Stopper campagne brand_awareness", time: "5min", priority: "HIGH" },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border-2 border-red-100 hover:border-red-200 shadow-lg hover:shadow-xl transition-all group cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-lg border-2 border-slate-300 group-hover:border-blue-500 transition-colors"></div>
                        <div>
                          <span className="font-bold text-slate-800 text-sm block group-hover:text-blue-600 transition-colors">{item.task}</span>
                          <span className="text-xs text-red-600 font-semibold">{item.priority} Priority</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Play className="w-4 h-4 text-blue-500" />
                  <p className="text-xs font-black text-blue-600 uppercase tracking-widest">En cours • 1 tâche</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-2xl border-2 border-blue-200 shadow-lg">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-slate-800">Implémenter CAPI Meta</span>
                    <span className="text-blue-600 font-black text-lg">68%</span>
                  </div>
                  <div className="h-2.5 bg-white rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-[68%] rounded-full shadow-lg"></div>
                  </div>
                  <p className="text-xs text-slate-600 font-semibold mt-2">Estimation: 2 jours restants</p>
                </div>
              </div>
            </div>
            <button className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-2xl transition-all border border-slate-200">
              Voir toutes les actions ({12})
            </button>
          </div>
        </div>

        {/* Bloom Alert Premium */}
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 p-8 rounded-[40px] text-white flex flex-col md:flex-row gap-8 relative overflow-hidden shadow-2xl shadow-blue-300/50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400/10 blur-3xl rounded-full translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 blur-3xl rounded-full -translate-x-20 translate-y-20"></div>
          <div className="flex-1 space-y-5 relative z-10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
                <TrendingUp className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-xs font-black text-blue-200 uppercase tracking-widest">💡 Insight Bloom</p>
                  <span className="bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full text-[10px] font-black">NOUVEAU</span>
                </div>
                <h3 className="text-2xl font-black leading-tight">Audience Female 25-34 sous-exploitée !</h3>
              </div>
            </div>
            <p className="text-blue-50 leading-relaxed font-medium text-base">
              Votre meilleure audience (ROAS 5.62, CPA 52€) ne reçoit que 32% du budget. Réallouer +25% du budget vers cette audience pourrait générer un impact significatif.
            </p>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
              <p className="text-sm font-semibold text-blue-100 mb-1">Impact estimé:</p>
              <p className="text-2xl font-black">+4 872€ revenus/mois</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="bg-white text-blue-600 font-black px-8 py-4 rounded-xl shadow-xl shadow-blue-900/50 hover:bg-blue-50 hover:scale-105 transition-all">
                🚀 Appliquer la recommandation
              </button>
              <button className="bg-blue-500/50 backdrop-blur-sm border border-white/20 text-white font-bold px-6 py-4 rounded-xl hover:bg-blue-400/50 transition-all">
                Détails
              </button>
            </div>
          </div>
        </div>

        {/* Campaigns Section Premium */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <span className="text-4xl">📊</span> Mes campagnes
            </h2>
            <button
              onClick={() => onNavigate('campaign-wizard')}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-2xl shadow-xl shadow-blue-300/50 transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="w-5 h-5" /> Créer campagne
            </button>
          </div>

        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex gap-6">
            <button className="text-sm font-black text-blue-600 border-b-2 border-blue-600 pb-1">Toutes</button>
            <button className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Actives</button>
            <button className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">En pause</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Campagne</th>
                  <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Budget</th>
                  <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Conv.</th>
                  <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">CPA</th>
                  <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { name: "Lead Gen Founders", budget: "1,200€", conv: "18", cpa: "32€", status: "Active" },
                  { name: "Retargeting Visitors", budget: "300€", conv: "5", cpa: "23€", status: "Active" },
                  { name: "Lookalike 1% SaaS", budget: "PAUSE", conv: "-", cpa: "-", status: "Pause" },
                ].map((camp, i) => (
                  <tr 
                    key={i} 
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                    onClick={() => onNavigate('tracking-view')}
                  >
                    <td className="p-6">
                      <p className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{camp.name}</p>
                    </td>
                    <td className="p-6 text-center text-slate-500 font-bold">{camp.budget}</td>
                    <td className="p-6 text-center text-slate-500 font-bold">{camp.conv}</td>
                    <td className="p-6 text-center font-black text-slate-900">{camp.cpa}</td>
                    <td className="p-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${camp.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                        {camp.status}
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors inline-block" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </div>

        {/* Landing Pages Section Premium */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <span className="text-4xl">🌐</span> Landing Pages
            </h2>
            <button
              onClick={() => onNavigate('lp-wizard')}
              className="flex items-center gap-2 bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600 text-white font-bold py-3 px-6 rounded-2xl shadow-xl shadow-slate-300/50 transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="w-5 h-5" /> Créer nouvelle LP
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { page: "/lp/founders", visits: "1,840", conv: "18", cvr: "2.9%", score: "78", trend: "+12%" },
              { page: "/lp/retargeting", visits: "480", conv: "5", cvr: "2.6%", score: "81", trend: "+8%" },
              { page: "Homepage", visits: "520", conv: "1", cvr: "0.5%", score: "65", trend: "-3%" },
            ].map((lp, i) => (
              <div key={i} className="bg-white p-8 rounded-[32px] border-2 border-slate-100 shadow-xl hover:shadow-2xl hover:border-blue-200 transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/20 blur-3xl rounded-full translate-x-12 -translate-y-12 group-hover:bg-blue-200/30 transition-colors"></div>
                <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black text-slate-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">{lp.page}</h3>
                      <div className="flex items-center gap-2">
                        <Layout className="w-3 h-3 text-slate-400" />
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{lp.visits} visites</p>
                      </div>
                    </div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg shadow-lg ${parseInt(lp.score) > 80 ? 'bg-gradient-to-br from-green-100 to-emerald-100 text-green-700 shadow-green-200/50' : parseInt(lp.score) > 70 ? 'bg-gradient-to-br from-blue-100 to-purple-100 text-blue-700 shadow-blue-200/50' : 'bg-gradient-to-br from-orange-100 to-amber-100 text-orange-700 shadow-orange-200/50'}`}>
                      {lp.score}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t-2 border-slate-100">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">CVR</p>
                      <p className="font-black text-slate-900 text-xl">{lp.cvr}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Conv.</p>
                      <p className="font-black text-slate-900 text-xl">{lp.conv}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Trend</p>
                      <p className={`font-black text-xl ${lp.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{lp.trend}</p>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-slate-50 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 font-bold text-sm rounded-xl transition-all border border-slate-100 group-hover:border-blue-200 flex items-center justify-center gap-2">
                    Voir détails <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
