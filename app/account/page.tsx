import ProtectedLayout from '@/components/ProtectedLayout'
import { createClient } from '@/lib/supabase/server'
import AccountForm from './AccountForm'

export default async function Account() {
    const supabase = await createClient()

    const { data: claimsData } = await supabase.auth.getClaims()

    return (
        <ProtectedLayout>
            <AccountForm claims={claimsData?.claims ?? null} />
        </ProtectedLayout>
    )
}