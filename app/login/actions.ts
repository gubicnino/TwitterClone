'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email');
    const password = formData.get('password');

    // Validate that they exist and are strings
    if (!email || typeof email !== 'string') {
        redirect('/error');
    }
    if (!password || typeof password !== 'string') {
        redirect('/error');
    }

    const data = {
        email: email,
        password: password,
    }

    const { error } = await supabase.auth.signInWithPassword(data)

    if (error) {
        redirect('/error')
    }

    revalidatePath('/', 'layout')
    redirect('/')
}

export async function signup(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email');
    const password = formData.get('password');
    const username = formData.get('username');
    const fullName = formData.get('full_name');

    if (!fullName || typeof fullName !== 'string') {
        redirect('/error');
    }


    if (!email || typeof email !== 'string') {
        console.error('Email validation failed:', email);
        redirect('/error');
    }
    if (!password || typeof password !== 'string') {
        console.error('Password validation failed:', password);
        redirect('/error');
    }
    if (!username || typeof username !== 'string') {
        console.error('Username validation failed:', username);
        redirect('/error');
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
        console.error('Auth signup error:', authError);
        redirect('/error')
    }

    if (!authData.user) {
        console.error('No user returned from signup');
        redirect('/error')
    }

    console.log('Auth signup success, user ID:', authData.user.id);

    // Trigger automatically creates profile, no need to insert manually
    revalidatePath('/', 'layout')
    redirect('/')
}