
import Link from "next/link"
import { BiBookmark, BiHomeCircle, BiUser } from "react-icons/bi"
import { BsBell, BsEnvelope, BsThreeDots, BsTwitter } from "react-icons/bs"
import { HiOutlineHashtag } from "react-icons/hi"

const NAVIGATION_ITEMS =  [
  {
    title:'Twitter',
    icon: BsTwitter
  },
  {
    title:'Home',
    icon: BiHomeCircle
  },
  
  {
    title:'Explore',
    icon: HiOutlineHashtag
  },
  {
    title:'Notifications',
    icon: BsBell
  },
  {
    title:'Messages',
    icon: BsEnvelope
  },
  {
    title:'Bookmarks',
    icon: BiBookmark
  },
  {
    title:'Profile',
    icon: BiUser
  }
]
const LeftSidebar = () => {
  return (
    <section className="w-[25%] sticky top-0  items-stretch flex flex-col h-screen px-4">
          <div className="flex flex-col items-stretch h-full space-y-4 mt-4">
            {
              NAVIGATION_ITEMS.map((item)=> (
                <Link
                  className="hover:bg-white/10 rounded-3xl py-2 px-6 flex items-center justify-start space-x-4 w-fit text-2xl transition duration-200"
                  href={`/${item.title.toLowerCase()}`}
                  key={item.title}
                >
                  <div>
                    <item.icon />
                  </div>
                  {item.title !== "Twitter" && <div>{item.title}</div>}
                </Link>
              ))
            }
            <button className="rounded-3xl m-4 bg-blue px-6 py-4 text-2xl text-center hover:opacity-80 hover:cursor-pointer transition duration-200">
              Post
            </button>
          </div>
          <button className="flex items-center rounded-full px-6 py-4 bg-transparent text-center hover:bg-white/10
           hover:cursor-pointer transition duration-200 w-full justify-between">
              <div className="flex items-center space-x-2">
                <div className="rounded-full bg-slate-400 w-10 h-10"></div>
                <div className="text-left text-sm">
                  <div className="font-semibold">Username</div>
                  <div className="text-muted">@username</div>
                </div>
              </div>
              <div> <BsThreeDots /> </div>
          </button>
        </section>
  )
}

export default LeftSidebar