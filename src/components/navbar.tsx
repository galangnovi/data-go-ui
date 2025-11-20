import { SettingsIcon } from "lucide-react"
import { useAuth } from "../hooks/auth"
import BackgroundLetterAvatars from "./ui/avatar"
import { useLocation, useNavigate } from "react-router-dom"

export default function Navbar(){
    const {logout, user}= useAuth()
    const navigate = useNavigate()
    const { pathname } = useLocation();
    return(
        <div className="fixed h-20 lg:h-25 flex justify-between top-0 right-0 left-0 backdrop-blur-lg items-center bg-white/50 px-4 lg:px-25 z-10">
            <div className="flex justify-start items-end">
                <img src="/Logo.png" alt="" className="h-10 lg:h-15 w-10 lg:w-15" />
                <span className="text-red-600 text-3xl lg:text-5xl font-bold">ata Go</span>
            </div>
            <div className="flex items-center gap-2 lg:gap-4">
                <BackgroundLetterAvatars user={user?.name ?? "User"}/>
                {pathname.startsWith("/detail") &&
                <div className="bg-white/60 p-2 lg:p-3 rounded-xl hover:cursor-pointer" onClick={()=>navigate("/")}>
                    <span className="font-bold text-sm lg:text-base">Dashboard</span>
                </div>
            }
                {pathname === "/setting" || pathname === "/history" ?
                <div className="bg-white/60 p-2 lg:p-3 rounded-xl hover:cursor-pointer" onClick={()=>navigate("/")}>
                    <span className="font-bold text-sm lg:text-base">Dashboard</span>
                </div> :
                <div className="bg-white/30 p-2 rounded-xl hover:cursor-pointer" onClick={()=>navigate("/setting")}>
                    <SettingsIcon className="h-6 w-6 lg:h-8 lg:w-8"/>
                </div>
            }
                <button onClick={logout} className="bg-red-500! font-bold! text-sm lg:text-base px-3 lg:px-4 py-2">Logout</button>
            </div>

        </div>
    )
}