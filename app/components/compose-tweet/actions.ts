"use server"
import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export default async function CreateTweet(data: FormData): Promise<{ error?: string }> {

    const tweet = data.get("tweet")
    if (typeof tweet !== "string" || tweet.length === 0 || !tweet) {
        return { error: "Tweet cannot be empty" }
    }
    const supabase = await createClient()
    const session = await supabase.auth.getClaims()
    if (!session.data) {
        return { error: "User not authenticated" }
    }
    const userId = session.data.claims.sub
    if (!userId) {
        return { error: "Invalid user session. Please log in again." }
    }
    const { data: insertData, error } = await supabase.from("tweets").insert({
        profile_id: userId,
        text: tweet,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    })
    if (!error) {
        revalidatePath("/")
        return {}

    }
    return { error: "Failed to create tweet" }
}