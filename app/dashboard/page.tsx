import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";

export default async function StudentDashboard() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Fetch student data
    const { data: student } = await supabase
        .from("students")
        .select("*")
        .eq("id", user.id)
        .single();

    // If student record doesn't exist yet (first login)
    const isNewStudent = !student;

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Siswa</h1>
                <p className="text-gray-500">Selamat datang, {user.user_metadata.full_name}</p>
            </header>

            {/* Notification Banners */}
            {student && student.registration_status === 'verified' && (
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10 flex items-start gap-4">
                        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                            <CheckCircle size={32} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold mb-2">Selamat! Pendaftaran Anda Diterima</h2>
                            <p className="text-emerald-50 mb-4">Berkas pendaftaran Anda telah diverifikasi dan dinyatakan valid. Selamat bergabung menjadi bagian dari keluarga besar SMK Azzahra Sepatan.</p>
                            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20 inline-block">
                                <p className="text-sm font-semibold mb-1">Langkah Selanjutnya:</p>
                                <ul className="list-disc list-inside text-sm text-emerald-50 space-y-1 mb-3">
                                    <li>Cetak bukti pendaftaran ini (Kartu Peserta).</li>
                                    <li>Lakukan daftar ulang ke sekolah membawa berkas asli.</li>
                                    <li>Pantau jadwal Masa Pengenalan Lingkungan Sekolah (MPLS).</li>
                                </ul>
                                <Link href="/dashboard/print" target="_blank" className="inline-flex items-center gap-2 bg-white text-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-50 transition shadow-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>
                                    Cetak Kartu Bukti
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {student && student.registration_status === 'rejected' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-800 flex items-start gap-4">
                    <AlertCircle size={24} className="text-red-600 flex-shrink-0 mt-1" />
                    <div>
                        <h2 className="font-bold text-lg mb-1">Mohon Maaf, Pendaftaran Belum Dapat Diterima</h2>
                        <p className="text-red-600">Terima kasih telah mendaftar. Setelah verifikasi berkas, kami menemukan ketidaksesuaian atau persyaratan yang belum terpenuhi. Silahkan hubungi panitia PPDB untuk informasi lebih lanjut.</p>
                    </div>
                </div>
            )}

            {/* Status Cards */}
            <div className="grid gap-6 md:grid-cols-3">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-gray-500 text-sm font-medium mb-1">Status Pendaftaran</h3>
                    <div className="flex items-center gap-2">
                        {!student ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                Belum Mendaftar
                            </span>
                        ) : student.registration_status === 'pending' ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                <Clock size={12} /> Menunggu Verifikasi
                            </span>
                        ) : student.registration_status === 'verified' ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                <CheckCircle size={12} /> Terverifikasi
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                <AlertCircle size={12} /> Ditolak
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Action Area */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {isNewStudent ? (
                    <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                            <Clock size={32} />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Lengkapi Data Pendaftaran</h3>
                        <p className="text-gray-500 mb-6 max-w-md mx-auto">Anda belum melengkapi formulir pendaftaran. Silahkan isi data diri dan upload dokumen yang diperlukan.</p>
                        <Link href="/dashboard/apply" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium transition inline-block">
                            Isi Formulir Pendaftaran
                        </Link>
                        {/* Note: In a real app, this would open a form or redirect to /dashboard/apply */}
                    </div>
                ) : (
                    <div className="p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Data Pendaftaran</h3>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">NISN</dt>
                                <dd className="mt-1 text-sm text-gray-900">{student.nisn || '-'}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">NIK</dt>
                                <dd className="mt-1 text-sm text-gray-900">{student.nik || '-'}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Asal Sekolah</dt>
                                <dd className="mt-1 text-sm text-gray-900">{student.school_origin || '-'}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">No. Telepon</dt>
                                <dd className="mt-1 text-sm text-gray-900">{student.phone_number || '-'}</dd>
                            </div>
                            <div className="sm:col-span-2">
                                <dt className="text-sm font-medium text-gray-500 mb-2">Dokumen Pendukung</dt>
                                <dd className="mt-1 text-sm text-gray-900 flex gap-4">
                                    {student.documents?.ijazah && (
                                        <a href={student.documents.ijazah} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg> Ijazah
                                        </a>
                                    )}
                                    {student.documents?.kk && (
                                        <a href={student.documents.kk} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-2 rounded-lg border border-blue-100">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg> KK
                                        </a>
                                    )}
                                    {student.documents?.akta && (
                                        <a href={student.documents.akta} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-purple-600 hover:text-purple-700 bg-purple-50 px-3 py-2 rounded-lg border border-purple-100">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg> Akta
                                        </a>
                                    )}
                                    {student.documents?.bukti_pembayaran && (
                                        <a href={student.documents.bukti_pembayaran} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-yellow-700 hover:text-yellow-800 bg-yellow-50 px-3 py-2 rounded-lg border border-yellow-100">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg> Bukti Bayar
                                        </a>
                                    )}
                                    {!student.documents && <span className="text-gray-400 italic">Belum ada dokumen diupload</span>}
                                </dd>
                            </div>
                        </dl>
                    </div>
                )}
            </div>
        </div>
    );
}
