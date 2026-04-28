import { BsSearch } from "react-icons/bs"

export const RightSidebar = () => {
    return (
        <section className="w-[30%] sticky top-2 items-stretch lg:flex flex-col h-screen px-6 mt-2 hidden ">
            <div >
                <div className="relative w-full h-full">
                    <input id="searchBox" type="text" placeholder="Search Twitter"
                        className="focus:border-blue peer outline-none focus:border w-full h-full rounded-xl py-4 pl-12  bg-neutral-900/90"
                    />
                    <label htmlFor="searchBox" className="peer-focus:text-blue absolute top-0 left-0 p-4 h-full flex items-center justify-center">
                        <BsSearch className="w-5 h-5" />
                    </label>
                </div>
            </div>
            <div className="flex flex-col rounded-xl bg-neutral-900 my-4">
                <h3 className="font-bold text-xl my-4 px-4">What's happening</h3>
                <div>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="px-4 py-2 hover:bg-white/10 transition duration-200 cursor-pointer">
                            <div className="text-sm text-gray-500">Trending in Germany</div>
                            <div className="font-bold">#reactjs</div>
                            <div className="text-sm text-gray-500">50.4K Tweets</div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col rounded-xl bg-neutral-900 my-4">
                <h3 className="font-bold text-xl my-4 px-4">Who to follow</h3>
                <div>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4 hover:bg-white/10 space-x-3 transition duration-200 last:rounded-b-xl">
                            <div className="flex items-center space-x-2">
                                <div className="w-10 h-10 bg-neutral-600 rounded-full"></div>
                                <div className="flex flex-col">
                                    <div className="font-bold text-white">Other User</div>
                                    <div className="text-gray-500 text-xs">@otheruser</div>
                                </div>
                            </div>
                            <button className="rounded-full px-6 py-2 bg-white text-neutral-950">
                                Follow
                            </button>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    )
}
