import { useLocation, useNavigate } from 'react-router-dom';

export default function SideBar() {
    const navigate = useNavigate()
    const { pathname } = useLocation();
    
    return (
        <div className="w-64 h-screen bg-white/60 text-white p-4 fixed left-0 top-25">
            <ul className="space-y-2">
                <li>
                    <div
                        onClick={() => navigate("/history")}
                        className={`w-full text-left p-2 rounded hover:bg-gray-700 hover:cursor-pointer ${pathname === "/history" && "bg-red-400"}`}
                    >
                        History
                    </div>
                </li>
                <li>
                    <div
                        onClick={() => navigate("/setting")}
                        className={`w-full text-left p-2 rounded hover:bg-gray-700 hover:cursor-pointer ${pathname === "/setting" && "bg-red-400"}`}
                    >
                        Setting
                    </div>
                </li>
            </ul>
        </div>
    );
}
