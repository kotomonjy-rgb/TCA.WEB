
import { Link } from "react-router-dom";
import { ETAT_TCA } from "../../constantes/BadgeMenu";

interface Props {
    tdb: number[];
    type: string;
    codeOrganisme: string;
}

export default function TdbDetailsByType({ tdb, type, codeOrganisme }: Props) {

    const etats = ETAT_TCA.filter(
        item => item.type === type && item.nom !== "Tous"
    );

    return (
        <div className="mt-6 flex flex-col gap-2">

            {etats.map(etat => {

                const Icon = etat.icon;

                const total = Number(
                    tdb?.[Number(etat.code)] ?? 0
                );

                const params = new URLSearchParams({
                    type: etat.type,
                    etat: etat.code,
                    organisme: codeOrganisme
                });


                return (
                    <Link
                        key={`${etat.type}-${etat.code}`}
                        to={`/badges?${params.toString()}`}
                        className="flex items-center justify-between rounded-lg border border-slate-100 bg-white px-4 py-3 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:shadow-md"
                    >

                        <div className="flex items-center gap-3">

                            <div className={`rounded-lg bg-slate-50 p-2 ${etat.colorClass}`}>
                                <Icon size={20} />
                            </div>

                            <span className="text-sm font-medium text-slate-700">
                                {etat.nom}
                            </span>

                        </div>

                        <span className="min-w-[50px] rounded-lg bg-slate-100 px-3 py-1 text-center text-lg font-bold text-slate-800">
                            {total.toLocaleString("fr-FR")}
                        </span>

                    </Link>
                );
            })}

        </div>
    );
}
