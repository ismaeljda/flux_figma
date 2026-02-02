import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BloomChat } from '@/app/components/BloomChat';
import { 
  Target, 
  ArrowRight, 
  ChevronLeft, 
  CheckCircle2, 
  Layout, 
  Settings, 
  Megaphone, 
  Plus, 
  Zap, 
  Clock, 
  ArrowUpRight, 
  Smartphone, 
  Monitor, 
  Eye, 
  Send,
  PenTool,
  BarChart2,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { AppStep } from '@/app/App';

interface CampaignWizardProps {
  step: AppStep;
  onNavigate: (step: AppStep) => void;
}

export const CampaignWizard = ({ step, onNavigate }: CampaignWizardProps) => {
  const [wizardStep, setWizardStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  // Campaign Wizard Views
  const renderCampaignCreation = () => {
    switch(wizardStep) {
      case 1: return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
          <BloomChat message="Je vais t'aider à configurer une campagne alignée avec ton objectif." />
          <div className="space-y-6">
            <h3 className="text-xl font-black text-slate-800">🎯 Étape 1/5: Objectif de la campagne</h3>
            <p className="text-sm text-slate-500 font-medium">Ta campagne vise à:</p>
            <div className="space-y-3">
              {[
                "Générer des signups qualifiés",
                "Retargeting (visiteurs non-convertis)",
                "Notoriété / Trafic"
              ].map((goal, i) => (
                <button key={i} className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-between group hover:border-blue-200 transition-all">
                  <span className="font-bold text-slate-700">{goal}</span>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-200 group-hover:border-blue-500" />
                </button>
              ))}
              <div className="p-5 bg-white border-2 border-slate-100 rounded-2xl flex items-center gap-4">
                <span className="text-slate-400 font-bold text-sm uppercase">Autre:</span>
                <input type="text" className="flex-1 outline-none bg-transparent" placeholder="..." />
              </div>
            </div>
          </div>
          <button onClick={() => setWizardStep(2)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center gap-2">
            Suivant <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      );
      case 2: return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
          <h3 className="text-xl font-black text-slate-800">🎯 Étape 2/5: Configuration</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Nom de la campagne</label>
              <input type="text" defaultValue="Lead Gen - Growth Marketers" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Budget mensuel (€)</label>
              <input type="text" defaultValue="1,000" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Plateforme</label>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 bg-blue-50 border-2 border-blue-600 rounded-2xl flex items-center justify-between">
                  <span className="font-black text-blue-700">Meta Ads</span>
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                </button>
                <button className="p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl flex items-center justify-between opacity-50 cursor-not-allowed">
                  <span className="font-black text-slate-400">Google Ads</span>
                  <span className="text-[10px] font-black text-slate-300 uppercase">Bientôt</span>
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setWizardStep(1)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl">Retour</button>
            <button onClick={() => setWizardStep(3)} className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl">Suivant</button>
          </div>
        </div>
      );
      case 3: return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
          <h3 className="text-xl font-black text-slate-800">🎯 Étape 3/5: Audience</h3>
          <BloomChat message="Basé sur ton objectif, je te recommande cette audience:" />
          <div className="bg-blue-50 p-6 rounded-[32px] border border-blue-100 space-y-4">
            <div className="flex items-center gap-3 text-blue-600 font-black text-sm uppercase tracking-widest">
              <CheckCircle2 className="w-5 h-5" /> Audience recommandée
            </div>
            <ul className="space-y-2">
              <li className="flex justify-between items-center text-sm"><span className="text-blue-700 font-bold">Âge:</span> <span className="font-black text-blue-900">25-34 ans</span></li>
              <li className="flex justify-between items-center text-sm"><span className="text-blue-700 font-bold">Localisation:</span> <span className="font-black text-blue-900">France</span></li>
              <li className="flex justify-between items-center text-sm"><span className="text-blue-700 font-bold">Intérêts:</span> <span className="font-black text-blue-900">SaaS, Marketing, Growth</span></li>
              <li className="flex justify-between items-center text-sm"><span className="text-blue-700 font-bold">Fonction:</span> <span className="font-black text-blue-900">Founder, Growth Marketer</span></li>
            </ul>
            <div className="pt-4 border-t border-blue-200 flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-blue-400 uppercase">CPA ESTIMÉ</p>
                <p className="text-2xl font-black text-blue-900">22€</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-blue-400 uppercase">TAILLE</p>
                <p className="text-lg font-black text-blue-900">~850,000</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <button className="w-full p-4 bg-white border-2 border-blue-600 rounded-2xl flex items-center justify-between">
              <span className="font-bold text-blue-700">Utiliser cette audience ✅</span>
              <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white"><CheckCircle2 className="w-4 h-4" /></div>
            </button>
            <button className="w-full p-4 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-between opacity-60">
              <span className="font-bold text-slate-500">Personnaliser</span>
            </button>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setWizardStep(2)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl">Retour</button>
            <button onClick={() => setWizardStep(4)} className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl">Suivant</button>
          </div>
        </div>
      );
      case 4: return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
          <h3 className="text-xl font-black text-slate-800">🎯 Étape 4/5: Landing Page</h3>
          <p className="text-sm text-slate-500 font-medium">Cette campagne doit pointer vers:</p>
          <div className="space-y-3">
            <div className="p-5 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><Layout className="w-5 h-5" /></div>
                <div>
                  <p className="font-bold text-slate-700">Landing page existante</p>
                  <p className="text-xs text-slate-400">Sélectionner parmi 12 pages</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-slate-200" />
            </div>
            <div className="p-5 bg-blue-50 border-2 border-blue-600 rounded-2xl flex items-center justify-between group cursor-pointer shadow-lg shadow-blue-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white"><Zap className="w-5 h-5" /></div>
                <div>
                  <p className="font-bold text-blue-900">Créer une nouvelle LP</p>
                  <p className="text-xs text-blue-600 font-bold">Je vais te générer une LP optimisée</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-blue-600 border-2 border-blue-600 flex items-center justify-center text-white"><CheckCircle2 className="w-4 h-4" /></div>
            </div>
          </div>
          <BloomChat message="Je te recommande de créer une LP dédiée pour cette audience (Growth Marketers) pour maximiser ton ROI." />
          <div className="flex gap-4">
            <button onClick={() => setWizardStep(3)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl">Retour</button>
            <button onClick={() => setWizardStep(5)} className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl">Suivant</button>
          </div>
        </div>
      );
      case 5: return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
          <h3 className="text-xl font-black text-slate-800">🎯 Étape 5/5: Récapitulatif</h3>
          <div className="bg-slate-900 text-white p-8 rounded-[40px] space-y-6 shadow-2xl shadow-slate-300">
            <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/10 pb-4">Résumé Campagne</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
              <div><p className="text-[10px] text-slate-500 font-black uppercase mb-1">Nom</p><p className="font-bold">Lead Gen - Growth Marketers</p></div>
              <div><p className="text-[10px] text-slate-500 font-black uppercase mb-1">Objectif</p><p className="font-bold">Signups qualifiés</p></div>
              <div><p className="text-[10px] text-slate-500 font-black uppercase mb-1">Budget</p><p className="font-bold">1,000€/mois</p></div>
              <div><p className="text-[10px] text-slate-500 font-black uppercase mb-1">Plateforme</p><p className="font-bold">Meta Ads</p></div>
              <div><p className="text-[10px] text-slate-500 font-black uppercase mb-1">CPA Estimé</p><p className="text-blue-400 font-black text-xl">22€</p></div>
              <div><p className="text-[10px] text-slate-500 font-black uppercase mb-1">Conv. Estimées</p><p className="text-green-400 font-black text-xl">45/mois</p></div>
            </div>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setWizardStep(4)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-5 rounded-2xl">Modifier</button>
            <button onClick={() => onNavigate('lp-wizard')} className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 text-lg">🚀 Créer la campagne + LP</button>
          </div>
        </div>
      );
    }
  };

  const renderLPWizard = () => {
    if (isGenerating) return (
      <div className="space-y-12 py-20 text-center animate-in fade-in duration-500">
        <div className="relative w-32 h-32 mx-auto">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-0 border-4 border-slate-100 border-t-blue-600 rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Zap className="w-10 h-10 text-blue-600" />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Génération en cours...</h2>
          <div className="max-w-xs mx-auto space-y-2">
            {[
              { label: "Analyse du persona", done: true },
              { label: "Génération du messaging", done: true },
              { label: "Optimisation de la structure", done: true },
              { label: "Génération du design...", done: false, progress: 82 },
            ].map((step, i) => (
              <div key={i} className="flex justify-between items-center text-sm font-bold">
                <span className={step.done ? 'text-green-600' : 'text-slate-400'}>{step.label}</span>
                {step.done ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <span className="text-blue-500">{step.progress}%</span>}
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => setIsGenerating(false)} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold opacity-0 invisible">Preview</button>
        {/* Force end after a bit for demo */}
        {setTimeout(() => setIsGenerating(false), 3000) && null}
      </div>
    );

    return (
      <div className="space-y-8 max-w-2xl mx-auto">
        <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest">
          <PenTool className="w-4 h-4" /> CRÉER LANDING PAGE
        </div>
        <h2 className="text-3xl font-black text-slate-900">Pour: Lead Gen - Growth Marketers</h2>
        <BloomChat message="Je vais générer une LP optimisée pour convertir cette audience." />
        
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Persona cible</label>
              <div className="p-4 bg-blue-50 border-2 border-blue-600 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-blue-900">Sarah, 28 ans, Growth Marketer</p>
                  <p className="text-xs text-blue-600">Pain: Trop d'outils | Objectif: Dashboard tout-en-un</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message principal</label>
              <textarea defaultValue="Arrête de jongler entre 10 outils. Un seul dashboard pour piloter ton marketing." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl min-h-[100px] outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-700" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">CTA Principal</label>
              <input type="text" defaultValue="Rejoindre la waitlist →" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Style</label>
              <div className="grid grid-cols-3 gap-3">
                {['Minimaliste', 'Moderne', 'Corporate'].map((s) => (
                  <button key={s} className={`p-3 rounded-xl border-2 font-bold text-xs ${s === 'Moderne' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-100 bg-white text-slate-400'}`}>{s}</button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={() => setIsGenerating(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-200 text-lg flex items-center justify-center gap-2"
          >
            <Zap className="w-6 h-6" /> 🤖 Générer la LP avec IA
          </button>
        </div>
      </div>
    );
  };

  const renderTrackingView = () => (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center gap-4">
        <button onClick={() => onNavigate('dashboard')} className="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-400 hover:text-slate-600 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest">
            <BarChart2 className="w-4 h-4" /> CAMPAGNE
          </div>
          <h1 className="text-3xl font-black text-slate-900">Lead Gen - Growth Marketers</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "CPA", target: "≤ 22€", real: "19€", status: "success" },
          { label: "CVR LP", target: "≥ 3.5%", real: "4.1%", status: "success" },
          { label: "Signups / sem", target: "10", real: "12", status: "success" },
          { label: "Budget", target: "250€", real: "228€", status: "ontrack" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-12 h-12 flex items-center justify-center rounded-bl-3xl ${stat.status === 'success' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900">{stat.real}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Cible: {stat.target}</span>
            </div>
          </div>
        ))}
      </div>

      <BloomChat message="Bravo ! Cette campagne performe mieux que prévu 🎉. J'ai quelques idées pour passer à la vitesse supérieure." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
            <Eye className="text-blue-600" /> Métriques détaillées (7 jours)
          </h3>
          <div className="space-y-4">
            {[
              { label: "Dépenses", val: "228€" },
              { label: "Impressions", val: "18,340" },
              { label: "Clics (CTR)", val: "487 (2.66%)" },
              { label: "Visiteurs LP", val: "420" },
              { label: "Conversions", val: "12 signups" },
              { label: "ROAS (estimé)", val: "3.2×" },
            ].map((m, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <span className="text-sm font-bold text-slate-500">{m.label}</span>
                <span className="text-sm font-black text-slate-800">{m.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-2xl space-y-6">
          <h3 className="text-lg font-black flex items-center gap-2">
            <Layout className="text-blue-400" /> Landing Page: /lp/growth
          </h3>
          <div className="flex justify-between items-center">
            <div className="text-center bg-white/10 px-6 py-4 rounded-3xl">
              <p className="text-[10px] font-black text-blue-300 uppercase mb-1">Score</p>
              <p className="text-2xl font-black text-white">88</p>
            </div>
            <div className="flex-1 px-8 space-y-2">
              <div className="flex justify-between text-xs font-bold"><span className="text-blue-300">Bounce rate</span> <span className="text-white">38% ✅</span></div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-blue-400 w-[38%]" /></div>
              <div className="flex justify-between text-xs font-bold pt-2"><span className="text-blue-300">Scroll depth</span> <span className="text-white">72% ✅</span></div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-green-400 w-[72%]" /></div>
            </div>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black transition-all active:scale-95">
            👁️ Voir la page
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
          <TrendingUp className="text-blue-600" /> RECOMMANDATIONS BLOOM
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 1, title: "🚀 Scaler le budget", desc: "Augmente le budget de 30% car la performance est stable.", action: "Appliquer" },
            { id: 2, title: "🧪 A/B Test CTA", desc: "Lance un test sur le texte du bouton pour viser 5% CVR.", action: "Créer Test" },
            { id: 3, title: "📋 Dupliquer", desc: "Crée une variante pour l'audience 'CMO early-stage'.", action: "Dupliquer" },
          ].map((rec) => (
            <div key={rec.id} className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex flex-col justify-between group hover:bg-blue-100 transition-all">
              <div className="space-y-2">
                <h4 className="font-black text-blue-900">{rec.title}</h4>
                <p className="text-sm text-blue-700 leading-relaxed">{rec.desc}</p>
              </div>
              <button className="mt-6 text-sm font-black text-white bg-blue-600 px-4 py-2 rounded-xl group-hover:bg-blue-700 transition-all self-start">
                {rec.action}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {step === 'campaign-wizard' && renderCampaignCreation()}
      {step === 'lp-wizard' && renderLPWizard()}
      {step === 'tracking-view' && renderTrackingView()}
    </div>
  );
};
