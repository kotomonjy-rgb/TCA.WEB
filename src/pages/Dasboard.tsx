import { useCallback, useEffect, useState } from "react";
import TdbHeader from "../components/tdb/TdbHeader";
import type { Item } from "../types/Badge";
import api from "../services/tcaService";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import type { LayoutContextType } from "../layouts/Layout";
import TdbDetailsByType from "../components/tdb/TdbDetailsByType";
import { BadgeCheck, ShieldAlert, ShieldCheck } from "lucide-react";


export default function Dashboard() {
   
    const {
        filterType,
        filterOrganisme,
        setFilterOrganisme
    } = useOutletContext<LayoutContextType>();

    const [organismes, setOrganismes] = useState<Item[]>([]);
    // const [filterOrganisme, setFilterOrganisme] = useState("%");

    const [tdb, setTdb] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Chargement Organisme
    useEffect(() => {
        const chargerOrganisme = async () => {
            try {

                const response = await api.get("/Badge/OrgList");                

                const liste = response.data.Data ?? [];

                setOrganismes(liste);                

            } catch (error) {
                console.error(
                    "Erreur chargement des types d'organisme :",
                    error
                );
            }
        };

        chargerOrganisme();
    }, []);

    // Chargement des Tdbs depuis l'API
    const chargeTdb = useCallback(async () => {

        try {
            setLoading(true);
            setError("");           

            const TypeBadge = filterType !== ""
                ? Number(filterType)
                : null;           

            const response = await api.get("/Tca/TdbGet", {
                params: {
                    codeOrganisme: filterOrganisme,                    
                    provisoire: TypeBadge
                }
            });

            const data = response.data;            

            const tdb: number[] = data.Data

            setTdb(tdb);

        } catch (err) {

            console.error(err);

            if (axios.isAxiosError(err)) {

                setError(
                    err.response
                        ? `Erreur HTTP ${err.response.status}`
                        : "Impossible de contacter le serveur API."
                );

            } else {
                setError("Une erreur inattendue est survenue.");
            }

            setTdb([]);

        } finally {
            setLoading(false);
        }

    }, [filterOrganisme, filterType]);

    // Chargement initial et actualisation des filtres API
    useEffect(() => {
        chargeTdb();
    }, [chargeTdb]);
  

    const dashboardCards = [
        {
            label: "En cours de traitement",
            icon: BadgeCheck,
            total: tdb.slice(0, 8).reduce((total, value) => total + value, 0),
            color: "text-blue-600",
            bg: "bg-blue-100"
        },
        {
            label: "En cours de validité",
            icon: ShieldCheck,
            total: tdb.slice(8, 10).reduce((total, value) => total + value, 0),
            color: "text-emerald-600",
            bg: "bg-emerald-100"
        },
        {
            label: "TCA non valide",
            icon: ShieldAlert,
            total: tdb.slice(10, 15).reduce((total, value) => total + value, 0),
            color: "text-red-600",
            bg: "bg-red-100"
        }
    ];

  return (
    <div>

        <TdbHeader
            loading={loading}
            filterOrganisme={filterOrganisme}
            organismes={organismes}
            onFilterOrganismeChange={setFilterOrganisme}
            onRefresh={chargeTdb}
        />
    

        {
            error && <div>Erreur</div>
        }

        <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6 mt-6">

            {dashboardCards.map((item, index) => {

                const Icon = item.icon;

                return (
                    <div
                        key={index}
                        className="flex items-center gap-4 bg-white p-6 rounded-lg shadow hover:shadow-md transition"
                    >
                        {/* Icône à gauche */}
                        <div className={`rounded-xl p-4 ${item.bg} ${item.color}`}>
                            <Icon size={30} />
                        </div>

                        {/* Libellé et nombre à droite */}
                        <div>
                            <h3 className="text-gray-500 text-sm font-medium">
                                {item.label}
                            </h3>

                            <p className="text-3xl font-bold mt-2 text-slate-800">
                                {item.total.toLocaleString("fr-FR")}
                            </p>
                        </div>

                    </div>
                );
            })}

        </div>

        {/* Détails des badges par état */}
        <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6 mt-6">

            <TdbDetailsByType
                tdb={tdb}
                type="0"
                codeOrganisme={filterOrganisme}
            />

            <TdbDetailsByType
                tdb={tdb}
                type="2"
                codeOrganisme={filterOrganisme}
            />

            <TdbDetailsByType
                tdb={tdb}
                type="3"
                codeOrganisme={filterOrganisme}
            />

        </div>
        

    </div>
  );
}
