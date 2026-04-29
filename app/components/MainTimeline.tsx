import { createClient } from "@/lib/supabase/server";
import { toast } from "sonner";
import ComposeTweet from "./compose-tweet/ComposeTweet";
import Tweet from "./Tweet";

const getTweets = async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("tweets").select(`
    *,
    profiles (
    full_name,
    username
    )
    `
  ).order("created_at", { ascending: false })
  console.log(data, error)
  if (error) {
    toast(error.toString())
    return []
  }

  return data
}
export const MainTimeline = async () => {
  console.log("test")

  const res = await getTweets()
  console.log(res)
  return (
    <main className="max-w-150 lg:w-[50%] w-full flex flex-col h-full min-h-screen border-l-[0.5px] border-r-[0.5px] border-gray-600">
      <h1 className="text-xl font-bold my-4 p-6 backdrop-blur bg-black/10 sticky top-0">Home</h1>
      <div className="border-b-[0.5px] px-4 border-t-[0.5px] flex items-stretch py-4 space-x-2 border-gray-600 relative">
        <div className="w-10 h-10 bg-slate-400 rounded-full flex-none"></div>
        {/* <CreateTweet /> */}
        <ComposeTweet />
      </div>
      <div className="flex flex-col">
        {res && res.map((tweet) => (
          <Tweet
            createdAt={tweet.created_at}
            fullName={tweet.profiles.full_name}
            username={tweet.profiles.username}
            text={tweet.text}
            key={tweet.id}
          />
        ))}
      </div>

    </main >
  )
}
