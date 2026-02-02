import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BloomChat } from '@/app/components/BloomChat';
import { 
  Target, 
  ArrowRight, 
  Calendar, 
  Trophy, 
  BarChart2, 
  CheckCircle2, 
  Clock,
  TrendingUp,
  Layout,
  Zap
} from 'lucide-react';
import { AppStep } from '@/app/App';

interface GoalDefinitionProps {
  step: string;
  onNext: (step: AppStep) => void;
}

export const GoalDefinition = ({ step, onNext }: GoalDefinitionProps) => {
  const [metric, setMetric] = useState('MRR');

  const renderIntro = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold">Définition des Objectifs</h2>
      <BloomChat 
        message={
          <>
            Maintenant qu'on a analysé la situation actuelle, on va définir où tu veux aller.<br />
            Je vais t'aider à créer des objectifs SMART et à les lier à des KPIs mesurables.
          </>
        } 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          "Objectif ultime (6-12 mois)",
          "Objectif 90 jours (trimestre)",
          "Objectif du mois (court-terme)",
          "KPIs mesurables",
          "Actions concrètes"
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
              {i + 1}
            </div>
            <span className="font-medium text-slate-700">{item}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 p-4 bg-blue-50 text-blue-800 rounded-2xl font-bold">
        <Clock className="w-5 h-5" /> Temps estimé: 10 minutes
      </div>

      <button 
        onClick={() => onNext('goals-ultimate')}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 text-lg flex items-center justify-center gap-2"
      >
        Commencer 🚀
      </button>
    </div>
  );

  const renderUltimate = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="bg-slate-900 text-white p-8 rounded-[40px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-3xl rounded-full translate-x-10 -translate-y-10" />
        <Trophy className="w-12 h-12 text-blue-400 mb-6" />
        <h2 className="text-3xl font-bold mb-2">Objectif Ultime</h2>
        <p className="text-slate-400">Ta vision long-terme (6-12 mois)</p>
      </div>

      <BloomChat message="L'objectif ultime, c'est ta 'North Star Metric' - la métrique qui résume le mieux ton succès." />

      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['ARR', 'MRR', 'Clients Payants', 'Chiffre d\'Affaires', 'Leads'].map((m) => (
            <button 
              key={m}
              onClick={() => setMetric(m)}
              className={`p-4 rounded-2xl border-2 font-bold transition-all ${metric === m ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-100 bg-white text-slate-500'}`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Valeur Cible</label>
            <input type="text" placeholder="ex: 10,000" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-lg" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Deadline</label>
            <input type="date" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold" />
          </div>
        </div>
      </div>

      <div className="p-5 bg-orange-50 border border-orange-100 rounded-3xl flex items-start gap-4">
        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shrink-0">
          <Zap className="text-white w-5 h-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-orange-900 mb-1">RECO BLOOM</p>
          <p className="text-sm text-orange-800 leading-relaxed">
            Basé sur ton analyse, tu es actuellement à ~3,2k€ MRR. Un objectif réaliste serait 10k€ MRR en 6 mois.
          </p>
        </div>
      </div>

      <button 
        onClick={() => onNext('goals-90d')}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-2xl shadow-lg text-lg flex items-center justify-center gap-2"
      >
        Valider →
      </button>
    </div>
  );

  const render90Days = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="bg-blue-600 text-white p-8 rounded-[40px] relative overflow-hidden">
        <Calendar className="w-12 h-12 text-blue-200 mb-6" />
        <h2 className="text-3xl font-bold mb-2">Objectif 90 Jours</h2>
        <p className="text-blue-100">Trimestriel (Q1 2026)</p>
      </div>

      <BloomChat message="Pour atteindre 10k€ MRR en 6 mois, tu as besoin d'un objectif intermédiaire à 90 jours." />

      <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
          <p className="font-bold text-blue-900 mb-2">Objectif 90j recommandé:</p>
          <p className="text-xl font-extrabold text-blue-600">Atteindre 5k€ MRR (50 clients × 99€)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-slate-400 font-bold uppercase mb-1">Besoin estimé</p>
            <p className="font-bold text-slate-700 text-lg">~150 signups qualifiés</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-slate-400 font-bold uppercase mb-1">Budget cible</p>
            <p className="font-bold text-slate-700 text-lg">~3,000€ (CPA 20€)</p>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Métrique</label>
            <input type="text" defaultValue="Signups qualifiés" className="w-full p-4 bg-white border border-slate-200 rounded-2xl" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Valeur</label>
              <input type="text" defaultValue="150" className="w-full p-4 bg-white border border-slate-200 rounded-2xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Deadline</label>
              <input type="text" defaultValue="02/05/2026" className="w-full p-4 bg-white border border-slate-200 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onNext('goals-month')}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-2xl shadow-lg text-lg flex items-center justify-center gap-2"
      >
        Valider →
      </button>
    </div>
  );

  const renderMonth = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="bg-slate-100 p-8 rounded-[40px]">
        <Clock className="w-12 h-12 text-slate-400 mb-6" />
        <h2 className="text-3xl font-bold mb-2">Objectif du Mois</h2>
        <p className="text-slate-500">Court-terme (Février 2026)</p>
      </div>

      <BloomChat message="Pour atteindre 150 signups en 90j, tu as besoin de ~50 signups/mois." />

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Objectif M1</p>
            <p className="text-3xl font-black text-blue-600">50</p>
            <p className="text-sm font-bold text-slate-700">Signups Qualifiés</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Baseline Actuelle</p>
            <p className="text-3xl font-black text-slate-400">17</p>
            <p className="text-sm font-bold text-slate-700">Signups Qualifiés</p>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onNext('goals-kpis')}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-2xl shadow-lg text-lg flex items-center justify-center gap-2"
      >
        Valider →
      </button>
    </div>
  );

  const renderKPIs = () => (
    <div className="space-y-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold flex items-center gap-3">
        <BarChart2 className="text-blue-600" /> KPIs Alignés (Objectif M1)
      </h2>
      
      <BloomChat message="Pour atteindre 50 signups qualifiés, voici les KPIs intermédiaires à suivre." />

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest">KPI</th>
                <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Actuel</th>
                <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Cible</th>
                <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Écart</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { kpi: "Trafic LP", actual: "2,340", target: "3,500", diff: "+50%", color: "text-blue-600" },
                { kpi: "CVR Landing Page", actual: "1.8%", target: "4.0%", diff: "+122%", color: "text-green-600" },
                { kpi: "CPA", actual: "45€", target: "20€", diff: "-56%", color: "text-red-500" },
                { kpi: "Budget / mois", actual: "2,400€", target: "1,000€", diff: "-58%", color: "text-blue-600" },
                { kpi: "Signups Totaux", actual: "52", target: "125", diff: "+140%", color: "text-slate-900" },
                { kpi: "Signups Qualifiés", actual: "17", target: "50", diff: "+194%", color: "text-blue-600", highlight: true },
              ].map((row, i) => (
                <tr key={i} className={row.highlight ? 'bg-blue-50/50' : ''}>
                  <td className="p-6">
                    <span className={`font-bold ${row.highlight ? 'text-blue-900 text-lg' : 'text-slate-700'}`}>{row.kpi}</span>
                  </td>
                  <td className="p-6 text-center text-slate-400 font-medium">{row.actual}</td>
                  <td className="p-6 text-center text-slate-900 font-black">{row.target}</td>
                  <td className={`p-6 text-center font-black ${row.color}`}>{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "CVR Landing Page", val: "1.8% → 4%" },
          { label: "CPA", val: "45€ → 20€" },
          { label: "Trafic Qualifié", val: "2,340 → 3,500" }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
              <Target className="text-blue-600 w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">{item.label}</p>
              <p className="font-bold text-slate-900">{item.val}</p>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => onNext('goals-plan')}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 text-lg"
      >
        Valider ces KPIs →
      </button>
    </div>
  );

  const renderPlan = () => (
    <div className="space-y-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold flex items-center gap-3">
        <CheckCircle2 className="text-green-600" /> Plan d'Action (KPI par KPI)
      </h2>

      <BloomChat message="Pour chaque KPI, voici les actions concrètes à faire." />

      <div className="space-y-12">
        {[
          {
            kpi: "KPI #1: CVR Landing Page (1.8% → 4%)",
            actions: [
              { task: "Ajouter CTA above fold", impact: "+1.2% CVR", time: "15 min" },
              { task: "Simplifier form (5→3 champs)", impact: "+0.8% CVR", time: "10 min" },
              { task: "Optimiser mobile", impact: "+1.5% CVR", time: "2h" },
              { task: "Ajouter urgence/scarcity", impact: "+0.5% CVR", time: "30 min" }
            ],
            color: "blue"
          },
          {
            kpi: "KPI #2: CPA (45€ → 20€)",
            actions: [
              { task: "Pause audience 45-54 ans", impact: "CPA -18€", time: "2 min" },
              { task: "Réduire budget mobile à 20%", impact: "CPA -5€", time: "5 min" },
              { task: "Dupliquer audience 25-34 ans", impact: "CPA -2€", time: "10 min" }
            ],
            color: "red"
          }
        ].map((section, i) => (
          <div key={i} className="space-y-4">
            <div className={`p-4 rounded-2xl font-black uppercase tracking-widest text-sm bg-slate-50 border border-slate-100 flex items-center gap-3`}>
              <div className={`w-2 h-2 rounded-full ${section.color === 'blue' ? 'bg-blue-600' : 'bg-red-600'}`} />
              {section.kpi}
            </div>
            <div className="grid grid-cols-1 gap-3">
              {section.actions.map((act, j) => (
                <div key={j} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-lg border-2 border-slate-200 flex items-center justify-center group-hover:border-blue-500" />
                    <span className="font-bold text-slate-700">{act.task}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={`text-sm font-black ${section.color === 'blue' ? 'text-green-600' : 'text-blue-600'}`}>Impact: {act.impact}</span>
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {act.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => onNext('goals-recap')}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 text-lg"
      >
        Créer mon plan complet →
      </button>
    </div>
  );

  const renderRecap = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-4xl font-black text-slate-900">Tes objectifs sont définis !</h2>
      </div>

      <div className="space-y-4">
        {[
          { label: "🏆 OBJECTIF ULTIME", val: "10,000€ MRR en 6 mois (30/08/2026)" },
          { label: "📅 OBJECTIF 90 JOURS", val: "150 signups qualifiés (02/05/2026)" },
          { label: "📆 OBJECTIF MOIS 1", val: "50 signups qualifiés (28/02/2026)" }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
            <p className="font-bold text-slate-800 text-lg">{item.val}</p>
          </div>
        ))}

        <div className="bg-blue-600 p-8 rounded-[40px] text-white space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-black uppercase tracking-widest text-sm text-blue-100">PLAN D'ACTION</h3>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">10 actions priorisées</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex-1 space-y-1">
              <p className="text-2xl font-black">+194%</p>
              <p className="text-xs font-bold text-blue-200">Impact estimé (signups qualifiés)</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button 
          onClick={() => onNext('dashboard')}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-2xl shadow-xl text-lg"
        >
          🚀 Accéder au dashboard
        </button>
        <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-5 rounded-2xl">
          Télécharger le plan PDF
        </button>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="pb-20"
    >
      {step === 'goals-intro' && renderIntro()}
      {step === 'goals-ultimate' && renderUltimate()}
      {step === 'goals-90d' && render90Days()}
      {step === 'goals-month' && renderMonth()}
      {step === 'goals-kpis' && renderKPIs()}
      {step === 'goals-plan' && renderPlan()}
      {step === 'goals-recap' && renderRecap()}
    </motion.div>
  );
};
