import { createClient } from "@/lib/supabase/server"
import { AiOutlineHeart, AiOutlineRetweet } from "react-icons/ai"
import { BsChat, BsDot, BsThreeDots } from "react-icons/bs"
import { IoShareOutline, IoStatsChart } from "react-icons/io5"
import { ActionTweetIcon } from "./ActionTweetIcon"
import ComposeTweet from "./compose-tweet/ComposeTweet"
const ICONS = [
  <BsChat />,
  <AiOutlineRetweet />,
  <AiOutlineHeart />,
  <IoStatsChart />,
  <IoShareOutline />
]
const getTweets = async () => {
  const supabase = await createClient();
}
export const MainTimeline = () => {
  return (
    <main className="max-w-150 lg:w-[50%] w-full flex flex-col h-full min-h-screen border-l-[0.5px] border-r-[0.5px] border-gray-600">
      <h1 className="text-xl font-bold my-4 p-6 backdrop-blur bg-black/10 sticky top-0">Home</h1>
      <div className="border-b-[0.5px] px-4 border-t-[0.5px] flex items-stretch py-4 space-x-2 border-gray-600 relative">
        <div className="w-10 h-10 bg-slate-400 rounded-full flex-none"></div>
        {/* <CreateTweet /> */}
        <ComposeTweet />
      </div>
      <div className="flex flex-col">
        {
          Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="p-4 border-b-[0.5px] flex space-x-4 border-gray-600 "
            >
              <div>
                <div className="w-10 h-10 bg-slate-200 rounded-full" />
              </div>
              <div className="flex flex-col ">
                <div className="flex items-center w-full justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <div className="font-bold">Username</div>
                    <div className="text-gray-500">@username</div>
                    <div className="text-gray-500"><BsDot /></div>
                    <div className="text-gray-500">1 hour ago</div>
                  </div>
                  <div>
                    <BsThreeDots />
                  </div>
                </div>
                <div className="text-white text-base">
                  Do incididunt veniam ut non amet. Elit pariatur esse qui ut in cillum esse cupidatat sunt ut laboris officia dolore. Voluptate esse et mollit duis excepteur. Tempor magna veniam culpa ad nostrud aliqua occaecat aliquip adipisicing voluptate consectetur labore esse elit. Voluptate non nostrud ullamco aute. Lorem ullamco cupidatat non irure.
                  Dolore laborum nulla ipsum voluptate enim et sit. Voluptate ad enim aliqua labore ullamco consequat incididunt velit do. Duis sit veniam qui sit dolore cillum aliqua anim et tempor. Et nisi in commodo sit officia anim laborum commodo ex velit. Qui do labore minim voluptate commodo anim.
                </div>
                <div className="bg-slate-400 aspect-square w-full h-82 rounded-xl mt-2">

                </div>
                <div className="flex items-center justify-start space-x-10 mt-2 w-full">
                  {ICONS.map((icon, index) => (
                    <ActionTweetIcon icon={icon} key={index} />
                  ))}
                </div>
              </div>
            </div>
          ))}
      </div>

    </main>
  )
}
