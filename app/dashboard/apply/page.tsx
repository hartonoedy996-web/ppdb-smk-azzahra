import { submitApplication } from "@/app/dashboard/actions";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Upload } from "lucide-react";

export default async function ApplicationForm() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="max-w-3xl mx-auto">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Formulir Pendaftaran Siswa</h1>
                <p className="text-gray-500">Isi data diri anda dengan lengkap dan benar.</p>
            </header>

            <form action={submitApplication} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">NISN</label>
                        <input name="nisn" type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="Nomor Induk Siswa Nasional" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">NIK</label>
                        <input name="nik" type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="Nomor Induk Kependudukan" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Asal Sekolah</label>
                        <input name="school_origin" type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="SMP / MTs Asal" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon / WA</label>
                        <input name="phone_number" type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="08xxxxxxxxxx" />
                    </div>
                </div>

                {/* Document Upload Section */}
                <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Dokumen Pendukung <span className="text-sm font-normal text-gray-500">(Format: PDF/JPG, Max 2MB)</span></h3>

                    <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ijazah / SKL</label>
                            <input name="ijazah" type="file" accept=".pdf,.jpg,.jpeg,.png" className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-full file:border-0
                            file:text-sm file:font-semibold
                            file:bg-emerald-50 file:text-emerald-700
                            hover:file:bg-emerald-100
                        "/>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Kartu Keluarga (KK)</label>
                            <input name="kk" type="file" accept=".pdf,.jpg,.jpeg,.png" className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-full file:border-0
                            file:text-sm file:font-semibold
                            file:bg-emerald-50 file:text-emerald-700
                            hover:file:bg-emerald-100
                        "/>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Akta Kelahiran</label>
                            <input name="akta" type="file" accept=".pdf,.jpg,.jpeg,.png" className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-full file:border-0
                            file:text-sm file:font-semibold
                            file:bg-emerald-50 file:text-emerald-700
                            hover:file:bg-emerald-100
                        "/>
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                            <label className="block text-sm font-medium text-gray-800 mb-2">Bukti Pembayaran Pendaftaran</label>
                            <input name="bukti_pembayaran" type="file" accept=".pdf,.jpg,.jpeg,.png" className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-full file:border-0
                            file:text-sm file:font-semibold
                            file:bg-yellow-100 file:text-yellow-700
                            hover:file:bg-yellow-200
                        "/>
                            <p className="text-xs text-yellow-700 mt-2">*Upload struk transfer / bukti pembayaran biaya pendaftaran.</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-6">
                    <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-6 rounded-lg shadow-sm transition transform active:scale-95">
                        Kirim Pendaftaran
                    </button>
                </div>
            </form>
        </div>
    )
}
