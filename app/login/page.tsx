'use client';

import { Button } from '@/components/ui/button';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { toast, Toaster } from 'sonner';
import { login, signup } from './actions';

export default function LoginPage() {
    const supabase = createClient()
    const [isSignup, setIsSignup] = useState(false);
    const [loading, setLoading] = useState(false);
    const HandleSignup = async (data: FormData) => {
        setLoading(true);
        const result = await signup(data);
        setLoading(false);
        if (result.error) {
            toast.error(result.error);
        } else {
            toast("Please check your email to confirm your signup.");
        }
    }
    const HandleLogin = async (data: FormData) => {
        setLoading(true);
        const result = await login(data);
        setLoading(false);
        if (result.error) {
            toast.error(result.error);
        } else {
            toast("Logged in successfully.");
            setTimeout(() => {
                window.location.href = '/'
            }, 750);
        }

    }
    useEffect(() => {
        async function checkSession() {
            const { data } = await supabase.auth.getSession()
            if (data?.session) {
                window.location.href = '/'
            }
        }
        checkSession()
    }, [])

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border border-white  p-6 shadow-sm">
                <form className="space-y-6">
                    <FieldSet>
                        <FieldLegend>{isSignup ? 'Create account' : 'Log in'}</FieldLegend>
                        <FieldDescription className="text-white/60">
                            {isSignup
                                ? 'Use email, full name, and username to create your account.'
                                : 'Welcome back. Enter your email and password.'}
                        </FieldDescription>

                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                                    required
                                />
                            </Field>

                            <div
                                className={[
                                    'grid transition-all duration-300 ease-out',
                                    isSignup ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                                ].join(' ')}
                                aria-hidden={!isSignup}
                            >
                                <div className="overflow-hidden space-y-4">
                                    <Field>
                                        <FieldLabel htmlFor="full_name">Full name</FieldLabel>
                                        <Input
                                            id="full_name"
                                            name="full_name"
                                            type="text"
                                            autoComplete="name"
                                            required={isSignup}
                                            disabled={!isSignup}
                                        />
                                    </Field>

                                    <Field>
                                        <FieldLabel htmlFor="username">Username</FieldLabel>
                                        <Input
                                            id="username"
                                            name="username"
                                            type="text"
                                            autoComplete="username"
                                            required={isSignup}
                                            disabled={!isSignup}
                                        />
                                    </Field>
                                </div>
                            </div>



                            <div className="flex flex-col gap-2 pt-2">
                                <Button
                                    type="submit"
                                    formAction={isSignup ? HandleSignup : HandleLogin}
                                    className="w-full text-white "
                                >
                                    {isSignup ? 'Sign up' : 'Log in'}
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full border-white/20 text-white hover:bg-white/5"
                                    onClick={() => setIsSignup((prev) => !prev)}
                                >
                                    {isSignup ? 'Back to login' : 'Create account'}
                                </Button>
                            </div>
                        </FieldGroup>
                    </FieldSet>
                </form>
            </div>
            <Toaster />
        </div>
    );
}