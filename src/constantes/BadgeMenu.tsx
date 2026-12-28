import {
  FileEdit,
  PenLine,
  XCircle,
  CheckCircle2,
  FileClock,
  Clock,
  BadgeDollarSign,
  PrinterCheck,
  Layers,
  ShieldCheck,
  Hourglass,
  type LucideIcon,
  PackageCheck,
  AlertTriangle,
  FileWarning,
  RotateCcw,
  Ban,
  BadgeCheck,
  ShieldAlert,
  Printer,
} from "lucide-react";

export type EtatMenuItem = {
  code: string;
  nom: string;
  icon: LucideIcon;
  colorClass?: string;
  type:string;
};

export const ETAT_TCA = [
  { code: "0", nom: "Brouillon", type: "0", icon: FileEdit, colorClass: "text-gray-400" },
  { code: "1", nom: "Saisie", type: "0", icon: PenLine, colorClass: "text-blue-500" },
  { code: "2", nom: "Refusé", type: "0", icon: XCircle, colorClass: "text-red-500" },
  { code: "3", nom: "Accepté", type: "0", icon: CheckCircle2, colorClass: "text-emerald-500" },
  { code: "4", nom: "En attente de NT", type: "0", icon: FileClock, colorClass: "text-amber-500" },
  { code: "5", nom: "En attente paiement", type: "0", icon: Clock, colorClass: "text-orange-500" },
  { code: "6", nom: "Payé", type: "0", icon: BadgeDollarSign, colorClass: "text-green-600" },
  { code: "7", nom: "Validé pour impression", type: "0", icon: PrinterCheck, colorClass: "text-indigo-500" },
  { code: "50", nom: "Tous", type: "0", icon: Layers, colorClass: "text-slate-600" },

  { code: "7", nom: "Prête à imprimer", type: "1", icon: Printer, colorClass: "text-indigo-500" },
  { code: "8", nom: "Déjà imprimé", type: "1", icon: PrinterCheck, colorClass: "text-emerald-500" },
  { code: "60", nom: "Tous", type: "1", icon: Layers, colorClass: "text-slate-600" },

  { code: "8", nom: "Prête à livrer", type: "2", icon: PackageCheck, colorClass: "text-gray-400" },
  { code: "9", nom: "Déjà livré", type: "2", icon: ShieldCheck, colorClass: "text-blue-500" },
  { code: "90", nom: "Expiré dans trois mois", type: "2", icon: AlertTriangle, colorClass: "text-red-500" },
  { code: "70", nom: "Tous", type: "2", icon: Layers, colorClass: "text-emerald-500" },

  { code: "10", nom: "Déjà expiré (à restituer)", type: "3", icon: FileWarning, colorClass: "text-gray-400" },
  { code: "11", nom: "Déjà restitué", type: "3", icon: RotateCcw, colorClass: "text-blue-500" },
  { code: "12", nom: "TCA Annulé", type: "3", icon: Ban, colorClass: "text-red-500" },
  { code: "80", nom: "Tous", type: "3", icon: Layers, colorClass: "text-emerald-500" },
] as const satisfies readonly EtatMenuItem[];

export type TypeEtatTca = (typeof ETAT_TCA)[number]["code"];

export const TYPE_TCA = [
  { code: "0", nom: "Permanent", type :"3", icon: ShieldCheck, colorClass: "text-gray-400" },
  { code: "1", nom: "Provisoire", type :"3", icon: Hourglass, colorClass: "text-blue-500" },  
] as const satisfies readonly EtatMenuItem[];

export type TypeTypeTca = (typeof TYPE_TCA)[number]["code"];

export type TypeBadge = "0"|"1"|"2"|"3";

export const TYPE_BADGE = [
    {
        code: "0",
        nom: "En cours de Traitement",
        type: "0",
        icon: BadgeCheck,
        colorClass: "text-gray-400",
    },
    {
        code: "1",
        nom: "En cours d'impression",
        type: "7",
        icon: PrinterCheck,
        colorClass: "text-blue-500",
    },
    {
        code: "2",
        nom: "En cours de Validité",
        type: "8",
        icon: ShieldCheck,
        colorClass: "text-red-500",
    },
    {
        code: "3",
        nom: "Non Valide",
        type: "10",
        icon: ShieldAlert,
        colorClass: "text-green-500",
    },
] as const satisfies readonly EtatMenuItem[];