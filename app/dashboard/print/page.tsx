import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import { PrintFloatingButton, PrintHeaderButton } from "./print-actions";

export default async function PrintCardPage() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: student } = await supabase
        .from("students")
        .select("*, profiles(full_name)")
        .eq("id", user.id)
        .single();

    if (!student || student.registration_status !== 'verified') {
        return (
            <div className="p-8 text-center text-red-600">
                Kartu tidak tersedia. Pastikan pendaftaran Anda telah diverifikasi.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8 flex justify-center items-start print:bg-white print:p-0">
            <div className="bg-white w-[210mm] min-h-[297mm] p-12 shadow-xl print:shadow-none print:w-full print:h-full">
                {/* Print Button - Hidden when printing */}
                <div className="mb-8 print:hidden flex justify-between items-center bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <div>
                        <h3 className="font-bold text-blue-900">Preview Kartu Pendaftaran</h3>
                        <p className="text-sm text-blue-700">Tekan tombol cetak atau Ctrl+P untuk menyimpan sebagai PDF.</p>
                    </div>
                    <PrintHeaderButton />
                </div>

                {/* Card Content */}
                <div className="border-4 border-double border-gray-800 p-8 relative">
                    {/* Header */}
                    <div className="flex items-center gap-6 border-b-2 border-gray-800 pb-6 mb-8">
                        {/* Logo Placeholder */}
                        <div className="w-24 h-24 bg-emerald-600 flex items-center justify-center text-white font-bold text-3xl rounded-full print:bg-emerald-600 print:print-color-adjust-exact">
                            SMK
                        </div>
                        <div className="flex-1 text-center">
                            <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wider mb-2">Kartu Tanda Peserta</h1>
                            <h2 className="text-xl font-semibold text-gray-700">PPDB SMK Azzahra Sepatan</h2>
                            <p className="text-gray-500 mt-1">Tahun Pelajaran {new Date().getFullYear()}/{new Date().getFullYear() + 1}</p>
                        </div>
                        {/* QR Code Placeholder */}
                        <div className="w-24 h-24 bg-gray-100 border border-gray-300 flex items-center justify-center text-xs text-center p-2 text-gray-400">
                            QR CODE
                        </div>
                    </div>

                    {/* Student Info */}
                    <div className="grid grid-cols-3 gap-8">
                        <div className="col-span-2 space-y-4">
                            <div className="grid grid-cols-3 gap-4 border-b border-gray-200 pb-2">
                                <span className="font-semibold text-gray-600">No. Pendaftaran</span>
                                <span className="col-span-2 font-mono font-bold text-lg text-gray-900">REG-{student.created_at.slice(0, 4)}-{student.id.slice(0, 4).toUpperCase()}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 border-b border-gray-200 pb-2">
                                <span className="font-semibold text-gray-600">Nama Lengkap</span>
                                <span className="col-span-2 font-medium text-gray-900 uppercase">{student.profiles?.full_name}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 border-b border-gray-200 pb-2">
                                <span className="font-semibold text-gray-600">NISN</span>
                                <span className="col-span-2 text-gray-900">{student.nisn}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 border-b border-gray-200 pb-2">
                                <span className="font-semibold text-gray-600">Asal Sekolah</span>
                                <span className="col-span-2 text-gray-900">{student.school_origin}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 border-b border-gray-200 pb-2">
                                <span className="font-semibold text-gray-600">Status</span>
                                <span className="col-span-2 font-bold text-emerald-700 bg-emerald-50 inline-block px-2 rounded print:bg-transparent print:p-0 print:text-black">DITERIMA</span>
                            </div>
                        </div>

                        {/* Photo Area */}
                        <div className="flex flex-col items-center">
                            <div className="w-40 h-52 border-2 border-gray-300 bg-gray-50 flex items-center justify-center text-gray-400 mb-2">
                                <span className="text-sm">FOTO 3x4</span>
                            </div>
                            <p className="text-xs text-gray-500 text-center">*Tempel foto terbaru background warna merah/biru</p>
                        </div>
                    </div>

                    {/* Footer / Signature Area */}
                    <div className="mt-16 flex justify-between items-end">
                        <div className="text-center w-1/3">
                            <p className="text-sm text-gray-600 mb-16">Siswa Pendaftar,</p>
                            <p className="font-bold border-b border-gray-400 pb-1">{student.profiles?.full_name}</p>
                        </div>
                        <div className="text-center w-1/3">
                            <p className="text-sm text-gray-600 mb-2">Tangerang, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                            <p className="text-sm text-gray-600 mb-16">Panitia PPDB,</p>
                            <p className="font-bold border-b border-gray-400 pb-1">Admin SMK Azzahra</p>
                        </div>
                    </div>

                    <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-400">
                        Dicetak otomatis oleh Sistem PPDB Online SMK Azzahra Sepatan pada {new Date().toLocaleString('id-ID')}
                    </div>
                </div>
            </div>
            <PrintFloatingButton />
        </div>
    );
}
