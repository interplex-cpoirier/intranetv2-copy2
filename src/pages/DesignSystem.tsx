import React from 'react';
import { Card, Badge, Button } from '../components/UI';
import { CheckCircle2, AlertTriangle, Info, Bell } from 'lucide-react';

export const DesignSystem: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 animate-in fade-in duration-500">
      <section className="space-y-2">
        <h1 className="text-3xl font-black text-brand-charcoal">Design System</h1>
        <p className="text-brand-neutral">Guide des composantes Bilodeau Immobilier</p>
      </section>

      {/* Colors */}
      <section className="space-y-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-brand-neutral border-b pb-2">Couleurs</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className="h-20 bg-brand-charcoal rounded-lg shadow-sm border border-black/10"></div>
            <p className="text-xs font-bold text-brand-charcoal">Noir Charbon (#242424)</p>
          </div>
          <div className="space-y-2">
            <div className="h-20 bg-brand-bilodeau rounded-lg shadow-sm border border-black/10"></div>
            <p className="text-xs font-bold text-brand-bilodeau">Rouge Bilodeau (#CC0000)</p>
          </div>
          <div className="space-y-2">
            <div className="h-20 bg-brand-darkred rounded-lg shadow-sm border border-black/10"></div>
            <p className="text-xs font-bold text-brand-darkred">Rouge Foncé (#A90000)</p>
          </div>
          <div className="space-y-2">
            <div className="h-20 bg-brand-offwhite rounded-lg shadow-sm border border-gray-200"></div>
            <p className="text-xs font-bold text-brand-neutral">Blanc Gris (#F0F0F0)</p>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-brand-neutral border-b pb-2">Typographie (Avenir Next)</h2>
        <div className="space-y-6">
          <div className="space-y-1">
             <p className="text-4xl font-bold tracking-tight text-brand-charcoal">H1 - Titre Principal Bold 700</p>
             <p className="text-sm text-brand-neutral italic">Utilisé pour les en-têtes majeurs de pages.</p>
          </div>
          <div className="space-y-1">
             <p className="text-2xl font-bold tracking-tight text-brand-charcoal">H2 - Sous-titre Bold 700</p>
             <p className="text-sm text-brand-neutral italic">Utilisé pour les sections de widgets.</p>
          </div>
          <div className="space-y-1">
             <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-neutral">Label - Font Bold Uppercase</p>
             <p className="text-sm text-brand-neutral italic">Utilisé pour les headers de tableaux et labels de formulaires.</p>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="space-y-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-brand-neutral border-b pb-2">Boutons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button>Bouton Primaire</Button>
          <Button variant="secondary">Bouton Secondaire</Button>
          <Button variant="outline">Bouton Outline</Button>
          <Button variant="ghost">Bouton Ghost</Button>
          <Button variant="destructive">Action Destructive</Button>
        </div>
      </section>

      {/* Status Badges */}
      <section className="space-y-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-brand-neutral border-b pb-2">Badges de Statut (Bento)</h2>
        <div className="flex flex-wrap gap-8 items-center bg-white p-6 rounded-xl border border-gray-100">
          <div className="flex flex-col items-center gap-2">
            <Badge variant="success">OCCUPÉ</Badge>
            <span className="text-[10px] font-bold text-brand-neutral">Success (#E5F9E5)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Badge variant="error">VACANT</Badge>
            <span className="text-[10px] font-bold text-brand-neutral">Error (#FFE5E5)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Badge variant="warning">RÉSERVÉ</Badge>
            <span className="text-[10px] font-bold text-brand-neutral">Warning (#FFF9E5)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Badge variant="info">SIGNÉ</Badge>
            <span className="text-[10px] font-bold text-brand-neutral">Info (Blue-50)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Badge variant="neutral">ARCHIVÉ</Badge>
            <span className="text-[10px] font-bold text-brand-neutral">Neutral (#F0F0F0)</span>
          </div>
        </div>
      </section>

      {/* Priority Tags */}
      <section className="space-y-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-brand-neutral border-b pb-2">Tags de Priorité</h2>
        <div className="flex gap-4">
          <span className="px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-sm uppercase tracking-tighter shadow-sm">Urgent</span>
          <span className="px-3 py-1 bg-orange-500 text-white text-[10px] font-black rounded-sm uppercase tracking-tighter shadow-sm">Sérieux</span>
          <span className="px-3 py-1 bg-gray-400 text-white text-[10px] font-black rounded-sm uppercase tracking-tighter shadow-sm">Normal</span>
        </div>
      </section>

      {/* Alerts */}
      <section className="space-y-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-brand-neutral border-b pb-2">Messages & Feedback</h2>
        <div className="space-y-3">
          <div className="bg-brand-darkred text-white p-4 rounded-lg flex items-center shadow-md">
            <Bell className="w-5 h-5 mr-3" />
            <span className="text-sm font-medium">Bannière critique / Alerte système Bilodeau</span>
          </div>
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-center text-blue-800">
            <Info className="w-5 h-5 mr-3" />
            <span className="text-sm font-medium">Information : Nouvelle mise à jour disponible.</span>
          </div>
          <div className="bg-green-50 border border-green-100 p-4 rounded-lg flex items-center text-green-800">
            <CheckCircle2 className="w-5 h-5 mr-3" />
            <span className="text-sm font-medium">Succès : L'opération a été complétée.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
