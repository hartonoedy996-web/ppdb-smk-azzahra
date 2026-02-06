'use client'

import { Download } from "lucide-react";

export default function ExportButton({ students }: { students: any[] }) {
    const handleExport = () => {
        if (!students || students.length === 0) {
            alert("Tidak ada data untuk diexport");
            return;
        }

        // Define headers
        const headers = [
            "Nama Lengkap",
            "NISN",
            "NIK",
            "Asal Sekolah",
            "No. Telepon",
            "Status Pendaftaran",
            "Tanggal Daftar",
            "Link Ijazah",
            "Link KK",
            "Link Akta"
        ];

        // Format data rows
        const rows = students.map(s => [
            `"${s.profiles?.full_name || ''}"`,
            `"${s.nisn || ''}"`,
            `"${s.nik || ''}"`,
            `"${s.school_origin || ''}"`,
            `"${s.phone_number || ''}"`,
            s.registration_status,
            new Date(s.created_at).toLocaleDateString('id-ID'),
            s.documents?.ijazah || '',
            s.documents?.kk || '',
            s.documents?.akta || ''
        ]);

        // Combine headers and rows
        const csvContent = [
            headers.join(","),
            ...rows.map(r => r.join(","))
        ].join("\n");

        // Create blob and download link
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `ppdb_export_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
            title="Download Excel / CSV"
        >
            <Download size={16} />
            Export Data
        </button>
    );
}
