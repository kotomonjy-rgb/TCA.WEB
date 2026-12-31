import { ETAT_TCA } from "../../constantes/BadgeMenu";

interface Props {
    tdb: number[];
}

const GROUPES = [
    { type: "0", titre: "TCA En cours de traitement" },
    { type: "1", titre: "TCA En cours d'impression" },
    { type: "2", titre: "TCA valide" },
    { type: "3", titre: "TCA non valide" },
];

export default function TdbDetails({ tdb }: Props) {

    return (
        <div className="space-y-6 mt-6">

            {GROUPES.map(groupe => {

                const etats = ETAT_TCA.filter(
                    item => item.type === groupe.type
                );

                return (
                    <div key={groupe.type}>

                        <h3 className="mb-3 text-lg font-semibold text-slate-700">
                            {groupe.titre}
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                            {etats.map(etat => {

                                const Icon = etat.icon;

                                // Nombre correspondant à l'état
                                const total = etat.code === "50"
                                    ? tdb.slice(0, 8).reduce((a, b) => a + b, 0)
                                    : etat.code === "60"
                                    ? tdb[7] + tdb[8]
                                    : etat.code === "70"
                                    ? tdb.slice(8, 10).reduce((a, b) => a + b, 0)
                                    : etat.code === "80"
                                    ? tdb.slice(10, 15).reduce((a, b) => a + b, 0)
                                    : etat.code === "90"
                                    ? tdb[14]
                                    : tdb[Number(etat.code)] ?? 0;

                                return (
                                    <div
                                        key={`${etat.type}-${etat.code}`}
                                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm hover:shadow-md transition"
                                    >
                                        <div className={`rounded-lg bg-slate-50 p-3 ${etat.colorClass}`}>
                                            <Icon size={23} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm text-slate-500">
                                                {etat.nom}
                                            </p>

                                            <p className="text-2xl font-bold text-slate-800">
                                                {total.toLocaleString("fr-FR")}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                );
            })}

        </div>
    );
}
