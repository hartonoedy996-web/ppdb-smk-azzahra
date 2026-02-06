import { signout } from "@/app/auth/actions";
import { LogOut, ShieldCheck } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Top Navbar */}
            <nav className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                    <span className="font-bold text-gray-800 hidden sm:block">PPDB Admin Portal</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                        <ShieldCheck size={16} className="text-indigo-600" />
                        <span className="hidden sm:block font-medium">Administrator</span>
                    </div>
                    <form action={signout}>
                        <button className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition text-sm font-medium">
                            <LogOut size={16} />
                            Logout
                        </button>
                    </form>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} SMK Azzahra Sepatan. Admin Dashboard.
                    </div>
                    <div className="text-xs text-gray-400">
                        System Version 1.0.0
                    </div>
                </div>
            </footer>
        </div>
    );
}
