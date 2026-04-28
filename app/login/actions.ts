'use server'


import { getErrorMessage } from '@/lib/authErrors';
import { createClient } from '@/lib/supabase/server';

export async function login(formData: FormData): Promise<{ error?: string }> {
    const supabase = await createClient()
    const email = formData.get('email')
    const password = formData.get('password')

    // Validate inputs
    if (!email || typeof email !== 'string') {
        return { error: 'Email is required' }
    }
    if (!password || typeof password !== 'string') {
        return { error: 'Password is required' }
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    // Return specific error messages
    if (error) {
        return { error: getErrorMessage(error) }
    }
    return {}
}

export async function signup(formData: FormData): Promise<{ error?: string }> {
    const supabase = await createClient()

    const email = formData.get('email');
    const password = formData.get('password');
    const username = formData.get('username');
    const fullName = formData.get('full_name');

    if (!fullName || typeof fullName !== 'string') {
        return { error: 'Full name is required' }
    }


    if (!email || typeof email !== 'string') {
        console.error('Email validation failed:', email);
        return { error: 'Email is required' };
    }
    if (!password || typeof password !== 'string') {
        console.error('Password validation failed:', password);
        return { error: 'Password is required' };
    }
    if (!username || typeof username !== 'string') {
        console.error('Username validation failed:', username);
        return { error: 'Username is required' };
    }

    // Sign up user with auth (pass username as metadata for trigger)
    const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                username: username,
                full_name: fullName,
            }
        }
    })

    if (authError) {
        return { error: getErrorMessage(authError) };
    }
    return {};
    // Trigger automatically creates profile, no need to insert manually
}