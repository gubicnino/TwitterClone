"use client"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"
import { AiOutlineHeart, AiOutlineRetweet } from 'react-icons/ai'
import { BsChat, BsDot, BsThreeDots } from 'react-icons/bs'
import { IoShareOutline, IoStatsChart } from 'react-icons/io5'
import { ActionTweetIcon } from './ActionTweetIcon'
dayjs.extend(relativeTime);

const ICONS = [
    <BsChat />,
    <AiOutlineRetweet />,
    <AiOutlineHeart />,
    <IoStatsChart />,
    <IoShareOutline />
]
interface TweetProps {
    text: string;
    username: string;
    fullName: string | null;
    createdAt: string;
}


const Tweet = (props: TweetProps) => {
    return (
        <div className="p-4 border-b-[0.5px] flex space-x-4 border-gray-600">
            <div>
                <div className="w-10 h-10 bg-slate-200 rounded-full" />
            </div>
            <div className="flex flex-col w-full">
                <div className="flex items-center w-full justify-between mb-2">
                    <div className="flex items-center space-x-1">
                        <div className="font-bold">{props.fullName ?? ""}</div>
                        <div className="text-gray-500">@{props.username}</div>
                        <div className="text-gray-500"><BsDot /></div>
                        <div className="text-gray-500">{dayjs(props.createdAt).fromNow()}</div>
                    </div>
                    <div>
                        <BsThreeDots />
                    </div>
                </div>
                <div className="text-white text-base">
                    {props.text}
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
    )
}

export default Tweet