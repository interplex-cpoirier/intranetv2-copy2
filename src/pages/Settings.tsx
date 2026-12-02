import React from 'react';
import { Card, Badge, Button } from '../components/UI';
import { Users, Lock, ShieldCheck, Mail, Building2, ChevronRight, Plus, Settings as SettingsIcon } from 'lucide-react';
import { MOCK_USERS, MOCK_BUILDINGS } from '../mockData';

export const Settings = () => {
  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-charcoal">Paramètres & Accès</h2>
          <p className="text-sm text-brand-neutral">Gestion des utilisateurs et permissions système</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un utilisateur
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Utilisateurs" subtitle="Membres de l'équipe Bilodeau">
            <div className="overflow-x-auto -mx-6">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-y border-gray-100">
                    <th className="px-6 py-3 font-bold text-brand-neutral text-[10px] uppercase tracking-widest">Utilisateur</th>
                    <th className="px-6 py-3 font-bold text-brand-neutral text-[10px] uppercase tracking-widest">Rôle</th>
                    <th className="px-6 py-3 font-bold text-brand-neutral text-[10px] uppercase tracking-widest">Accès</th>
                    <th className="px-6 py-3 font-bold text-brand-neutral text-[10px] uppercase tracking-widest">Statut</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_USERS.map(user => (
                    <tr key={user.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer group">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-brand-bilodeau/10 text-brand-bilodeau border border-brand-bilodeau/20 flex items-center justify-center font-bold text-xs ring-4 ring-white">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-bold text-brand-charcoal">{user.name}</p>
                            <p className="text-[10px] text-brand-neutral">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={user.role === 'admin' ? 'info' : 'neutral'}>
                          {user.role.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold text-brand-neutral">
                          {user.assignedBuildings[0] === 'all' ? 'TOUS LES IMMEUBLES' : `${user.assignedBuildings.length} IMMEUBLES`}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="success">ACTIF</Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-brand-neutral hover:text-brand-bilodeau">
                          <SettingsIcon className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Rôles & Permissions" subtitle="Définition des accès types">
            <div className="space-y-4">
              {[
                { name: 'Administrateur', desc: 'Contrôle total sur tous les immeubles et finances', users: 1 },
                { name: 'Agent de location', desc: 'Gestion des offres, baux et locataires', users: 3 },
                { name: 'Maintenance', desc: 'Gestion des tickets et accès techniques', users: 5 },
                { name: 'Administration', desc: 'Accès lectures/écritures sur les finances et rapports', users: 2 },
              ].map(role => (
                <div key={role.name} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-brand-bilodeau/30 transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <ShieldCheck className="w-5 h-5 text-brand-bilodeau" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-charcoal">{role.name}</p>
                      <p className="text-xs text-brand-neutral">{role.desc}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-brand-neutral uppercase">{role.users} Utilisateurs</p>
                    <button className="text-[10px] font-black text-brand-bilodeau uppercase tracking-widest mt-1">Éditer</button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Audit Log" subtitle="Dernières actions système">
            <div className="space-y-6">
              {[
                { user: 'Admin', action: 'Nouveau rôle créé: Super Agent', time: '14:30' },
                { user: 'Marc Dubois', action: 'Accès révoqué pour Unité #404', time: 'Hier' },
                { user: 'Admin', action: 'Paramètres billetterie modifiés', time: '2 Jours' },
              ].map((log, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="shrink-0 w-2 h-2 rounded-full bg-brand-bilodeau mt-1.5 shadow-[0_0_8px_rgba(204,0,0,0.4)]"></div>
                  <div>
                    <p className="text-xs font-bold text-brand-charcoal">{log.action}</p>
                    <p className="text-[10px] text-brand-neutral">{log.user} • {log.time}</p>
                  </div>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full text-[10px] tracking-widest font-black uppercase">Voir journal complet</Button>
            </div>
          </Card>

          <Card className="bg-brand-charcoal text-white border-none shadow-xl">
             <div className="space-y-4">
                <div className="p-3 bg-white/10 rounded-lg inline-block">
                  <Lock className="w-6 h-6 text-brand-bilodeau" />
                </div>
                <h3 className="text-lg font-black">Sécurité des accès</h3>
                <p className="text-xs text-brand-offwhite/70 leading-relaxed">
                  L'authentification multi-facteurs (MFA) est activée pour tous les comptes administrateurs par défaut.
                </p>
                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">Configurer 2FA</Button>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
