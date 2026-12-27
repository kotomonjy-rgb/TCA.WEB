
import { useEffect, useState } from "react";
import {   
    Loader2,
    AlertCircle,  
    Plus,
    FileText
} from "lucide-react";
import api from "../../services/tcaService";
import { useAuth } from "../../contexts/AuthContext";

interface PaiementDto {
    NT_Num: number;
    NT_Code: number;
    PAY_Date: string;
    MONTANT: number;
    FACTURE_Num: string;
    FACTURE_Date: string;
    PAYEMENT_Num: string;
    PAYEMENT_Date: string;
    FACTURE_DocSrc: string;
    PAYEMENT_DocSrc: string;
}

interface ApiResponse {
    Success: boolean;
    Message: string;
    Data: PaiementDto | null;
    Errors: string[];
}

interface PaiementGetProps {
    nt_num: number;
    nt_code: number;
    onOpenDocument: (
        type: "FACTURE" | "PAIEMENT",
        mode: "ADD" | "EDIT",
        numero: string,
        date: string,
        ntNum: number,
        ntCode: number
    ) => void;
}

const API_BASE_URL = "https://localhost/Tca-Api/PjTca/Pj/"; 

export default function PaiementGet({
    nt_num,
    nt_code,
    onOpenDocument
}: PaiementGetProps) {

    const [paiement, setPaiement] = useState<PaiementDto | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");   

    useEffect(() => {

        const fetchPaiement = async () => {

            setLoading(true);
            setError("");
            setPaiement(null);

            try {

                const response = await api.get<ApiResponse>(
                    "/NT/PaiementGet",
                    {
                        params: { nt_num, nt_code }
                    }
                );

                const result = response.data;

                if (result.Success && result.Data) {
                    setPaiement(result.Data);
                } else {
                    setError(
                        result.Errors?.join(", ") ||
                        result.Message ||
                        "Aucun paiement trouvé."
                    );
                }

            } catch (err: any) {

                console.error("Erreur PaiementGet :", err);

                setError(
                    err.response?.data?.Message ||
                    err.message ||
                    "Erreur lors du chargement du paiement."
                );

            } finally {
                setLoading(false);
            }
        };

        if (nt_num && nt_code) {
            fetchPaiement();
        }

    }, [nt_num, nt_code]);

    const formatDate = (date?: string) => {
        if (!date) return "-";

        return new Date(date + "T00:00:00").toLocaleDateString("fr-FR");
    };
   
    const { hasRole } = useAuth(); 
     
    const openDocumentModal = (
        type: "FACTURE" | "PAIEMENT",
        mode: "ADD" | "EDIT"
    ) => {
        if (!paiement || !hasRole("NT")) return;

        const numero = type === "FACTURE"
            ? paiement.FACTURE_Num || ""
            : paiement.PAYEMENT_Num || "";

        const date = type === "FACTURE"
            ? paiement.FACTURE_Date?.substring(0, 10) || ""
            : paiement.PAYEMENT_Date?.substring(0, 10) || "";
        
        onOpenDocument(
            type,
            mode,
            mode === "ADD" ? "" : numero,
            mode === "ADD" ? "" : date,
            nt_num,
            nt_code
        );
    };

    return (
        <>
            {/* CHARGEMENT */}
            {loading && (
                <td className="px-5 py-4" colSpan={2}>
                    <Loader2 size={20} className="animate-spin" />
                    Chargement...
                </td>
            )}

            {/* ERREUR */}
            {!loading && error && (
                <td className="px-5 py-4" colSpan={2}>
                    <AlertCircle size={20} />
                    {error}
                </td>
            )}

            {/* FACTURE */}
            {!loading && paiement && (
                <td className="px-5 py-4">

                    {paiement.FACTURE_Num != null ? (

                        <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
                            
                            <button
                                type="button"                               
                                onClick={() => openDocumentModal("FACTURE", "EDIT")}
                                className="text-left font-medium text-slate-700 hover:text-blue-600 hover:underline transition-colors"
                                title="Modifier la facture"
                            >
                                Facture n° {paiement.FACTURE_Num} du {formatDate(paiement.FACTURE_Date)}
                            </button>                        

                            <div className="ml-4">
                            {
                                paiement.FACTURE_DocSrc ? (
                                    <a
                                        href={`${API_BASE_URL}${paiement.FACTURE_DocSrc}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                                        title="Ouvrir le document source"
                                    >
                                        <FileText size={16} />
                                        Voir la facture
                                    </a>
                                ) : (
                                    hasRole("NT") && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                // TODO : Ouvrir formulaire Ajouter PJ facture
                                            }}
                                            className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
                                        >
                                            <Plus size={16} />
                                            Ajouter PJ
                                        </button>
                                    )
                                )}
                            </div>

                        </div>

                    ) : (
                        hasRole("NT") &&

                        <button
                            type="button"
                            onClick={() => openDocumentModal("FACTURE", "ADD")}
                            className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
                        >
                            <Plus size={17} />
                            Ajouter facture
                        </button>

                    )}

                </td>
            )}

            {/* PAIEMENT */}
            {
                !loading && paiement && (
                    
                <td className="px-5 py-4">

                    {paiement.PAYEMENT_Num != null ? (

                        <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">

                            <button
                                type="button"
                                onClick={() => openDocumentModal("PAIEMENT", "EDIT")}
                                className="text-left font-medium text-slate-700 hover:text-green-600 hover:underline transition-colors"
                                title="Modifier le paiement"
                            >
                                Paiement n° {paiement.PAYEMENT_Num} du {formatDate(paiement.PAYEMENT_Date)}
                            </button>

                            <div className="ml-4">

                                {paiement.PAYEMENT_DocSrc ? (

                                    <a
                                        href={`${API_BASE_URL}${paiement.PAYEMENT_DocSrc}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-800 hover:underline"
                                        title="Ouvrir le document source"
                                    >
                                        <FileText size={16} />
                                        Voir le paiement
                                    </a>

                                ) : (

                                    hasRole("NT") && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                // TODO : Ouvrir formulaire Ajouter PJ paiement
                                            }}
                                            className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-600 hover:bg-green-100 transition-colors"
                                        >
                                            <Plus size={16} />
                                            Ajouter PJ
                                        </button>
                                    )

                                )}

                            </div>

                        </div>

                    ) : (

                        hasRole("NT") && (
                            <button
                                type="button"
                                onClick={() => openDocumentModal("PAIEMENT", "ADD")}
                                className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-600 hover:bg-green-100 transition-colors"
                            >
                                <Plus size={17} />
                                Ajouter paiement
                            </button>
                        )

                    )}

                </td>
            )}
           
        </>
    );
}
