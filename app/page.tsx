import LeftSidebar from "@/components/LeftSidebar"
import { MainTimeline } from "./components/MainTimeline"
import ProtectedLayout from "./components/ProtectedLayout"
import { RightSidebar } from "./components/RightSidebar"

const Home = () => {
  return (
    <ProtectedLayout>

      <div className="w-full h-full flex items-center justify-center relative bg-black">
        <div className="max-w-6xl  w-full h-full flex relative">
          <LeftSidebar />
          <MainTimeline />
          <RightSidebar />
        </div>
      </div>
    </ProtectedLayout>
  )
}
export default Home
