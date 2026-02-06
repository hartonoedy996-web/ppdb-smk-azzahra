import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CheckCircle, XCircle, BookOpen, Users, Award } from "lucide-react";
import { signout } from "@/app/auth/actions";
import ActionButtons from "./action-buttons";
import { StudentTable } from "./student-table-component";
import ExportButton from "./export-button";

export default async function AdminDashboard() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Verify Admin Role
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
    if (profile?.role !== 'admin') {
        redirect('/dashboard');
    }

    // Fetch all students
    const { data: students } = await supabase
        .from("students")
        .select("*, profiles(full_name)")
        .order('created_at', { ascending: false });

    const pendingStudents = students?.filter((s: any) => s.registration_status === 'pending') || [];
    const verifiedStudents = students?.filter((s: any) => s.registration_status === 'verified') || [];
    const rejectedStudents = students?.filter((s: any) => s.registration_status === 'rejected') || [];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Application Overview</h1>
                    <p className="text-gray-500">Manage incoming student applications</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-sm text-gray-500 bg-white px-3 py-2 rounded-lg border border-gray-200 shadow-sm">
                        Total: <b>{students?.length || 0}</b> Siswa
                    </div>
                    <ExportButton students={students || []} />
                </div>
            </div>

            <div className="space-y-8">
                <StudentTable students={pendingStudents} title="Permohonan Masuk (Perlu Verifikasi)" />

                {verifiedStudents.length > 0 && (
                    <StudentTable students={verifiedStudents} title="Siswa Diterima" showActions={true} />
                )}

                {rejectedStudents.length > 0 && (
                    <StudentTable students={rejectedStudents} title="Siswa Ditolak" showActions={true} />
                )}

                {students?.length === 0 && (
                    <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
                        No student applications found.
                    </div>
                )}
            </div>
        </div>
    );
}
