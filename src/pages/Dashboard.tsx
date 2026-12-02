import React from 'react';
import { 
  Building2, 
  Users, 
  Clock, 
  TrendingDown, 
  TrendingUp,
  AlertTriangle,
  FileBadge2,
  Plus,
  ArrowRight
} from 'lucide-react';
import { Card, Badge, Button } from '../components/UI';
import { formatCurrency, formatDate } from '../lib/utils';
import { MOCK_TICKETS, MOCK_BUILDINGS } from '../mockData';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Alert Banner */}
      <div className="bg-brand-darkred text-white px-6 py-3 rounded-lg flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="w-5 h-5" />
          <span className="text-sm font-medium">3 baux expirent dans moins de 30 jours. Action requise.</span>
        </div>
        <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">Voir les baux</Button>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-2 scrollbar-none">
        <Button className="flex items-center shrink-0">
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle offre
        </Button>
        <Button variant="secondary" className="flex items-center shrink-0">
          <Plus className="w-4 h-4 mr-2" />
          Nouveau locataire
        </Button>
        <Button variant="secondary" className="flex items-center shrink-0">
          Voir vacants
        </Button>
      </div>

      {/* Grid Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Aperçu du Portfolio" subtitle="Actifs totaux">
          <div className="mt-1 space-y-3">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-2xl font-black text-brand-charcoal">7</p>
                <p className="text-[9px] uppercase font-bold text-brand-neutral tracking-wider">Immeubles</p>
              </div>
              <Building2 className="w-7 h-7 text-brand-bilodeau/10" />
            </div>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-50">
              <div>
                <p className="text-base font-bold">945</p>
                <p className="text-[9px] uppercase text-brand-neutral font-bold">Unités</p>
              </div>
              <div>
                <p className="text-base font-bold">856</p>
                <p className="text-[9px] uppercase text-brand-neutral font-bold">Louées</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Taux d'occupation" subtitle="Tendance mensuelle">
          <div className="mt-2 flex flex-col items-center">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-100" />
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="276.46" strokeDashoffset="26.26" className="text-brand-bilodeau" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black">90.5%</span>
                <span className="text-[8px] uppercase text-brand-neutral font-bold leading-none">Occupé</span>
              </div>
            </div>
            <p className="mt-3 text-[9px] text-green-600 font-bold">
              856 / 945 unités
            </p>
          </div>
        </Card>

        <Card title="Stationnements" subtitle="Utilisation courante">
          <div className="mt-2 flex flex-col items-center">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-100" />
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="276.46" strokeDashoffset="49.76" className="text-brand-bilodeau/60" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black">82%</span>
                <span className="text-[8px] uppercase text-brand-neutral font-bold leading-none">Occupé</span>
              </div>
            </div>
            <p className="mt-3 text-[9px] text-brand-neutral font-bold">
              63 places libres
            </p>
          </div>
        </Card>

        <Card title="Manque à gagner mensuellement" subtitle="Impact vacance">
          <div className="mt-1 space-y-3">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-2xl font-black text-brand-darkred">{formatCurrency(12450)}</p>
                <p className="text-[9px] uppercase font-bold text-brand-neutral tracking-wider">Perte estimée</p>
              </div>
              <TrendingDown className="w-7 h-7 text-brand-bilodeau/10" />
            </div>
            <div className="pt-3 border-t border-gray-50 space-y-1">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-brand-neutral leading-relaxed">Unités vacantes:</span>
                <span className="font-bold">{formatCurrency(10850)}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-brand-neutral leading-relaxed">Parkings vacants:</span>
                <span className="font-bold">{formatCurrency(1600)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Review */}
        <Card title="Activités & Dossiers" subtitle="Statistiques en temps réel" footer={<Button variant="ghost" size="sm" className="w-full text-[10px] font-black tracking-widest uppercase">Voir tous les dossiers <ArrowRight className="ml-2 w-4 h-4" /></Button>}>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-gray-50 bg-gray-50/30">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">Visites prévues</p>
                  <p className="text-[10px] text-brand-neutral uppercase font-bold">Prochaines 48h</p>
                </div>
              </div>
              <p className="text-2xl font-black text-brand-charcoal">23</p>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-gray-50 bg-gray-50/30">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                  <FileBadge2 className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">Baux en signatures</p>
                  <p className="text-[10px] text-brand-neutral uppercase font-bold">En attente candidat</p>
                </div>
              </div>
              <p className="text-2xl font-black text-brand-charcoal">4</p>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-green-50 bg-green-50/30">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">Nouvelles signatures</p>
                  <p className="text-[10px] text-brand-neutral uppercase font-bold">Ce mois-ci</p>
                </div>
              </div>
              <p className="text-2xl font-black text-green-600">5</p>
            </div>
          </div>
        </Card>

        {/* Incoming Movements */}
        <Card title="Mouvements Imminents" subtitle="30 prochains jours" footer={<Button variant="ghost" size="sm" className="w-full">Consulter l'agenda <ArrowRight className="ml-2 w-4 h-4" /></Button>}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-3 text-[10px] uppercase tracking-wider text-brand-neutral font-bold">Type</th>
                  <th className="pb-3 text-[10px] uppercase tracking-wider text-brand-neutral font-bold">Locataire</th>
                  <th className="pb-3 text-[10px] uppercase tracking-wider text-brand-neutral font-bold">Unité</th>
                  <th className="pb-3 text-[10px] uppercase tracking-wider text-brand-neutral font-bold text-right">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-50">
                  <td className="py-3"><Badge variant="success">ENTRÉE</Badge></td>
                  <td className="py-3 font-bold">Marie-Ève Gagnon</td>
                  <td className="py-3 text-brand-neutral">#102 - Cascade</td>
                  <td className="py-3 text-right text-brand-neutral font-medium">01 Juil.</td>
                </tr>
                <tr className="border-b border-gray-50">
                  <td className="py-3"><Badge variant="error">SORTIE</Badge></td>
                  <td className="py-3 font-bold">Luc Martineau</td>
                  <td className="py-3 text-brand-neutral">#404 - Mistral</td>
                  <td className="py-3 text-right text-brand-neutral font-medium">30 Juin.</td>
                </tr>
                <tr>
                  <td className="py-3"><Badge variant="success">ENTRÉE</Badge></td>
                  <td className="py-3 font-bold">Mathieu Roy</td>
                  <td className="py-3 text-brand-neutral">#201 - Namur</td>
                  <td className="py-3 text-right text-brand-neutral font-medium">15 Juil.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
