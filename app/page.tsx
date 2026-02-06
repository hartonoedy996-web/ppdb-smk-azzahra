import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 overflow-hidden">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
            <span className="text-xl font-bold text-gray-800">SMK Azzahra</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-gray-600 hover:text-emerald-600 transition">About</Link>
            <Link href="#program" className="text-gray-600 hover:text-emerald-600 transition">Programs</Link>
            <Link href="#contact" className="text-gray-600 hover:text-emerald-600 transition">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-gray-600 hover:text-emerald-600 font-medium transition">Login</Link>
            <Link href="/register" className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-emerald-600/20">
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-50/50 -z-10 clip-path-slant"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-12 text-center">
          <div className="max-w-3xl space-y-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Pendaftaran Tahun Ajaran 2026/2027 Dibuka
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Wujudkan Masa Depan <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Gemilang</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg mx-auto">
              Bergabunglah dengan SMK Azzahra Sepatan. Sekolah berbasis teknologi dan karakter religius untuk mencetak generasi unggul siap kerja.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <Link href="/register" className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg transition shadow-xl shadow-emerald-500/30">
                Daftar Online <ArrowRight size={20} />
              </Link>
              <Link href="#program" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg transition shadow-sm">
                Lihat Jurusan
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-6 justify-center">
              <div>
                <p className="text-3xl font-bold text-gray-900">100+</p>
                <p className="text-sm text-gray-500">Mitra Industri</p>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <p className="text-3xl font-bold text-gray-900">98%</p>
                <p className="text-sm text-gray-500">Lulusan Bekerja</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Program Section */}
      <section id="program" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Program Keahlian Unggulan</h2>
            <p className="text-gray-600">Pilih jurusan yang sesuai dengan minat dan bakatmu. Kami menyediakan fasilitas modern untuk mendukung pembelajaran praktik.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-gray-100 hover:border-emerald-100 shadow-sm hover:shadow-xl hover:shadow-emerald-100/50 transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Teknik Komputer & Jaringan</h3>
              <p className="text-gray-600 mb-6">Pelajari infrastruktur jaringan, hardware, dan keamanan siber dengan standar industri terkini.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={16} className="text-emerald-500" /> Mikrotik Certified</li>
                <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={16} className="text-emerald-500" /> Fiber Optic</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-gray-100 hover:border-emerald-100 shadow-sm hover:shadow-xl hover:shadow-emerald-100/50 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Favorit</div>
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600 group-hover:scale-110 transition">
                <BookOpen size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Akuntansi Keuangan</h3>
              <p className="text-gray-600 mb-6">Kuasai pengelolaan keuangan, perpajakan, dan aplikasi komputer akuntansi untuk dunia bisnis.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={16} className="text-emerald-500" /> MYOB & Accurate</li>
                <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={16} className="text-emerald-500" /> Brevet Pajak</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-gray-100 hover:border-emerald-100 shadow-sm hover:shadow-xl hover:shadow-emerald-100/50 transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-purple-600 group-hover:scale-110 transition">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Otomatisasi Perkantoran</h3>
              <p className="text-gray-600 mb-6">Menjadi profesional administrasi dengan kemampuan manajemen perkantoran modern dan digital.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={16} className="text-emerald-500" /> Arsip Digital</li>
                <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle size={16} className="text-emerald-500" /> Public Speaking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-2xl font-bold text-white">SMK Azzahra</span>
              <p className="text-gray-400 mt-2">Membentuk Generasi Berakhlak & Kompeten</p>
            </div>
            <div className="flex gap-8">
              <Link href="#" className="text-gray-400 hover:text-white transition">Instagram</Link>
              <Link href="#" className="text-gray-400 hover:text-white transition">Facebook</Link>
              <Link href="#" className="text-gray-400 hover:text-white transition">Youtube</Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} SMK Azzahra Sepatan. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
