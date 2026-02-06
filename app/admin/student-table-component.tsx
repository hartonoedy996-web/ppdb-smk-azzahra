import ActionButtons from "./action-buttons";
import { BookOpen, Users, Award, CheckCircle, XCircle, Clock } from "lucide-react";

export function StudentTable({ students, title, showActions = true }: { students: any[], title: string, showActions?: boolean }) {
    if (!students || students.length === 0) return null;

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">{title} ({students.length})</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NISN / Origin</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Documents</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                            {showActions && <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {students.map((student: any) => (
                            <tr key={student.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{student.profiles?.full_name}</div>
                                    <div className="text-sm text-gray-500">{student.phone_number}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">{student.nisn}</div>
                                    <div className="text-sm text-gray-500">{student.school_origin}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                    ${student.registration_status === 'verified' ? 'bg-green-100 text-green-800' :
                                            student.registration_status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'}`}>
                                        {student.registration_status === 'verified' && <CheckCircle size={12} className="mr-1 self-center" />}
                                        {student.registration_status === 'rejected' && <XCircle size={12} className="mr-1 self-center" />}
                                        {student.registration_status === 'pending' && <Clock size={12} className="mr-1 self-center" />}
                                        {student.registration_status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2">
                                        {student.documents?.ijazah && (
                                            <a href={student.documents.ijazah} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100" title="Ijazah">
                                                <BookOpen size={16} />
                                            </a>
                                        )}
                                        {student.documents?.kk && (
                                            <a href={student.documents.kk} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100" title="Kartu Keluarga">
                                                <Users size={16} />
                                            </a>
                                        )}
                                        {student.documents?.akta && (
                                            <a href={student.documents.akta} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-orange-50 text-orange-600 rounded hover:bg-orange-100" title="Akta Kelahiran">
                                                <Award size={16} />
                                            </a>
                                        )}
                                        {student.documents?.bukti_pembayaran && (
                                            <a href={student.documents.bukti_pembayaran} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100" title="Bukti Pembayaran">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
                                            </a>
                                        )}
                                        {!student.documents && <span className="text-xs text-gray-400">No docs</span>}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(student.created_at).toLocaleDateString()}
                                </td>
                                {showActions && (
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <ActionButtons studentId={student.id} />
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
