
import { RefreshCw, BadgeCheck, Printer} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { TYPE_BADGE } from "../../constantes/BadgeMenu";

interface Props {
    TypeBadge:string;
    loading: boolean;
    totalItems: number,
    onRefresh: () => void;
    handleAdd: () => void;
    handlePrint: () => void;
}

export default function BadgeHeader({
    TypeBadge,
    loading,
    totalItems,
    onRefresh,
    handleAdd,
    handlePrint
}: Props) {

    const { hasRole } = useAuth(); 

    const badgeType = TYPE_BADGE.find(
        item => item.code === TypeBadge
    );

    const Icon = badgeType?.icon ?? BadgeCheck;
    const Titre = badgeType?.nom ?? "Inconnu";
    
    return (
        <div className="mb-6 flex flex-wrap items-center gap-4">

        {/* Titre et nombre de badges */}
        <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">                
                <Icon size={26} />
            </div>

            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    <span>{Titre}</span>                  
                </h1>                                
            </div>
            <div>
                <span className="text-xl font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    {totalItems}
                </span>
            </div>
        </div>

        {/* Boutons alignés à droite */}
        <div className="ml-auto flex items-center gap-3">
            <button
                onClick={onRefresh}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
            >
                <RefreshCw
                    size={17}
                    className={loading ? "animate-spin" : ""}
                />
                Actualiser
            </button>

            <button
                type="button"
                onClick={handlePrint}
                title="Imprimer la liste confirmée"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors"
            >
                <Printer size={18} />
                Imprimer
            </button>

            { hasRole("ECRIRE") &&
                <button
                    onClick={handleAdd}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Ajouter un badge
                </button>
            }
            
        </div>

    </div>
    );
}
