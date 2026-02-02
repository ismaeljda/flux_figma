import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BloomChat } from '@/app/components/BloomChat';
import { 
  ArrowRight, 
  Check, 
  Globe, 
  Settings, 
  BarChart3, 
  Zap, 
  Target, 
  ChevronRight,
  Info
} from 'lucide-react';
import { AppStep } from '@/app/App';

interface OnboardingProps {
  step: string;
  onNext: (step: AppStep) => void;
  userData: any;
  setUserData: (data: any) => void;
}

export const Onboarding = ({ step, onNext, userData, setUserData }: OnboardingProps) => {
  const [url, setUrl] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('');

  const renderWelcome = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Bloomy</h1>
        <p className="text-slate-500 text-lg">Ton coach marketing IA personnel</p>
      </div>

      <BloomChat 
        message={
          <>
            Salut ! Je suis Bloom, ton coach marketing IA.<br />
            Je vais analyser ton marketing actuel et te créer un plan d'action clair pour atteindre tes objectifs.<br /><br />
            Temps estimé: 5 minutes. On commence ?
          </>
        } 
      />

      <div className="flex justify-center mt-12">
        <button 
          onClick={() => onNext('onboarding-integrations')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-2xl shadow-xl shadow-blue-200 transition-all flex items-center gap-2 text-lg active:scale-95"
        >
          🚀 Commencer l'audit
        </button>
      </div>
    </div>
  );

  const renderIntegrations = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Zap className="text-blue-600" /> Connecte tes outils marketing
      </h2>

      <BloomChat message="J'ai besoin d'accéder à tes données pour faire un audit précis." />

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" /> REQUIS (pour l'audit complet)
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="text-orange-600 w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Google Analytics 4</p>
                  <p className="text-sm text-slate-500 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Analyser trafic & conversions
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setUserData({ ...userData, integrations: { ...userData.integrations, ga4: true } })}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${userData.integrations.ga4 ? 'bg-green-100 text-green-700' : 'bg-white border border-slate-200 text-slate-700 shadow-sm'}`}
              >
                {userData.integrations.ga4 ? 'Connecté' : 'Connecter GA4'}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Settings className="text-blue-600 w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Meta Ads</p>
                  <p className="text-sm text-slate-500 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Auditer campagnes & CPA
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setUserData({ ...userData, integrations: { ...userData.integrations, meta: true } })}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${userData.integrations.meta ? 'bg-green-100 text-green-700' : 'bg-white border border-slate-200 text-slate-700 shadow-sm'}`}
              >
                {userData.integrations.meta ? 'Connecté' : 'Connecter Meta Ads'}
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-1">
                <Globe className="w-4 h-4" /> Site Web / Landing Pages
              </label>
              <input 
                type="text" 
                placeholder="URL principale: https://votre-site.com"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <p className="text-xs text-slate-400 italic flex items-center gap-1 mt-1">
                <Info className="w-3 h-3" /> Analyser performance & SEO
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Target className="w-4 h-4" /> OPTIONNEL (pour aller plus loin)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {['Google Ads', 'LinkedIn Ads', 'CRM / Email'].map((tool) => (
              <div key={tool} className="p-3 bg-white rounded-xl border border-slate-100 flex items-center justify-between opacity-60">
                <span className="text-sm font-medium text-slate-600">{tool}</span>
                <span className="text-[10px] font-bold text-blue-500 uppercase">Bientôt</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-blue-50 rounded-2xl flex items-start gap-3">
        <Info className="text-blue-600 w-5 h-5 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-800">
          💡 Plus tu connectes d'outils, plus l'audit sera complet.
        </p>
      </div>

      <button 
        onClick={() => onNext('onboarding-goal')}
        disabled={!url || (!userData.integrations.ga4 && !userData.integrations.meta)}
        className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
      >
        Suivant <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );

  const renderGoal = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Target className="text-blue-600" /> Quel est ton objectif principal ?
      </h2>

      <BloomChat message="Avant de commencer l'audit, dis-moi où tu veux aller." />

      <div className="space-y-3">
        {[
          "Générer plus de leads qualifiés",
          "Réduire mon coût d'acquisition (CPA)",
          "Augmenter mon taux de conversion",
          "Améliorer mon ROI marketing",
          "Augmenter mon chiffre d'affaires"
        ].map((goal) => (
          <button
            key={goal}
            onClick={() => setSelectedGoal(goal)}
            className={`w-full p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between group ${
              selectedGoal === goal 
                ? 'border-blue-600 bg-blue-50' 
                : 'border-slate-100 bg-white hover:border-blue-200'
            }`}
          >
            <span className={`font-medium ${selectedGoal === goal ? 'text-blue-700' : 'text-slate-700'}`}>{goal}</span>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              selectedGoal === goal ? 'border-blue-600 bg-blue-600' : 'border-slate-200'
            }`}>
              {selectedGoal === goal && <Check className="text-white w-4 h-4" />}
            </div>
          </button>
        ))}
        <div className="p-4 bg-white border-2 border-slate-100 rounded-2xl flex items-center gap-4">
          <span className="text-slate-400 font-medium">Autre:</span>
          <input type="text" placeholder="..." className="flex-1 outline-none bg-transparent" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Objectif chiffré (optionnel):</label>
          <div className="relative">
            <input type="text" placeholder="ex: 100" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">leads / mois</span>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Baseline actuelle (si connue):</label>
          <div className="relative">
            <input type="text" placeholder="ex: 25" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">leads / mois</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onNext('audit-flow')}
        disabled={!selectedGoal}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200 text-lg active:scale-[0.98]"
      >
        Lancer l'audit complet 🚀
      </button>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto"
    >
      {step === 'onboarding-welcome' && renderWelcome()}
      {step === 'onboarding-integrations' && renderIntegrations()}
      {step === 'onboarding-goal' && renderGoal()}
    </motion.div>
  );
};
