
import { useEffect, useState } from "react";
import axios from "axios";
import {
    RefreshCw,
    CalendarDays,
    AlertCircle,
    CreditCard,
    ChevronLeft,
    ChevronRight,
    Building2
} from "lucide-react";

import api from "../services/tcaService";
import NTModal from "../components/nts/NTModal";
import PaiementGet from "../components/nts/PaiementGet";
import DocumentModal from "../components/nts/DocumentModal";

interface PaiementItem {
    NT_Date: string;
    NT_Num: number;
    NT_Code: number;
    NT_ORG: string;
    NB_PFM: number;
    NB_TCA: number;
    PU: number;
    MONTANT: number;
    Nom: string;
}

interface Organisme {
    Code: string;
    Nom: string;
}

export default function Paiements() {

    const [paiementList, setPaiementList] = useState<PaiementItem[]>([]);
    const [year, setYear] = useState(new Date().getFullYear());

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
   
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const [showNTModal, setShowNTModal] = useState(false);
    const [selectedNTNum, setSelectedNTNum] = useState<number>(0);

    const [selectedDocumentNTNum, setSelectedDocumentNTNum] = useState(0);
    const [selectedDocumentNTCode, setSelectedDocumentNTCode] = useState(0);

    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [documentType, setDocumentType] = useState<"FACTURE" | "PAIEMENT">("FACTURE");
    const [documentMode, setDocumentMode] =  useState<"ADD" | "EDIT">("EDIT");

    const [documentNum, setDocumentNum] = useState("");
    const [documentDate, setDocumentDate] = useState("");

    const [organismes, setOrganismes] = useState<Organisme[]>([]);
    const [filterOrganisme, setFilterOrganisme] = useState("");

    useEffect(() => {
        const fetchOrganismes = async () => {
            try {
                const response = await api.get("/Badge/OrgList");

                const liste = response.data.Data ?? [];

                setOrganismes(liste);

            } catch (err) {
                console.error("Erreur chargement organismes :", err);
            }
        };

        fetchOrganismes();
    }, []);

    // Chargement de la liste des paiements
    const fetchPaiements = async (
        selectedYear: number,
        signal?: AbortSignal
    ) => {

        setLoading(true);
        setError("");

        try {

            const response = await api.get("/NT/PaiementList", {
                params: {
                    nt_year: selectedYear
                },
                signal
            });

            const body = response.data;

            const data = Array.isArray(body)
                ? body
                : body?.Data ?? body?.data;

            if (!Array.isArray(data)) {
                throw new Error("Format de réponse API invalide.");
            }

            setPaiementList(data);

            // setPage(1);

        } catch (err: unknown) {

            if (
                axios.isCancel(err) ||
                (axios.isAxiosError(err) && err.code === "ERR_CANCELED")
            ) {
                return;
            }

            setPaiementList([]);

            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.Message ??
                    err.response?.data?.message ??
                    "Impossible de récupérer la liste des paiements."
                );
            } else {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Une erreur est survenue."
                );
            }

        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    };

    // Chargement automatique à l'ouverture et au changement d'année
    useEffect(() => {

        const controller = new AbortController();

        fetchPaiements(year, controller.signal);

        return () => controller.abort();

    }, [year]);

    // Formatage des nombres
    const formatNumber = (value: number) =>
        new Intl.NumberFormat("fr-FR").format(value ?? 0);

    // Formatage de la date
    const formatDate = (value: string) => {
        if (!value) return "";
        return new Date(value).toLocaleDateString("fr-FR");
    };

    // Filtrage par organisme
    const paiementsFiltres = paiementList.filter(p =>
        !filterOrganisme ||
        String(p.NT_ORG ?? "").trim() === filterOrganisme
    );

    // Totaux  
        const totalMontant = paiementsFiltres.reduce(
        (total, p) => total + (p.MONTANT ?? 0), 0
    );

    // // Nombre de NT payés
    // const totalPaye = paiementList.filter(
    //     p => p.NT_Num != null && p.PAY_Date !== ""
    // ).length;

    // Pagination
    const totalPages = Math.ceil(
        paiementsFiltres.length / pageSize
    );

    const paginatedPaiements = paiementsFiltres.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    const startIndex = paiementsFiltres.length === 0
        ? 0
        : (page - 1) * pageSize + 1;

    const endIndex = Math.min(
        page * pageSize,
        paiementsFiltres.length
    );

    const handleOpenDocument = (
        type: "FACTURE" | "PAIEMENT",
        mode: "ADD" | "EDIT",
        numero: string,
        date: string,
        ntNum: number,
        ntCode: number
    ) => {
        setDocumentType(type);
        setDocumentMode(mode);
        setDocumentNum(numero);
        setDocumentDate(date);

        setSelectedDocumentNTNum(ntNum);
        setSelectedDocumentNTCode(ntCode);

        setShowDocumentModal(true);
    };

    return (

        <div className="space-y-6">           
            
            {/* HEADER */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                        <CreditCard size={25} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
                            Paiements
                        </h1>

                        <div className="flex items-center gap-2 mt-1">

                            <p className="text-sm text-gray-500">
                                Enregistrement trouvées pour l'année {year}
                            </p>

                            <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                {formatNumber(paiementsFiltres.length)}
                            </span>                           

                        </div>
                    </div>

                </div>

                <div className="flex flex-wrap items-center gap-2">

                    {/* ANNEE */}
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5">

                        <CalendarDays size={18} className="text-slate-500" />

                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(Number(e.target.value))}
                            className="w-20 outline-none text-sm font-semibold text-slate-700"
                            min="2020"
                            max="2027"
                        />

                    </div>

                    {/* FILTRE ORGANISME */}
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5">

                        <Building2 size={18} className="text-slate-500" />

                        <select
                            value={filterOrganisme}
                            onChange={(e) => {
                                setFilterOrganisme(e.target.value);
                                setPage(1);
                            }}
                            className="max-w-[220px] bg-transparent outline-none text-sm font-semibold text-slate-700"
                        >
                            <option value="">TOUS LES ORGANISMES</option>

                            {organismes.map(o => (
                                <option key={o.Code} value={o.Code}>
                                    {o.Nom}
                                </option>
                            ))}
                        </select>

                    </div>

                    {/* ACTUALISER */}
                    <button
                        onClick={() => fetchPaiements(year)}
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

            {/* ERREUR */}
            {error && (

                <div className="flex items-center gap-2 p-4
                                bg-red-50 border border-red-200
                                text-red-700 rounded-lg">

                    <AlertCircle size={20} />

                    <span>{error}</span>

                </div>

            )}

            {/* TABLEAU */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">                

                <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs">

                            <tr>

                                <th className="px-5 py-4">
                                    Note de travail
                                </th>                                                                

                                <th className="px-5 py-4 text-right">
                                    Code/Montant
                                </th>

                                <th className="px-5 py-4">
                                    Facture
                                </th>

                                <th className="px-5 py-4">
                                    Paiement
                                </th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td colSpan={7}
                                        className="text-center py-10 text-gray-500">

                                        <RefreshCw
                                            className="animate-spin inline mr-2"
                                            size={18}
                                        />

                                        Chargement des paiements...

                                    </td>
                                </tr>

                            ) : error ? (

                                <tr>
                                    <td colSpan={7}
                                        className="text-center py-10 text-gray-400">

                                        Chargement impossible.

                                    </td>
                                </tr>

                            ) : paiementsFiltres.length === 0 ? (

                                <tr>
                                    <td colSpan={7}
                                        className="text-center py-10 text-gray-400">

                                        Aucun paiement trouvé pour cette année.

                                    </td>
                                </tr>

                            ) : (

                                paginatedPaiements.map((p, index) => (

                                    <tr
                                        key={`${p.NT_Num}-${p.NT_Code}-${index}`}
                                        className="hover:bg-blue-50 transition"
                                    >

                                        <td className="px-5 py-4 font-semibold text-[#224abe] whitespace-nowrap">

                                            <button
                                                type="button"                                                
                                                onClick={() => {
                                                setSelectedNTNum(Number(p.NT_Num));
                                                setShowNTModal(true);
                                                }}
                                                className="text-blue-600 font-semibold hover:text-blue-800 hover:underline"
                                                title="Consulter NT"
                                            >
                                                {p.NT_Num} - {formatDate(p.NT_Date)}
                                            </button>

                                            <p className="text-gray-800 text-sm">
                                                {p.Nom}
                                            </p>
                                        </td>                                   

                                        <td className="px-5 py-4 text-right font-semibold text-gray-800">
                                            <p className="text-gray-500 text-sm">
                                                {p.NT_Code}
                                            </p>
                                            <p className="text-gray-900 text-sm">
                                                {formatNumber(p.MONTANT)}
                                            </p>
                                        </td>

                                        <PaiementGet
                                            nt_num={p.NT_Num}
                                            nt_code={p.NT_Code}
                                            onOpenDocument={handleOpenDocument}
                                        />                                  

                                    </tr>

                                ))

                            )}

                        </tbody>

                        {!loading && !error && paiementsFiltres.length > 0 && (

                            <tfoot className="bg-gray-50 font-bold">

                                <tr>

                                    <td className="px-5 py-4">
                                        TOTAL
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        {formatNumber(totalMontant)}
                                    </td>
                                    
                                    <td className="px-5 py-4 text-right">
                                        
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        
                                    </td>

                                </tr>

                            </tfoot>

                        )}

                    </table>

                </div>

            </div>

            {/* PAGINATION */}
            {!loading && !error && paiementsFiltres.length > 0 && (

                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 sm:flex-row">

                    {/* INFORMATIONS */}
                    <div className="flex flex-wrap items-center gap-3">

                        <p className="text-sm text-slate-500">
                            Affichage de{" "}
                            <span className="font-semibold text-slate-700">
                                {startIndex}
                            </span>
                            {" "}à{" "}
                            <span className="font-semibold text-slate-700">
                                {endIndex}
                            </span>
                            {" "}sur{" "}
                            <span className="font-semibold text-slate-700">
                                {formatNumber(paiementsFiltres.length)}
                            </span>
                            {" "}paiements
                        </p>

                        <select
                            value={pageSize}
                            onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setPage(1);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-700 outline-none focus:border-blue-500"
                        >
                            <option value={10}>10 / page</option>
                            <option value={20}>20 / page</option>
                            <option value={50}>50 / page</option>
                        </select>

                    </div>

                    {/* BOUTONS */}
                    <div className="flex items-center gap-2">

                        <button
                            type="button"
                            onClick={() => setPage(prev => Math.max(1, prev - 1))}
                            disabled={page === 1}
                            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft size={16} />
                            Précédent
                        </button>

                        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                            {page} / {totalPages}
                        </span>

                        <button
                            type="button"
                            onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={page >= totalPages}
                            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Suivant
                            <ChevronRight size={16} />
                        </button>

                    </div>

                </div>

            )}


            <NTModal
                show={showNTModal}
                onClose={() => setShowNTModal(false)}
                ntNum={selectedNTNum}
            />

            <DocumentModal
                isOpen={showDocumentModal}
                type={documentType}
                mode={documentMode}
                ntNum={selectedDocumentNTNum}
                ntCode={selectedDocumentNTCode}
                numero={documentNum}
                date={documentDate}
                onClose={() => setShowDocumentModal(false)}
                onSave={(num, date) => {
                    if (documentType === "FACTURE") {
                        console.log("Facture :", documentMode, num, date);
                    } else {
                        console.log("Paiement :", documentMode, num, date);
                    }

                    fetchPaiements(year);
                    setShowDocumentModal(false);
                }}
            />

        </div>
    );
}
