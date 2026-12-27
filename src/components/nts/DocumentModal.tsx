
import { useEffect, useState } from "react";
import {
    X,
    FileText,
    Save,
    Loader2,
    AlertCircle
} from "lucide-react";

import tcaService from "../../services/tcaService";

interface DocumentModalProps {
    isOpen: boolean;
    type: "FACTURE" | "PAIEMENT";
    mode: "ADD" | "EDIT";
    ntNum: number;
    ntCode: number;
    numero: string;
    date: string;
    onClose: () => void;
    onSave: (numero: string, date: string) => void;
}

export default function DocumentModal({
    isOpen,
    type,
    mode,
    ntNum,
    ntCode,
    numero,
    date,
    onClose,
    onSave
}: DocumentModalProps) {

    const [num, setNum] = useState(numero);
    const [docDate, setDocDate] = useState(date);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const isAdd = mode === "ADD";
    const isFacture = type === "FACTURE";

    const styles = isFacture
        ? {
            icon: "bg-blue-100 text-blue-600",
            input: "focus:border-blue-500 focus:ring-blue-100",
            button: "bg-blue-600 hover:bg-blue-700"
        }
        : {
            icon: "bg-green-100 text-green-600",
            input: "focus:border-green-500 focus:ring-green-100",
            button: "bg-green-600 hover:bg-green-700"
        };

    useEffect(() => {
        if (isOpen) {
            setNum(numero);
            setDocDate(date);
            setError("");
        }
    }, [isOpen, numero, date]);

    if (!isOpen) return null;

    // =====================================
    // ENREGISTREMENT FACTURE / PAIEMENT
    // =====================================

    const handleSave = async () => {

        if (!num.trim() || !docDate || saving) return;

        try {
            setSaving(true);
            setError("");

            console.log("NT_Num :", ntNum);
            console.log("NT_Code :", ntCode);

            if (!ntNum || !ntCode) {
                setError("Numéro ou code NT invalide.");
                return;
            }

            const paiement = {
                NT_Num: ntNum,
                NT_Code: ntCode,

                FACTURE_Num: isFacture ? num.trim() : null,
                FACTURE_Date: isFacture ? docDate : null,

                PAYEMENT_Num: !isFacture ? num.trim() : null,
                PAYEMENT_Date: !isFacture ? docDate : null
            };

            const response = await tcaService.post(
                "/NT/PaiementSave",
                paiement
            );

            const result = response.data;

            if (!result.Success) {
                setError(
                    result.Errors?.join(", ") ||
                    result.Message ||
                    "Enregistrement impossible."
                );
                return;
            }

            // Notification au composant parent
            onSave(num.trim(), docDate);

            // Fermeture modal
            onClose();

        } catch (err: any) {
            console.error("Erreur PaiementSave :", err);

            const data = err.response?.data;

            setError(
                data?.Errors?.join(", ") ||
                data?.Message ||
                "Erreur lors de l'enregistrement."
            );

        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-xl">

                {/* HEADER */}
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">

                    <div className="flex items-center gap-3">

                        <div className={`rounded-lg p-2 ${styles.icon}`}>
                            <FileText size={20} />
                        </div>

                        <h2 className="text-lg font-bold text-slate-800">
                            {isAdd
                                ? (isFacture ? "Ajouter une facture" : "Ajouter un paiement")
                                : (isFacture ? "Modifier la facture" : "Modifier le paiement")
                            }
                        </h2>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* BODY */}
                <div className="space-y-4 p-5">

                    {error && (
                        <div className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            <AlertCircle size={18} className="shrink-0 mt-0.5" />
                            <span>{error}</span>
                        </div>
                    )}

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-600">
                            {isFacture ? "Numéro facture" : "Numéro BL"}
                        </label>

                        <input
                            type="text"
                            value={num}
                            onChange={(e) => setNum(e.target.value)}
                            disabled={saving}
                            className={`w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 ${styles.input}`}
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-600">
                            {isFacture ? "Date facture" : "Date paiement"}
                        </label>

                        <input
                            type="date"
                            value={docDate}
                            onChange={(e) => setDocDate(e.target.value)}
                            disabled={saving}
                            className={`w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 ${styles.input}`}
                        />
                    </div>

                </div>

                {/* FOOTER */}
                <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                    >
                        Fermer
                    </button>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={!num.trim() || !docDate || saving}
                        className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${styles.button}`}
                    >
                        {saving ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : (
                            <Save size={16} />
                        )}

                        {saving ? "Enregistrement..." : "Enregistrer"}
                    </button>

                </div>

            </div>

        </div>
    );
}
