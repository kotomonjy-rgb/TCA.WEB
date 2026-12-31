
import { RefreshCw, LayoutDashboard } from "lucide-react";
import type { Item } from "../../types/Badge";

interface Props {
    loading: boolean;
    filterOrganisme: string;
    organismes: Item[];
    onFilterOrganismeChange: (value: string) => void;
    onRefresh: () => void;
}

export default function TdbHeader({
    loading,
    filterOrganisme,
    organismes,
    onFilterOrganismeChange,
    onRefresh
}: Props) {

    return (
        <div className="mb-6 flex flex-wrap items-center gap-4">

            {/* Titre */}
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                    <LayoutDashboard size={26} />
                </div>

                <h1 className="text-2xl font-bold text-slate-800">
                    Tableau de bord
                </h1>
            </div>

            {/* Filtres et actualisation à droite */}
            <div className="ml-auto flex flex-wrap items-end gap-3">

                {/* Filtre organisme */}
                <div>                   

                    <select
                        value={filterOrganisme}
                        onChange={e =>
                            onFilterOrganismeChange(e.target.value)
                        }
                        className="w-52 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="%">TOUS LES ORGANISMES</option>

                        {organismes.map(organisme => (
                            <option
                                key={organisme.Code}
                                value={organisme.Code}
                            >
                                {organisme.Nom}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Bouton actualiser */}
                <button
                    type="button"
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

            </div>
        </div>
    );
}
