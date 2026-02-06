'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export async function submitApplication(formData: FormData) {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        redirect('/login')
    }

    const nisn = formData.get('nisn') as string
    const nik = formData.get('nik') as string
    const school_origin = formData.get('school_origin') as string
    const phone_number = formData.get('phone_number') as string

    // Handle File Uploads
    const documents: Record<string, string> = {}

    const uploadFile = async (file: File | null, type: string) => {
        if (!file || file.size === 0) return null

        const fileExt = file.name.split('.').pop()
        const fileName = `${user.id}/${type}_${Date.now()}.${fileExt}`

        const { data, error } = await supabase.storage
            .from('documents')
            .upload(fileName, file, {
                upsert: true
            })

        if (error) {
            console.error(`Error uploading ${type}:`, error)
            return null
        }

        // Get Public URL
        const { data: { publicUrl } } = supabase.storage.from('documents').getPublicUrl(fileName)
        return publicUrl
    }

    const ijazahUrl = await uploadFile(formData.get('ijazah') as File, 'ijazah')
    if (ijazahUrl) documents.ijazah = ijazahUrl

    const kkUrl = await uploadFile(formData.get('kk') as File, 'kk')
    if (kkUrl) documents.kk = kkUrl

    const aktaUrl = await uploadFile(formData.get('akta') as File, 'akta')
    if (aktaUrl) documents.akta = aktaUrl

    const buktiPembayaranUrl = await uploadFile(formData.get('bukti_pembayaran') as File, 'bukti_pembayaran')
    if (buktiPembayaranUrl) documents.bukti_pembayaran = buktiPembayaranUrl

    // Upsert Data
    const { error } = await supabase
        .from('students')
        .upsert({
            id: user.id,
            nisn,
            nik,
            school_origin,
            phone_number,
            registration_status: 'pending',
            documents: documents // Save the documents JSON
        })

    if (error) {
        console.error(error)
        // handling error (redirect back with error?)
        return
    }

    revalidatePath('/dashboard')
    redirect('/dashboard')
}
