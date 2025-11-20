import { PhoneOutlined, WalletOutlined, UserOutlined, MoneyCollectOutlined, CreditCardOutlined, CheckCircleOutlined, ClockCircleOutlined, EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { useAuth } from "../../hooks/auth";
import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { showErrorToast } from "../../utility/toastHelper";

export interface PhoneTypes{
    id: string
    label: string
    number: string
    provider: string
    internetLabel: string | null
    expDate: string | null
}

export default function WalletBar(){
    const {user, phone, setPhone} = useAuth()
    const [showBalance, setShowBalance] = useState(false)

    useEffect(()=>{
        const fetchData = async ()=>{
            try {
                const res = await api.get(`/phoneNumber?userId=${user?.id}`)
                console.log("phone number", res.data[0])
                setPhone(res.data)
            } catch (error) {
                console.error("Error fetching phone numbers:", error);
                showErrorToast("Gagal memuat nomor telepon");
            }
        }
        fetchData()
    },[])

    return(
        <div className="w-full flex flex-col lg:flex-row justify-center items-center h-auto lg:h-82 rounded-xl p-2 mb-6 lg:mb-10 gap-4 lg:gap-0">
            <div className="w-full lg:w-1/2 h-full flex justify-center lg:border-r-2 lg:border-gray-400 p-5">
                <div className="w-full h-auto lg:h-75 bg-linear-to-br from-red-600 via-orange-600 to-red-400 backdrop-blur-xl rounded-xl p-4 flex flex-col justify-between shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                    <div className="flex justify-start items-center gap-4 mb-2">
                        <div className="p-2 bg-white/20 rounded-full">
                            <WalletOutlined className="text-2xl lg:text-3xl text-white"/>
                        </div>
                        <h1 className="text-white text-lg lg:text-xl font-bold">Go Wallets</h1>
                    </div>
                    <div className="text-white space-y-2 flex-1">
                        <div className="flex items-center gap-3 bg-white/10 p-2 rounded-lg">
                            <UserOutlined className="text-base lg:text-lg"/>
                            <span className="text-sm font-medium">{user?.name}</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/10 p-2 rounded-lg">
                            <MoneyCollectOutlined className="text-base lg:text-lg"/>
                            <span className="text-sm font-bold">
                                {showBalance ? `Rp ${user?.balance}` : '••••••••'}
                            </span>
                            <span
                                onClick={() => setShowBalance(!showBalance)}
                                className="ml-auto cursor-pointer text-white hover:text-gray-200 transition-colors"
                            >
                                {showBalance ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/10 p-2 rounded-lg">
                            <CreditCardOutlined className="text-base lg:text-lg"/>
                            <span className="text-sm">{user?.id}</span>
                        </div>
                        <div className="flex items-center gap-3 bg-green-500/20 p-2 rounded-lg">
                            <CheckCircleOutlined className="text-base lg:text-lg text-green-300"/>
                            <span className="text-sm font-medium">Active</span>
                        </div>
                    </div>
                </div>

            </div>
            <div className="w-full lg:w-1/2 h-full p-5 flex justify-center">
                <div className="w-full h-auto lg:h-75 bg-linear-to-br from-red-600 via-orange-600 to-red-400 backdrop-blur-xl rounded-xl p-4 flex flex-col justify-between shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                    <div className="flex justify-start items-center gap-4 mb-2">
                        <div className="p-2 bg-white/20 rounded-full">
                            <PhoneOutlined className="text-2xl lg:text-3xl text-white"/>
                        </div>
                        <h1 className="text-white text-lg lg:text-xl font-bold">Phone Numbers</h1>
                    </div>
                    <div className="flex-1 space-y-2 px-6">
                        {phone.length > 0 ? phone.map((p)=>(
                            <div key={p.id} className="bg-white/10 py-3 px-6 rounded-lg hover:bg-white/20 transition-colors">
                                <div className="text-white space-y-1">
                                    <div className="flex items-center gap-2">
                                        <PhoneOutlined className="text-sm"/>
                                        <span className="text-sm">{p.number} - {p.label}</span>
                                    </div>
                                    {p.internetLabel && p.expDate &&
                                        <div className="flex items-center gap-2">
                                            <ClockCircleOutlined className="text-sm"/>
                                            <span className="text-xs">{p.internetLabel} - Aktif Sampai Dengan: {p.expDate}</span>
                                        </div>
                                    }
                                </div>
                            </div>
                        )) : (
                            <div className="text-white text-center py-4">
                                <PhoneOutlined className="text-3xl lg:text-4xl mb-2 opacity-50" />
                                <p className="text-sm">No phone numbers added</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>

        </div>
    )
}
