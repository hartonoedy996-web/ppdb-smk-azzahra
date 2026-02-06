import { signout } from "@/app/auth/actions";
import { LogOut, User } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Top Navbar */}
            <nav className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                    <span className="font-bold text-gray-800 hidden sm:block">PPDB Student Portal</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <User size={16} />
                        </div>
                        <span className="hidden sm:block">Student Account</span>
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
        </div>
    );
}
