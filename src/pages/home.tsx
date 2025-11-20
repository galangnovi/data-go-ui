import { useEffect, useState } from "react"
import WalletBar from "../components/home/walletBar"
import { getProvider } from "../utility/getProfider"
import { api } from "../services/api"
import MediaCard from "../components/home/cardProvider"
import { useNavigate } from "react-router-dom"

interface SavedNumbers{
    id: number
    userId: number
    number: string
    provide: string
    label: string
}

export default function Home() {
    const [number, setNumber] = useState("")
    const [provider, setProvider] = useState("")
    const [savedNumbers, setSavedNumbers] = useState<SavedNumbers[]>([])
    const navigate = useNavigate()

    useEffect(()=>{
        const fetch = async () =>{
            const phone = await api.get("/phoneNumber")
            console.log(phone)
            setSavedNumbers(phone.data)
        }
        fetch()
    },[])

    useEffect(()=>{
        const data = getProvider(number)
        setProvider(data)
    },[number])

    const displayProvider = provider && provider !== "unknown" ? provider : "all"

    function handleClick(id:string){
    if (!provider || provider.length === 0) return;

    if (displayProvider === "all") {
        return
    } else {
        navigate(`/detail/${id}?phone=${number}`)
    }
    
}
    return (
        <div className="w-full p-4 lg:p-10">
            <div className="w-full bg-white/20 flex flex-col rounded-xl p-3 lg:p-5">
                <WalletBar/>
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                    <select
                    className="w-full lg:w-1/2 shadow-xl border! border-gray-500 rounded-xl bg-transparent outline-none p-3 lg:p-4 text-sm lg:text-base"
                    onChange={(e)=> setNumber(e.target.value)}
                    >
                    <option value="">Pilih No. Tersimpan</option>
                    <option value="">Isi Manual</option>
                    {savedNumbers.map(n => (
                        <option key={n.id} value={n.number}>
                        {n.label} - {n.number}
                        </option>
                    ))}
                    </select>

                <div className="w-full lg:w-1/2 h-16 lg:h-20 shadow-xl border-gray-500 bg-white/30 backdrop-blur-md border rounded-xl p-3 lg:p-4 flex items-center">
                    <input
                        type="text"
                        className="
                            w-full h-full
                            bg-transparent
                            outline-none
                            border-none
                            text-black
                            placeholder:text-gray-500
                            text-sm lg:text-base
                        "
                        value={number}
                        placeholder= "Isi Nomor Disini"
                        onChange={(e)=>setNumber(e.target.value)}
                    />
                    {provider === "telkomsel" && <img src="/provider/telkomsel-logo.png"className="h-8 lg:h-15"/>}
                    {provider === "indosat" && <img src="/provider/indosat-logo.png"className="h-8 lg:h-15"/>}
                    {provider === "smartfren" && <img src="/provider/smartfren-logo.png"className="h-8 lg:h-15"/>}
                    {provider === "axis" && <img src="/provider/axis-logo.png"className="h-8 lg:h-15"/>}
                    {provider === "tri" && <img src="/provider/tri-logo.svg"className="h-8 lg:h-15"/>}
                    {provider === "xl" && <img src="/provider/xl-logo.png"className="h-8 lg:h-15"/>}
                </div>

            </div>
            <MediaCard content={displayProvider} handleClick={handleClick}/>
            </div>

        </div>
    )
}