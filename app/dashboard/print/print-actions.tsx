'use client'

import { Printer } from "lucide-react";

export function PrintFloatingButton() {
    return (
        <button
            onClick={() => window.print()}
            className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg print:hidden flex items-center gap-2 font-bold z-50 transition-transform hover:scale-105 active:scale-95"
            title="Print Page"
        >
            <Printer size={24} />
            Print
        </button>
    )
}

export function PrintHeaderButton() {
    return (
        <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition"
        >
            <Printer size={20} />
            Cetak / Simpan PDF
        </button>
    )
}
