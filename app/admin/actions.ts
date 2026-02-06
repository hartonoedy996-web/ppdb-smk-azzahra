'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export async function updateStudentStatus(studentId: string, status: 'verified' | 'rejected') {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    // Verify Admin
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profile?.role !== 'admin') return

    await supabase
        .from('students')
        .update({ registration_status: status })
        .eq('id', studentId)

    revalidatePath('/admin')
}
