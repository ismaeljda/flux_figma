import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BloomChat } from '@/app/components/BloomChat';
import { 
  CheckCircle2, 
  Search, 
  Clock, 
  ChevronRight, 
  BarChart, 
  TrendingDown, 
  TrendingUp,
  AlertCircle,
  ArrowRight,
  Zap,
  Download,
  FileText,
  Globe,
  Users,
  Briefcase,
  Megaphone,
  Layout,
  Link2
} from 'lucide-react';

const steps = [
  "Analyse du site web",
  "Positionnement & marché",
  "Stratégie marketing actuelle",
  "Performance campagnes ads",
  "Métriques d'acquisition",
  "Métriques de conversion",
  "Alignement global"
];

export const Audit = ({ isSummary, onNext, onViewSummary }: any) => {
  const [currentAuditStep, setCurrentAuditStep] = useState(0); // 0 to 6
  const [subStep, setSubStep] = useState<'intro' | 'scanning' | 'results'>('intro');
  const [globalProgress, setGlobalProgress] = useState(0);

  // Fake scanning effect
  useEffect(() => {
    if (subStep === 'scanning') {
      const timer = setTimeout(() => {
        setSubStep('results');
        setGlobalProgress(((currentAuditStep + 1) / steps.length) * 100);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [subStep, currentAuditStep]);

  if (isSummary) return <AuditSummary onNext={onNext} />;

  const renderIntro = () => {
    const stepConfigs = [
      {
        title: "Comprendre ton site web actuel",
        desc: "Je vais scanner ton site pour comprendre ton positionnement, ton offre, et tes clients cibles.",
        checks: ["Positionnement (USP, message)", "Clients cibles (personas)", "Industrie & marché", "Concurrents (via mots-clés)", "Structure & navigation"]
      },
      {
        title: "Positionnement sur le marché",
        desc: "Maintenant je vais comparer ton positionnement avec ton marché pour voir si tu cibles les bons clients.",
        checks: ["Concurrence directe", "Positionnement prix vs marché", "Segments accessibles", "Saturation du marché", "Opportunités de niche"]
      },
      {
        title: "Comment tu fais ton marketing?",
        desc: "Je vais analyser ta stratégie marketing actuelle pour comprendre ce qui marche et ce qui ne marche pas.",
        checks: ["Canaux utilisés", "Répartition du budget", "Stratégie de contenu", "Stratégie d'acquisition", "Cohérence messaging"]
      },
      {
        title: "Performance de tes campagnes ads",
        desc: "Je vais analyser tes campagnes Meta/Google Ads pour voir si elles sont alignées à tes objectifs.",
        checks: ["Alignement objectif/campagne", "CPA vs benchmark industrie", "ROI / ROAS par campagne", "Performance par audience", "Gaspillage budgétaire"]
      },
      {
        title: "Métriques d'acquisition site",
        desc: "Je vais analyser comment les visiteurs arrivent sur ton site et s'ils sont qualifiés.",
        checks: ["Sources de trafic", "Coût par source", "Qualité du trafic (bounce/temps)", "Cohérence source/LP", "Opportunités inexploitées"]
      },
      {
        title: "Métriques de conversion site",
        desc: "Je vais analyser comment les visiteurs se transforment en leads sur ton site.",
        checks: ["Taux de conversion global", "Parcours utilisateur (funnels)", "Points de friction", "Performance des CTAs", "Optimisation mobile vs desktop"]
      },
      {
        title: "Vérification alignement global",
        desc: "Dernière étape ! Je vais vérifier que tous tes éléments marketing sont alignés entre eux.",
        checks: ["Objectif ↔ campagnes", "Campagnes ↔ landing pages", "Messaging cohérence", "Audiences ↔ cible", "Positionnement ↔ marché"]
      }
    ];

    const config = stepConfigs[currentAuditStep];

    return (
      <div className="space-y-6">
        <div className="bg-slate-900 text-white p-6 rounded-3xl mb-8">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Globe className="w-4 h-4" /> ANALYSE #{currentAuditStep + 1}/7
          </div>
          <h2 className="text-2xl font-bold">{config.title}</h2>
        </div>

        <BloomChat message={config.desc} />

        <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 space-y-4">
          <p className="font-bold text-slate-800 flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-600" /> Ce que j'analyse:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {config.checks.map((check, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {check}
              </li>
            ))}
          </ul>
        </div>

        <button 
          onClick={() => setSubStep('scanning')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
        >
          Lancer l'analyse <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  };

  const renderScanning = () => (
    <div className="space-y-8 py-12 text-center">
      <div className="relative w-32 h-32 mx-auto mb-8">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-blue-600"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Search className="w-10 h-10 text-blue-600" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Analyse en cours...</h2>
        <p className="text-slate-500 italic">Scan du site: fitzonestudio.com</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "82%" }}
            className="h-full bg-blue-600"
          />
        </div>
        <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
          <span>82%</span>
          <span>Analyse Meta Ads + GA4</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 max-w-sm mx-auto space-y-3 text-left">
        <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
          <CheckCircle2 className="w-4 h-4" /> Site web scanné (8 pages)
        </div>
        <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
          <CheckCircle2 className="w-4 h-4" /> Meta Ads connecté (4 campagnes)
        </div>
        <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
          <CheckCircle2 className="w-4 h-4" /> Google Analytics 4 intégré
        </div>
        <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-blue-500 animate-spin"
          />
          Analyse audiences & ROAS...
        </div>
      </div>
    </div>
  );

  const renderResults = () => {
    // Données enrichies inspirées du format FitZone avec analyses détaillées

    const resultsData = [
      {
        title: "Site Web Actuel",
        question: "Quelle est ma proposition de valeur et mon positionnement ?",
        directAnswer: "Votre USP est claire : Salle de sport premium avec coaching personnalisé et cours collectifs illimités. Positionnement haut de gamme avec équipements Technogym dernière génération.",
        sections: [
          {
            label: "POSITIONNEMENT",
            items: [
              "USP: Coaching personnalisé inclus + Cours illimités",
              "Marché: Fitness premium / Coaching / Bien-être",
              "Ton: Motivant, communautaire, transformation physique",
              "Prix: 79€/mois (vs 35€ low-cost, 120€ premium exclusif)"
            ]
          },
          {
            label: "CLIENTS CIBLES",
            items: [
              "Persona Principal: Femmes actives 25-34 ans",
              "Zone géographique: Paris & Île-de-France",
              "Revenus: 35-65k€/an (CSP+)",
              "Pain points: Manque motivation, résultats lents, salles bondées"
            ]
          },
          {
            label: "ANALYSE DÉTAILLÉE",
            items: [
              "Score cohérence message: 92/100",
              "Navigation: 2 clics max vers inscription",
              "Structure claire avec 8 pages détectées",
              "Hiérarchie visuelle: Excellente sur desktop, bonne sur mobile"
            ]
          },
          {
            label: "INSIGHTS ACTIONNABLES",
            items: [
              "Message transformation corporelle très clair",
              "CTA 'Première séance offerte' très efficace",
              "Témoignages clients bien mis en avant",
              "Photos avant/après génèrent forte conversion"
            ]
          }
        ],
        metrics: {
          score: "87/100",
          impact: "Base solide identifiée"
        },
        recommendations: [
          {
            title: "Ajouter vidéos témoignages clients sur page d'accueil",
            priority: "HIGH",
            description: "Les vidéos testimonials ont un ROAS de 5.28 en ads. Les intégrer sur le site augmentera la crédibilité et le taux de conversion de 15-25%",
            successCriteria: "CVR page d'accueil > 3.5%",
            estimatedImpact: "+23 inscriptions/mois"
          },
          {
            title: "Optimiser formulaire mobile pour réduire abandons",
            priority: "HIGH",
            description: "68% du trafic est mobile mais form_friction_score est à 42. Réduire de 7 à 5 champs obligatoires",
            successCriteria: "Taux complétion formulaire mobile > 60%",
            estimatedImpact: "+18% inscriptions mobile"
          }
        ]
      },
      {
        title: "Positionnement Marché",
        question: "Comment je me positionne face à mes concurrents ?",
        directAnswer: "Positionnement premium-accessible avec coaching personnalisé inclus. Entre les low-cost (Basic-Fit 19€) et ultra-premium (L'Usine 150€). Sweet spot à 79€/mois.",
        sections: [
          {
            label: "FORCES COMPÉTITIVES",
            items: [
              "Prix: 79€/mois (vs 35€ mid-range, 150€ ultra-premium)",
              "Coaching: Inclus dans abonnement (vs 45€/séance ailleurs)",
              "Cours illimités: Yoga, HIIT, CrossFit, Pilates, Boxing",
              "Équipements: Technogym dernière génération (différenciant)"
            ]
          },
          {
            label: "RISQUES & MENACES",
            items: [
              "Concurrence low-cost agressive (Basic-Fit, KeepCool)",
              "Saturation marché Paris (87 salles dans 5km rayon)",
              "Inflation: Pression sur pouvoir achat clients",
              "Tendance home-fitness post-COVID (Peloton, apps)"
            ]
          },
          {
            label: "ANALYSE CONCURRENTIELLE",
            items: [
              "5 concurrents directs Paris/IDF (L'Usine, Fitness Park, Neoness)",
              "Part de marché estimée Paris 11e: 12% (objectif 18% en 12 mois)",
              "Différenciateurs: Coaching inclus + Ambiance communautaire",
              "Taux rétention: 78% vs 65% moyenne secteur ⭐"
            ]
          },
          {
            label: "OPPORTUNITÉS STRATÉGIQUES",
            items: [
              "Expansion géographique: Boulogne, Neuilly, Levallois-Perret",
              "Upsell: Nutrition coaching (89€/mois), suivi body scan",
              "Partenariats: Marques sportswear, nutritionnistes, kinés",
              "Content marketing: 0 aujourd'hui, concurrent = 45k vues YouTube/mois"
            ]
          }
        ],
        metrics: {
          score: "76/100",
          impact: "Positionnement fort mais concurrence intense"
        },
        recommendations: [
          {
            title: "Lancer chaîne YouTube avec transformations clients",
            priority: "MEDIUM",
            description: "Concurrent principal génère 2300 vues/vidéo. Capitaliser sur vos success stories (Marine -12kg) pour SEO et notoriété",
            successCriteria: "15 vidéos publiées, 5000 vues/mois d'ici 4 mois",
            estimatedImpact: "+28 inscriptions organiques/mois"
          },
          {
            title: "Tester offre nutrition coaching comme upsell",
            priority: "MEDIUM",
            description: "32% des membres demandent conseils nutrition. Packager avec coaching perso à 89€/mois (+10€). LTV +180€/client",
            successCriteria: "15% des nouveaux prennent l'upsell nutrition",
            estimatedImpact: "+12k€ revenus annuels récurrents"
          }
        ]
      },
      {
        title: "Stratégie Marketing",
        question: "Ma stratégie marketing actuelle est-elle équilibrée et performante ?",
        directAnswer: "Non. Sur-dépendance à Meta Ads (82% du budget) sans stratégie locale/partenariats. Pas de remarketing ni de nurturing. Taux de rétention bon (78%) mais acquisition coûteuse.",
        sections: [
          {
            label: "RÉPARTITION BUDGET ACTUEL",
            items: [
              "Meta Ads (Facebook/Instagram): 8935€/mois (82% du budget)",
              "Google Ads: 1240€/mois (11% du budget)",
              "Partenariats locaux: 450€/mois (4% - flyers, events)",
              "SEO/Content/YouTube: 0€ (0% - opportunité majeure)",
              "Budget total: 10 875€/mois"
            ]
          },
          {
            label: "PROBLÈMES IDENTIFIÉS",
            items: [
              "Dépendance Meta Ads (82%) = risque si CPM augmente",
              "Pas de remarketing configuré (68% visiteurs perdus)",
              "Email post-inscription basique (pas de nurturing)",
              "Tracking CAPI Meta incomplet (écart 28% Meta vs GA4)",
              "Aucune stratégie de parrainage membres actuels"
            ]
          },
          {
            label: "ANALYSE PAR CANAL",
            items: [
              "Meta Ads: ROAS 4.71 (bon) mais fatigue créative détectée",
              "Google Ads: Principalement Search local, CPA 68€ (acceptable)",
              "Organique Google: CVR 3.5% ⭐ mais seulement 842 sessions/mois",
              "Direct/Bouche-à-oreille: 2341 sessions, très engagé (3m10s)",
              "Partenariats: 234 sessions/mois (sous-exploité)"
            ]
          },
          {
            label: "BENCHMARKS INDUSTRIE FITNESS",
            items: [
              "CPA moyen fitness: 35-55€ (vs 61€ actuel FitZone)",
              "ROAS moyen: 3.5-4.5 (vs 4.71 actuel ⭐ excellent)",
              "Mix optimal: 45% Paid, 30% Organic/Local, 25% Referral",
              "Taux remarketing: 20-30% inscriptions (vs 0% actuel)"
            ]
          }
        ],
        metrics: {
          score: "58/100",
          impact: "Stratégie déséquilibrée - risque moyen"
        },
        recommendations: [
          {
            title: "Lancer campagne remarketing Meta avec offre -20% urgence 48h",
            priority: "HIGH",
            description: "68% des visiteurs partent sans s'inscrire. Retargeting dynamique avec offre limitée pour récupérer abandons formulaire",
            successCriteria: "22 inscriptions/mois via remarketing, CPA < 45€",
            estimatedImpact: "+1738€ MRR (22 x 79€)"
          },
          {
            title: "Créer programme parrainage membres (1 mois offert par filleul)",
            priority: "HIGH",
            description: "Taux rétention 78% = base satisfaite. Incentiver avec 1 mois gratuit par ami inscrit. CPA estimé: 0€",
            successCriteria: "18 inscriptions/mois via parrainage",
            estimatedImpact: "+1422€ MRR à CPA 0€"
          },
          {
            title: "Partenariats cross-promo avec 5 commerces locaux Paris 11e",
            priority: "MEDIUM",
            description: "Restaurants healthy, ostéos, salons coiffure. Flyers croisés + QR codes trackés. CPA estimé: 12€",
            successCriteria: "12 inscriptions/mois via partenariats locaux",
            estimatedImpact: "+948€ MRR avec 150€ coût"
          }
        ]
      },
      {
        title: "Performance Ads",
        question: "Mes campagnes publicitaires sont-elles rentables et bien optimisées ?",
        directAnswer: "Oui, globalement rentables avec purchase_roas de 4.71 et CPA de 61€. Excellente performance mais 1 campagne à stopper (brand_awareness_video ROAS 0.68) et audiences 45-54 ans à exclure.",
        sections: [
          {
            label: "MÉTRIQUES GLOBALES META ADS",
            items: [
              "Dépenses totales Meta: 8935€/mois",
              "Inscriptions totales: 145/mois via Meta",
              "CPA moyen: 61.62€ (Benchmark fitness: 45-60€)",
              "ROAS global: 4.71 ⭐ Excellent (revenu/dépense)",
              "CTR moyen: 1.45% (Benchmark fitness: 1.2-1.8%)"
            ]
          },
          {
            label: "CAMPAGNES META ADS",
            items: [
              "inscription_janvier_2026 (Sales): ROAS 4.59, CPA 63€, 6200€",
              "stories_fitness_motivation (Awareness): ROAS 5.60, CPA 52€ ⭐",
              "brand_awareness_video: ROAS 0.68, CPA 425€ ❌ Perte nette",
              "retargeting_cart_abandonment: ROAS 3.94, CPA 74€ (freq 7.11)"
            ]
          },
          {
            label: "AUDIENCES - PERFORMANCE",
            items: [
              "Female 25-34 Paris/IDF: ROAS 5.62, CPA 52€ ⭐ Top",
              "Lookalike 1% Customers: ROAS 3.93, CPA 74€ (moyen)",
              "Male 25-34: ROAS 4.96, CPA 58€ (bon potentiel)",
              "Female 45-54: ROAS 2.10, CPA 118€ ❌ Hors cible",
              "Broad 18-65: ROAS 1.85, CPA 156€ ❌ Gaspillage"
            ]
          },
          {
            label: "ALERTES CRITIQUES",
            items: [
              "Campagne brand_awareness_video: -350€/mois de perte sèche",
              "Audience 45-54 ans: 890€/mois gaspillés (hors persona)",
              "Fatigue créative retargeting: Frequency 7.11 (max: 5.0)",
              "CAPI Meta non configuré: Écart attribution 28% Meta/GA4",
              "Pas de remarketing actif: 68% visiteurs perdus"
            ]
          }
        ],
        metrics: {
          score: "64/100",
          impact: "Bon ROAS mais 35% budget gaspillé"
        },
        recommendations: [
          {
            title: "Stopper brand_awareness_video et réaffecter 850€ vers stories_fitness",
            priority: "HIGH",
            description: "ROAS 0.68 = perte nette 350€/mois. Campagne stories a ROAS 5.60. Réallocation immédiate du budget",
            successCriteria: "ROAS global Meta > 5.2",
            estimatedImpact: "+3426€ revenus/mois (+4760€ avec réinvest)"
          },
          {
            title: "Exclure audiences Female 45-54 et Broad 18-65",
            priority: "HIGH",
            description: "CPA 118€ et 156€ vs persona 25-34 à 52€. Économiser 1240€/mois et concentrer sur sweet spot",
            successCriteria: "CPA global < 55€",
            estimatedImpact: "+1240€ économisés → +20 inscriptions si réinvesti"
          },
          {
            title: "Créer 3 nouvelles vidéos testimonials pour campagne retargeting",
            priority: "MEDIUM",
            description: "Frequency 7.11 = fatigue. Variantes avec Marine (-12kg), Paul (marathon), Sophie (post-grossesse)",
            successCriteria: "ROAS retargeting > 4.5, Frequency < 5.5",
            estimatedImpact: "+454€ revenus/mois"
          },
          {
            title: "Implémenter Conversions API (CAPI) Meta",
            priority: "HIGH",
            description: "Écart 28% Meta/GA4 = tracking incomplet. CAPI envoie événements serveur → meilleure attribution et optimisation",
            successCriteria: "Écart attribution < 10%",
            estimatedImpact: "+8-12% ROAS via algo Meta optimisé"
          }
        ]
      },
      {
        title: "Acquisition",
        question: "Mes sources de trafic sont-elles qualifiées et rentables ?",
        directAnswer: "Trafic Meta performant (CVR 2.1%) mais bounce élevé 68%. Trafic organique ultra-qualifié (CVR 3.5%) mais volume faible. Direct/bouche-à-oreille excellent mais sous-exploité.",
        sections: [
          {
            label: "SOURCES DE TRAFIC",
            items: [
              "Meta Ads (FB/IG): 11013 sessions/mois, 134 inscriptions, CVR 2.1%",
              "Google Organic: 842 sessions/mois, 29 inscriptions, CVR 3.5% ⭐",
              "Direct/BAO: 2341 sessions/mois, 47 inscriptions, CVR 2.0%",
              "Google Ads: 1567 sessions/mois, 18 inscriptions, CVR 1.1%",
              "Referral/Partenariats: 234 sessions/mois, 8 inscriptions, CVR 3.4%"
            ]
          },
          {
            label: "QUALITÉ DU TRAFIC",
            items: [
              "Meta Ads Bounce: 68% ❌ Élevé (désalignement message/LP)",
              "Organic Bounce: 23% ⭐ Excellent (très qualifié)",
              "Direct Bounce: 18% ⭐ Excellent (3m10s session avg)",
              "Google Ads Bounce: 58% (Moyen - mots-clés larges)",
              "Temps session moyen: 2m34s (Benchmark fitness: 2m00s)"
            ]
          },
          {
            label: "COÛT PAR SOURCE",
            items: [
              "Meta Ads: CPA 61€, Spend 8935€/mois",
              "Google Ads: CPA 68€, Spend 1240€/mois (acceptable local)",
              "Organic SEO: CPA 0€ ⭐ Totalement sous-exploité",
              "Direct/BAO: CPA 0€ ⭐ Parrainage non structuré",
              "Coût acquisition globale: 43€/inscription (avec organic)"
            ]
          },
          {
            label: "OPPORTUNITÉS INEXPLOITÉES",
            items: [
              "SEO local: 842 sessions vs potentiel 4500+ ('salle sport Paris 11')",
              "Parrainage: 0 programme structuré (8 conv spontanées/mois)",
              "YouTube: 0 présence (concurrent L'Usine = 45k vues/mois)",
              "TikTok: 0 contenu (cible 25-34 ans très active sur TikTok)",
              "Events locaux: 2 participations/an (potentiel 1/mois)"
            ]
          }
        ],
        metrics: {
          score: "62/100",
          impact: "Dépendance paid ads 88%, risqué"
        },
        recommendations: [
          {
            title: "Créer contenu SEO local optimisé (15 articles + GMB)",
            priority: "HIGH",
            description: "CVR organic 3.5% prouve qualité trafic. Cibler 'salle sport Paris 11/Bastille/Nation', 'cours yoga Paris', 'coach sportif Paris'. Google My Business à optimiser",
            successCriteria: "2800 sessions organic/mois d'ici 6 mois, 98 inscriptions",
            estimatedImpact: "+69 inscriptions/mois organiques (CPA 0€ après invest initial)"
          },
          {
            title: "Optimiser LP mobile pour réduire bounce Meta de 68% à 42%",
            priority: "HIGH",
            description: "68% du trafic Meta = mobile. Lighthouse 68/100, LCP 3.6s. Améliorer performance, cohérence message ad→LP, CTA above fold",
            successCriteria: "Bounce rate mobile < 45%, avg session > 2m15s",
            estimatedImpact: "+27 inscriptions/mois via meilleur engagement"
          },
          {
            title: "Lancer TikTok avec transformations avant/après membres",
            priority: "MEDIUM",
            description: "Cible 25-34 ans très présente. Format viral: Marine -12kg en 3 mois, Paul qui court son 1er marathon. 3 vidéos/semaine",
            successCriteria: "12 vidéos publiées, 25k vues totales d'ici 3 mois",
            estimatedImpact: "+15 inscriptions/mois via TikTok (CPA estimé: 18€)"
          }
        ]
      },
      {
        title: "Conversion",
        question: "Mon site convertit-il efficacement mes visiteurs en clients ?",
        directAnswer: "Non. CVR page /inscription de 1.38% en-dessous benchmark fitness (2-3%). Form_friction_score 42 = trop de champs. 68% abandonnent formulaire. Mobile catastrophique (CVR 0.9%).",
        sections: [
          {
            label: "MÉTRIQUES DE CONVERSION",
            items: [
              "CVR Page /inscription: 1.38% (Benchmark fitness: 2.5-3.5%) ❌",
              "CVR Desktop: 2.8% (Acceptable mais optimisable)",
              "CVR Mobile: 0.9% ❌ CRITIQUE (68% du trafic total)",
              "CVR Tablet: 1.1% (Volume négligeable)",
              "Abandon formulaire inscription: 68% (Benchmark: 35-45%)"
            ]
          },
          {
            label: "POINTS DE FRICTION MAJEURS",
            items: [
              "Formulaire 7 champs: Email, Prénom, Nom, Tél, Abonnement, Cours, CGV",
              "Form_friction_score: 42/100 ❌ (trop de champs obligatoires)",
              "Mobile: Lighthouse 68/100, LCP 3.6s ❌ Trop lent",
              "Pas d'indicateur progression (progress_indicator: false)",
              "Message_match_score: 92 ⭐ mais bounce mobile 68%"
            ]
          },
          {
            label: "ANALYSE FUNNEL INSCRIPTION",
            items: [
              "Homepage → /cours-collectifs: 38% (Bon)",
              "/cours-collectifs → /tarifs: 52% ⭐ Excellent",
              "/tarifs → /inscription: 34% ❌ Faible (cible: 55%)",
              "Formulaire start → Submit: 32% ❌ Critique (cible: 65%)",
              "Temps moyen inscription complète: 5m18s (objectif: 3m30s)"
            ]
          },
          {
            label: "PERFORMANCE PAR PAGE",
            items: [
              "/inscription: CVR 1.38%, 8934 sessions, 123 inscriptions",
              "/cours-collectifs/yoga: CVR 0.99%, 5678 sessions, 56 inscriptions",
              "/tarifs: CVR 0.80%, 4234 sessions, 34 inscriptions",
              "Homepage: CVR 0.62%, Bounce 45% (photo hero peu engageante)",
              "/a-propos: CVR 0.18%, Bounce 78% (page informative)"
            ]
          }
        ],
        metrics: {
          score: "48/100",
          impact: "Conversion faible - urgence HAUTE"
        },
        recommendations: [
          {
            title: "Réduire formulaire de 7 à 5 champs (retirer Nom + Cours d'intérêt)",
            priority: "HIGH",
            description: "Audit recommande passage à 5 champs. Impact estimé par audit: +18% CVR. Garder: Email, Prénom, Tél, Abonnement, CGV",
            successCriteria: "Taux complétion formulaire > 60%, form_friction < 30",
            estimatedImpact: "+22 inscriptions/mois (+6481€ revenus, estimé audit)"
          },
          {
            title: "Booster performance mobile - Lighthouse 68 → 85+",
            priority: "HIGH",
            description: "68% trafic mobile mais CVR 0.9% vs 2.8% desktop. Compresser images, lazy load, réduire JS. LCP 3.6s→1.8s",
            successCriteria: "CVR mobile > 1.8% (doublement)",
            estimatedImpact: "+89 inscriptions/mois via mobile optimisé"
          },
          {
            title: "Ajouter indicateur progression + restructurer formulaire en 3 étapes",
            priority: "HIGH",
            description: "Étape 1: Contact (Email, Prénom, Tél) → Étape 2: Choix abonnement → Étape 3: Validation CGV. Barre progression visible",
            successCriteria: "Abandon formulaire < 40%",
            estimatedImpact: "+34 inscriptions/mois via psychologie engagement"
          },
          {
            title: "Refresh hero homepage avec vidéo transformation client",
            priority: "MEDIUM",
            description: "58% partent sans scroller. Remplacer photo statique par vidéo 15s Marine (-12kg) ou split-test A/B",
            successCriteria: "Scroll depth homepage +30%, CVR homepage > 1.2%",
            estimatedImpact: "+19 inscriptions/mois"
          }
        ]
      },
      {
        title: "Alignement Global",
        question: "Tous mes éléments marketing sont-ils cohérents entre eux ?",
        directAnswer: "Partiellement. Score 74/100. Excellent alignement message ads/LP (92) mais campagne awareness + retargeting sans LP dédiée. Audiences 45-54 ans hors persona. Pas de nurturing post-inscription.",
        sections: [
          {
            label: "DÉSALIGNEMENTS DÉTECTÉS",
            items: [
              "2 campagnes (awareness + retargeting) pointent vers homepage générique",
              "Audience 45-54 ans ciblée mais persona = Femmes 25-34 ans",
              "Message cohérent 92% mais expérience mobile/desktop incohérente",
              "CTA: 'Première séance offerte' (ads) vs 'Inscription' (site)",
              "Pas de nurturing post-inscription (0 email automatisé)"
            ]
          },
          {
            label: "ALIGNEMENT OBJECTIF ↔ CAMPAGNES",
            items: [
              "Objectif croissance: 200 membres/mois → Réalité: 145 via Meta",
              "Budget: 10 875€/mois → Optimal calculé: 12 500€ (+15%)",
              "Campagne awareness (ROAS 5.60) > sales (4.59) ⚠️ Paradoxe",
              "Persona défini: F 25-34 → Ciblage réel: 18-54 (trop large)",
              "Taux rétention 78% ⭐ mais LTV pas optimisée (pas d'upsell)"
            ]
          },
          {
            label: "ALIGNEMENT CAMPAGNES ↔ LANDING PAGES",
            items: [
              "Message match score: 92/100 ⭐ Excellent cohérence",
              "Visual consistency: 88/100 ⭐ Identité visuelle cohérente",
              "Offer consistency: 100/100 ⭐ 'Première séance offerte' partout",
              "LP dédiée par campagne: 2/4 ❌ (awareness + retargeting manquants)",
              "A/B testing actif: 0/4 ❌ Aucune optimisation en cours"
            ]
          },
          {
            label: "ALIGNEMENT AUDIENCES ↔ PERSONAS",
            items: [
              "Persona principal: Femmes 25-34 ans, Paris/IDF, actives CSP+",
              "Audiences ciblées: 18-54 ans ❌ Trop large (gaspillage budget)",
              "Intérêts: Fitness, Yoga, Wellness alignés 78%, 22% hors cible",
              "Lookalike source: Customers existants ⭐ Très bon choix",
              "Exclusions: 0 audiences negatives ❌ (ex: concurrents, bas revenus)"
            ]
          }
        ],
        metrics: {
          score: "74/100",
          impact: "Bon fondamental mais quick wins dispo"
        },
        recommendations: [
          {
            title: "Créer 2 LP dédiées: 'Cours yoga Paris' + 'Offre retargeting -20%'",
            priority: "HIGH",
            description: "Campagne awareness + retargeting vers homepage (CVR 0.62%). LP dédiées avec message spécifique = CVR 2.5-3.2%",
            successCriteria: "CVR LP yoga > 2.8%, CVR LP retargeting > 3.5%",
            estimatedImpact: "+31 inscriptions/mois via LPs dédiées"
          },
          {
            title: "Resserrer audiences sur 25-40 ans uniquement (exclure 45-54)",
            priority: "HIGH",
            description: "Female 45-54 = CPA 118€ vs 52€ pour 25-34. Male 25-34 = CPA 58€ (bon). Concentrer budget sur sweet spot",
            successCriteria: "CPA global Meta < 55€",
            estimatedImpact: "+1240€ économisés → +19 inscriptions si réinvesti"
          },
          {
            title: "Mettre en place séquence nurturing 4 emails post-inscription",
            priority: "MEDIUM",
            description: "J+1: Welcome + infos pratiques → J+3: Conseils première séance → J+7: Invitation cours collectif → J+14: Upsell coaching perso",
            successCriteria: "Taux activation 1er cours > 85% (vs 72% actuel)",
            estimatedImpact: "+13% activation = meilleure rétention long terme"
          },
          {
            title: "Uniformiser tous CTAs: 'Réserver ma séance offerte'",
            priority: "MEDIUM",
            description: "Actuellement 3 libellés différents. Uniformiser + A/B test 'Réserver' vs 'Essayer' vs 'Démarrer'",
            successCriteria: "CTR CTA global +15%",
            estimatedImpact: "+18 inscriptions/mois via CTA optimisé"
          }
        ]
      }
    ];

    const data = resultsData[currentAuditStep];

    return (
      <div className="space-y-6">
        {/* Header avec score */}
        <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-3xl mb-8 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 text-green-100 text-xs font-bold uppercase tracking-widest mb-2">
                <CheckCircle2 className="w-4 h-4" /> ANALYSE #{currentAuditStep + 1}/7 TERMINÉE
              </div>
              <h2 className="text-3xl font-bold mb-2">{data.title}</h2>
              <p className="text-green-100 text-sm italic">{data.question}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl text-center">
              <div className="text-4xl font-black">{data.metrics.score}</div>
              <div className="text-xs text-green-100 mt-1">Score</div>
            </div>
          </div>

          {/* Réponse directe */}
          <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/20 mt-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-green-100 uppercase tracking-wider mb-1">✅ Réponse Directe</p>
                <p className="text-white font-medium leading-relaxed">{data.directAnswer}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sections d'analyse détaillée */}
        <div className="bg-slate-50 p-6 rounded-3xl">
          <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-blue-600" /> Analyse Détaillée
          </h3>
          <p className="text-sm text-slate-500 mb-6">Impact estimé: {data.metrics.impact}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.sections.map((sec, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {sec.label}
                </h3>
                <ul className="space-y-3">
                  {sec.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400 shrink-0" />
                      <span className="text-slate-700 font-medium text-sm leading-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Recommandations détaillées */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" /> Recommandations Priorisées
          </h3>

          {data.recommendations.map((rec, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border-2 shadow-sm ${
                rec.priority === 'HIGH'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    rec.priority === 'HIGH'
                      ? 'bg-red-600 text-white'
                      : 'bg-amber-600 text-white'
                  }`}>
                    {rec.priority}
                  </div>
                  <h4 className="font-bold text-slate-900">{rec.title}</h4>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-4">{rec.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Critère de succès</p>
                  <p className="text-sm text-slate-700 font-medium">{rec.successCriteria}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Impact estimé</p>
                  <p className="text-sm text-green-700 font-bold">{rec.estimatedImpact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Insights actionnables - Encart bleu */}
        <div className="p-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl border border-blue-500 flex items-start gap-4 shadow-xl">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shrink-0">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-100 mb-2 uppercase tracking-wider">💡 Insight Bloom</p>
            <p className="text-white font-medium leading-relaxed text-sm">
              {data.recommendations[0]?.title} est votre priorité absolue. Impact estimé: {data.recommendations[0]?.estimatedImpact}
            </p>
          </div>
        </div>

        {/* Bouton suivant */}
        <button
          onClick={() => {
            if (currentAuditStep < steps.length - 1) {
              setCurrentAuditStep(currentAuditStep + 1);
              setSubStep('intro');
            } else {
              onViewSummary();
            }
          }}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl group"
        >
          {currentAuditStep < steps.length - 1 ? (
            <>
              Suivant → Analyse #{currentAuditStep + 2}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          ) : (
            <>
              Voir le résumé complet 🎯
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    );
  };

  const renderGlobalProgress = () => (
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">🔍 Audit en cours...</h1>
          <p className="text-slate-500">Ça prend 12-48h pour un humain, mais 12 secondes pour moi.</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-blue-600">{Math.round(globalProgress)}%</span>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global</p>
        </div>
      </div>
      <div className="h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${globalProgress}%` }}
          className="h-full bg-blue-600 shadow-sm"
        />
      </div>
      <div className="grid grid-cols-7 gap-1 mt-3">
        {steps.map((s, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full ${i < currentAuditStep ? 'bg-green-500' : i === currentAuditStep ? 'bg-blue-500' : 'bg-slate-200'}`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto"
    >
      {renderGlobalProgress()}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentAuditStep}-${subStep}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {subStep === 'intro' && renderIntro()}
          {subStep === 'scanning' && renderScanning()}
          {subStep === 'results' && renderResults()}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

const AuditSummary = ({ onNext }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto space-y-12"
    >
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold text-sm">
          <CheckCircle2 className="w-4 h-4" /> AUDIT COMPLET TERMINÉ !
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Ton Score Marketing: 64/100</h1>
        <p className="text-slate-500 text-lg">J'ai analysé 7 dimensions de ton marketing. Voici le verdict.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-red-50 p-8 rounded-[40px] border border-red-100 space-y-6">
          <h2 className="text-xl font-bold text-red-900 flex items-center gap-3">
            <AlertCircle className="w-6 h-6" /> 3 PROBLÈMES CRITIQUES
          </h2>
          <div className="space-y-4">
            {[
              { label: "CPA 2× trop élevé", val: "45€ vs 20€ benchmark" },
              { label: "CVR landing page faible", val: "1.8% vs 3-5%" },
              { label: "Campagnes sans LP dédiées", val: "Gaspillage budgétaire" }
            ].map((p, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm border border-red-50">
                <span className="font-bold text-slate-700">{p.label}</span>
                <span className="text-red-500 font-bold text-sm">{p.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-green-50 p-8 rounded-[40px] border border-green-100 space-y-6">
          <h2 className="text-xl font-bold text-green-900 flex items-center gap-3">
            <Zap className="w-6 h-6" /> 5 QUICK WINS
          </h2>
          <div className="space-y-3">
            {[
              "Pause audience 45-54 ans → -890€/mois",
              "Réduire budget mobile → CPA -12€",
              "Ajouter CTA above fold → CVR +1.2%",
              "Simplifier form signup → CVR +0.8%",
              "Setup remarketing → +15 conv/mois"
            ].map((w, i) => (
              <div key={i} className="flex items-center gap-3 text-green-800 font-medium bg-white/50 p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-green-600" /> {w}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-600 p-8 rounded-[40px] text-white shadow-2xl shadow-blue-200">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <TrendingUp className="w-8 h-8" /> Ton Potentiel d'Optimisation
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "CPA", current: "45€", target: "22€", change: "-51%" },
            { label: "CVR", current: "1.8%", target: "5.8%", change: "+222%" },
            { label: "Conversions", current: "52", target: "127", change: "+144%" },
            { label: "Budget Éco.", current: "0€", target: "1,200€", change: "/mois" }
          ].map((stat, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
              <p className="text-blue-100 text-xs font-bold uppercase mb-2 tracking-widest">{stat.label}</p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-2xl font-bold">{stat.target}</span>
                <span className="text-[10px] text-blue-200 line-through">{stat.current}</span>
              </div>
              <p className={`text-sm font-bold ${stat.change.startsWith('+') ? 'text-green-300' : 'text-blue-100'}`}>
                {stat.change}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-center pt-8">
        <button 
          onClick={onNext}
          className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-12 rounded-2xl shadow-xl shadow-blue-200 text-lg flex items-center justify-center gap-3 group transition-all active:scale-95"
        >
          🎯 Définir mes objectifs <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
        <button className="w-full md:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-5 px-10 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95">
          <Download className="w-5 h-5" /> Télécharger PDF
        </button>
      </div>
    </motion.div>
  );
};
