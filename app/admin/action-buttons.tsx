'use client'

import { CheckCircle, XCircle } from "lucide-react";
import { updateStudentStatus } from "./actions";

export default function ActionButtons({ studentId }: { studentId: string }) {
    return (
        <div className="flex justify-end gap-2">
            <button
                onClick={() => updateStudentStatus(studentId, 'verified')}
                className="text-emerald-600 hover:text-emerald-900 transition-colors"
                title="Verify"
            >
                <CheckCircle size={20} />
            </button>
            <button
                onClick={() => updateStudentStatus(studentId, 'rejected')}
                className="text-red-600 hover:text-red-900 transition-colors"
                title="Reject"
            >
                <XCircle size={20} />
            </button>
        </div>
    );
}
