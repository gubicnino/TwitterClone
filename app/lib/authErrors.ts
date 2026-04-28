import { AuthError } from "@supabase/supabase-js";

export function getErrorMessage(error: AuthError): string {
    const message = error.message.toLowerCase();
    if (message.includes("invalid login credentials") || message.includes("invalid")) {
        return "Invalid email or password";
    }

    if (message.includes("already registered")) {
        return "Email already registered. Try logging in.";
    }

    if (message.includes("email not confirmed")) {
        return "Please confirm your email before logging in.";
    }

    if (error.status === 422) {
        return "Password does not meet requirements.";
    }

    if (error.status && error.status >= 500) {
        return "Server error. Please try again later.";
    }

    return "Something went wrong. Please try again.";
}