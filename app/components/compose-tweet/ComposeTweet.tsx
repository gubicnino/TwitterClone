"use client"

import { toast } from "sonner";
import CreateTweet from "./actions";


const ComposeTweet = () => {
    const HandleCreate = async (data: FormData) => {
        const result = await CreateTweet(data)

        if (result.error) {
            toast.error(result.error)
            return
        }
        toast("Tweet created")

    }
    return (
        <form action={HandleCreate} className="flex flex-col w-full h-full">
            <input type="text" name="tweet" id="tweet" placeholder="What's happening?" className="placeholder:text-2xl placeholder:text-gray-600 w-full h-full border-b-[0.5px] bg-transparent outline-none text-lg p-4 border-none" />
            <div className="w-full justify-between items-center flex">
                <div></div>
                <div className="w-full max-w-24">
                    <button type="submit" className="rounded-full bg-blue px-4 py-2 w-full text-lg text-center hover:opacity-80 hover:cursor-pointer transition duration-200">
                        Post
                    </button>
                </div>
            </div>
        </form>
    )
}

export default ComposeTweet