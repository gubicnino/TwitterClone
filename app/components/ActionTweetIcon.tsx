
import type { ReactNode } from "react"

type ActionTweetIconProps = {
  icon: ReactNode
}

export const ActionTweetIcon = ({ icon }: ActionTweetIconProps) => {
  return (
    <div className="rounded-full hover:bg-white/10 p-3 cursor-pointer transition duration-300">
        {icon}
    </div>
  )
}
