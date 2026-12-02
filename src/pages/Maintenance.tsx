import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge, Button, SlideOver } from '../components/UI';
import { Key, Car, FileText, ClipboardCheck, Search, Filter, ChevronRight, CheckCircle2, User, ExternalLink, History, Clock, ShieldCheck, Plus, Tag, MessageSquareText } from 'lucide-react';
import { MOCK_BUILDINGS } from '../mockData';
import { cn } from '../lib/utils';

// Types for our new task system
type TaskType = 'keys' | 'parking' | 'maintenance' | 'administration' | 'notes' | 'inspection';
type ProfileTag = 'admin' | 'comptabilité' | 'maintenance' | 'location';

interface Task {
  id: string;
  buildingId: string;
  type: TaskType;
  tenantName: string;
  unit: string;
  isCompleted: boolean;
  completedAt?: Date;
  completedBy?: string;
  tag?: ProfileTag;
  notes?: string;
}

const COMPLETION_NAMES = ['Antonio', 'Michèle', 'Patricia', 'Éric'];

const INITIAL_TASKS: Task[] = [
  // Building 1 (Le 155)
  { id: '1', buildingId: 'b1', type: 'keys', tenantName: 'Jean Tremblay', unit: '402', isCompleted: false, tag: 'location' },
  { id: '2', buildingId: 'b1', type: 'keys', tenantName: 'Sophie Gagnon', unit: '105', isCompleted: false, tag: 'location', notes: 'Double pour le conjoint' },
  { id: '3', buildingId: 'b1', type: 'keys', tenantName: 'Marc-André Côté', unit: '301', isCompleted: false, tag: 'maintenance' },
  { id: '4', buildingId: 'b1', type: 'keys', tenantName: 'Isabelle Fortin', unit: '202', isCompleted: false, tag: 'admin' },
  { id: '5', buildingId: 'b1', type: 'keys', tenantName: 'Pierre Lavoie', unit: '505', isCompleted: false },
  { id: '6', buildingId: 'b1', type: 'parking', tenantName: 'Jean Tremblay', unit: '402', isCompleted: false, tag: 'location' },
  { id: '7', buildingId: 'b1', type: 'parking', tenantName: 'Luc Roy', unit: '110', isCompleted: false },
  { id: '8', buildingId: 'b1', type: 'administration', tenantName: 'Julie Lavoie', unit: '405', isCompleted: false, tag: 'comptabilité', notes: 'Vérifier dépôt de garantie' },
  { id: '9', buildingId: 'b1', type: 'notes', tenantName: 'Hélène Bouchard', unit: 'Lobby', isCompleted: false },
  
  // Building 2 (Malmo)
  { id: '10', buildingId: 'b2', type: 'maintenance', tenantName: 'Unit 102', unit: '102', isCompleted: false, tag: 'maintenance' },
  { id: '11', buildingId: 'b2', type: 'keys', tenantName: 'Julie Morin', unit: '205', isCompleted: false },
  { id: '12', buildingId: 'b2', type: 'administration', tenantName: 'Gestion Malmo', unit: 'Bureau', isCompleted: false, tag: 'admin', notes: 'Renouvellement assurance' },
  { id: '13', buildingId: 'b2', type: 'inspection', tenantName: 'Sûreté Inc.', unit: 'Tous', isCompleted: false, tag: 'maintenance', notes: 'Inspection annuelle des gicleurs' },
  
  // Completed tasks (to show the "7 days" logic)
  { id: 'c1', buildingId: 'b1', type: 'keys', tenantName: 'Ancien Locataire', unit: '101', isCompleted: true, completedAt: new Date(), completedBy: 'Antonio' },
];

export const Maintenance: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [filterActive, setFilterActive] = useState(false);
  const [selectedTaskView, setSelectedTaskView] = useState<{ buildingId: string; type: TaskType } | null>(null);

  // Stats grouped by building and type
  const buildingStats = useMemo(() => {
    const stats: Record<string, Record<TaskType, number>> = {};
    
    tasks.filter(t => !t.isCompleted).forEach(task => {
      if (!stats[task.buildingId]) {
        stats[task.buildingId] = { keys: 0, parking: 0, notes: 0, maintenance: 0, administration: 0, inspection: 0 };
      }
      stats[task.buildingId][task.type]++;
    });

    return stats;
  }, [tasks]);

  const toggleTaskStatus = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const isNowCompleted = !t.isCompleted;
        return { 
          ...t, 
          isCompleted: isNowCompleted, 
          completedAt: isNowCompleted ? new Date() : undefined,
          completedBy: isNowCompleted ? COMPLETION_NAMES[Math.floor(Math.random() * COMPLETION_NAMES.length)] : undefined
        };
      }
      return t;
    }));
  };

  const updateTaskNotes = (taskId: string, notes: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, notes } : t));
  };

  const addNewTask = () => {
    if (!selectedTaskView) return;
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      buildingId: selectedTaskView.buildingId,
      type: selectedTaskView.type,
      tenantName: 'Nouveau contact',
      unit: '---',
      isCompleted: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const currentViewTasks = useMemo(() => {
    if (!selectedTaskView) return [];
    return tasks.filter(t => 
      t.buildingId === selectedTaskView.buildingId && 
      t.type === selectedTaskView.type
    ).sort((a, b) => (a.isCompleted === b.isCompleted ? 0 : a.isCompleted ? 1 : -1));
  }, [tasks, selectedTaskView]);

  const selectedBuildingName = useMemo(() => {
    return MOCK_BUILDINGS.find(b => b.id === selectedTaskView?.buildingId)?.name;
  }, [selectedTaskView]);

  const taskTypeLabels: Record<TaskType, string> = {
    keys: 'Clés à produire',
    parking: 'Stationnements à préparer',
    maintenance: 'Maintenances prévues',
    administration: 'Validations & Sync.',
    notes: 'Autres tâches',
    inspection: 'Inspections'
  };

  const taskTypeIcons: Record<TaskType, any> = {
    keys: Key,
    parking: Car,
    maintenance: ClipboardCheck,
    administration: ShieldCheck,
    notes: FileText,
    inspection: ClipboardCheck
  };

  const displayedBuildings = filterActive 
    ? MOCK_BUILDINGS.filter(b => {
        const stats = buildingStats[b.id] as Record<TaskType, number> | undefined;
        if (!stats) return false;
        return (Object.values(stats) as number[]).some(count => count > 0);
      })
    : MOCK_BUILDINGS;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-charcoal">Tâches</h2>
          <p className="text-sm text-brand-neutral">Actions prioritaires par immeuble</p>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant={filterActive ? "primary" : "secondary"} 
            size="sm" 
            onClick={() => setFilterActive(!filterActive)}
          >
            <Filter className="w-4 h-4 mr-2" />
            Tâches actives uniquement
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedBuildings.map(building => {
          const stats = buildingStats[building.id] || { keys: 0, parking: 0, notes: 0, maintenance: 0, administration: 0, inspection: 0 };
          const types: TaskType[] = ['keys', 'parking', 'inspection', 'notes', 'maintenance'];
          const totalActive = (Object.values(stats) as number[]).reduce((a, b) => a + b, 0);

          return (
            <Card 
              key={building.id} 
              className={cn(
                "transition-all duration-300",
                totalActive > 0 ? "border-brand-bilodeau/20" : "opacity-80"
              )}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-charcoal flex items-center justify-center text-white">
                      <span className="font-bold">{building.name.substring(0, 2).toUpperCase()}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-charcoal">{building.name}</h3>
                      <p className="text-[10px] text-brand-neutral uppercase font-bold tracking-widest">{building.unitsCount} Unités</p>
                    </div>
                  </div>
                  {totalActive > 0 && <Badge variant="error">{totalActive} À FAIRE</Badge>}
                </div>

                <div className="space-y-1">
                  {['keys', 'parking', 'maintenance', 'inspection', 'administration', 'notes'].map((typeKey) => {
                    const type = typeKey as TaskType;
                    const count = stats[type] as number || 0;
                    const Icon = taskTypeIcons[type];
                    return (
                      <button
                        key={type}
                        onClick={() => {
                          if (type === 'administration') {
                            navigate('/comptabilite');
                          } else {
                            setSelectedTaskView({ buildingId: building.id, type });
                          }
                        }}
                        className={cn(
                          "w-full flex items-center justify-between p-3 rounded-lg transition-colors group text-left",
                          count > 0 
                            ? (type === 'administration' ? "bg-amber-50/50 hover:bg-amber-100/50 cursor-pointer" : "hover:bg-brand-bilodeau/5 cursor-pointer")
                            : "hover:bg-gray-50 cursor-pointer"
                        )}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={cn("w-4 h-4", count > 0 ? (type === 'administration' ? "text-amber-600" : "text-brand-bilodeau") : "text-brand-neutral/40")} />
                          <span className={cn(
                            "text-xs font-bold",
                            count > 0 ? "text-brand-charcoal" : "text-brand-neutral"
                          )}>
                            {type === 'administration' ? 'Fiches à valider / sync.' : taskTypeLabels[type]}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {count > 0 ? (
                            <span className={cn(
                              "text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full",
                              type === 'administration' ? "bg-amber-500" : "bg-brand-bilodeau"
                            )}>
                              {count}
                            </span>
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-green-500 opacity-40" />
                          )}
                          <ChevronRight className="w-3 h-3 text-brand-neutral opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <SlideOver 
        isOpen={!!selectedTaskView} 
        onClose={() => setSelectedTaskView(null)}
        title={selectedTaskView ? `${taskTypeLabels[selectedTaskView.type]} — ${selectedBuildingName}` : ''}
      >
        <div className="space-y-6">
          <div className="space-y-4">
            {currentViewTasks.map(task => (
                <div 
                  key={task.id} 
                  className={cn(
                    "p-4 rounded-xl border transition-all space-y-3",
                    task.isCompleted 
                      ? "bg-gray-50 border-gray-100 opacity-80" 
                      : "bg-white border-gray-100 shadow-sm hover:border-brand-bilodeau"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        task.isCompleted ? "bg-gray-200" : "bg-brand-bilodeau/10 text-brand-bilodeau"
                      )}>
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className={cn("text-sm font-bold", task.isCompleted ? "line-through text-brand-neutral" : "text-brand-charcoal")}>
                            {task.tenantName}
                          </p>
                          <Badge variant="neutral" className="text-[8px]">UNITÉ {task.unit}</Badge>
                        </div>
                        <div className="flex items-center space-x-2 mt-0.5">
                          {task.tag && (
                             <Badge variant="info" className="text-[7px] py-0 px-1.5 font-black uppercase flex items-center tracking-tighter">
                               <Tag className="w-2 h-2 mr-1" /> {task.tag}
                             </Badge>
                          )}
                          <button className="text-[10px] text-blue-600 font-bold flex items-center hover:underline decoration-blue-600/30">
                            Voir fiche <ExternalLink className="w-2.5 h-2.5 ml-1" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {task.isCompleted ? (
                        <div className="text-right">
                          <span className="text-[8px] font-black text-brand-neutral uppercase block">Complété par {task.completedBy}</span>
                          <button 
                            onClick={() => toggleTaskStatus(task.id)}
                            className="flex items-center text-[10px] text-brand-neutral font-medium hover:text-red-500 transition-colors"
                          >
                            <History className="w-3 h-3 mr-1" />
                            Décocher
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => toggleTaskStatus(task.id)}
                          className="group relative flex items-center justify-center h-10 w-10 rounded-full border-2 border-brand-bilodeau/20 hover:border-brand-bilodeau hover:bg-brand-bilodeau transition-all"
                        >
                          <CheckCircle2 className="w-5 h-5 text-brand-bilodeau group-hover:text-white" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="pl-14 space-y-2">
                    <div className="relative">
                      <MessageSquareText className="absolute left-2 top-2.5 w-3 h-3 text-brand-neutral/40" />
                      <textarea
                        className="w-full bg-gray-50 border border-gray-100 rounded-lg p-2 pl-7 text-[11px] outline-none focus:border-brand-bilodeau/30 resize-none min-h-[40px]"
                        placeholder="Ajouter une note..."
                        value={task.notes || ''}
                        onChange={(e) => updateTaskNotes(task.id, e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col space-y-4">
            <Button onClick={addNewTask} className="w-full" variant="secondary">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter une tâche
            </Button>
            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100/50 flex items-start space-x-3">
              <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
              <p className="text-[10px] text-blue-800 leading-relaxed font-medium">
                <strong>Note :</strong> Les tâches complétées sont visibles pendant 7 jours. Vous pouvez les décocher en cas d'erreur.
              </p>
            </div>
          </div>
        </div>
      </SlideOver>
    </div>
  );
};

