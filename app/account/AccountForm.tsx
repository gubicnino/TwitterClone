'use client'

import { Button } from '@/components/ui/button'
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { createClient } from '@/lib/supabase/client'
import { JwtPayload } from '@supabase/supabase-js'
import { useCallback, useEffect, useMemo, useState } from 'react'

type Claims = JwtPayload

export default function AccountForm({ claims }: { claims: Claims | null }) {
    const supabase = useMemo(() => createClient(), [])
    const [loading, setLoading] = useState(true)
    const [fullName, setFullName] = useState<string | null>(null)
    const [username, setUsername] = useState<string | null>(null)

    const getProfile = useCallback(async () => {
        try {
            if (!claims?.sub) {
                setLoading(false)
                return
            }

            setLoading(true)

            const { data, error, status } = await supabase
                .from('profiles')
                .select('full_name, username')
                .eq('id', claims.sub)
                .single()

            if (error && status !== 406) throw error

            if (data) {
                setFullName(data.full_name)
                setUsername(data.username)
            }
        } catch {
        } finally {
            setLoading(false)
        }
    }, [claims, supabase])

    useEffect(() => {
        getProfile()
    }, [getProfile])

    async function updateProfile({
        fullName,
        username,
    }: {
        fullName: string | null
        username: string | null
    }) {
        try {
            if (!claims?.sub) {
                alert('You must be logged in to update your profile')
                return
            }

            setLoading(true)

            const { error } = await supabase.from('profiles').upsert({
                id: claims.sub,
                full_name: fullName,
                username,
                updated_at: new Date().toISOString(),
            })

            if (error) throw error
            alert('Profile updated')
        } catch {
            alert('Error updating profile')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center h-screen w-screen">
            <div className="w-full max-w-xl rounded-xl border p-6 shadow-sm">
                <FieldSet>
                    <FieldLegend>Profile</FieldLegend>
                    <FieldDescription className="">
                        Manage your public profile details.
                    </FieldDescription>
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                                id="email"
                                type="email"
                                value={claims?.email ?? ''}
                                disabled
                            />
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                            <Input
                                id="fullName"
                                type="text"
                                value={fullName ?? ''}
                                onChange={(e) => setFullName(e.target.value)}
                                autoComplete="name"
                            />
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="username">Username</FieldLabel>
                            <Input
                                id="username"
                                type="text"
                                value={username ?? ''}
                                onChange={(e) => setUsername(e.target.value)}
                                autoComplete="username"
                            />
                        </Field>
                        <div className="flex flex-col gap-2 pt-2">
                            <Button
                                type="button"
                                onClick={() =>
                                    void updateProfile({
                                        fullName,
                                        username
                                    })
                                }
                                disabled={loading || !claims?.sub}
                                className="w-full"
                            >
                                {loading ? 'Saving...' : 'Update profile'}
                            </Button>
                            <form action="/auth/signout" method="post" className="w-full">
                                <Button
                                    type="submit"
                                    variant="outline"
                                    className="w-full border-black/ hover:bg-black/5"
                                >
                                    Sign out
                                </Button>
                            </form>
                        </div>
                    </FieldGroup>
                </FieldSet>
            </div>
        </div>
    )
}