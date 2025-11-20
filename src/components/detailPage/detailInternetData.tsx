import { Button } from "@mui/material";
import type { InternetDataDetail } from "../../pages/detailPage";
import { CheckCircle2, Clock, Wifi, Package, List } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export interface DetailInternetDataProps{
    phone: string
    setPage:(value:number)=> void
    data:InternetDataDetail
}

export default function DetailInternetData({data, phone, setPage}:DetailInternetDataProps){
    console.log("data dummy", data.provider.provider)
    const navigate = useNavigate()
    const [isGuideOpen, setIsGuideOpen] = useState(false);

    const parseDetail = (detail: string) => {
    return detail
        .split(",")
        .map(item => {
        const [label, value] = item.split(":");
        return { label: label.trim(), value: value.trim() };
        });
    };

    function handleOnclick(){
        setPage(1);
        navigate("/");
    }

    const benefits = [
    "Unlimited Streaming (YouTube, Netflix, Disney+)",
    "Free Akses Social Media",
    "Gratis Telepon & SMS All Operator",
    "Priority Customer Service 24/7",
    "Auto-Renewal",
  ];

    return(
        <div className="pb-10">
            <div className={`${
                        data.provider.provider ==="telkomsel" ? "bg-linear-to-r from-orange-500 to-orange-700" :
                        data.provider.provider === "indosat" ? "bg-linear-to-r from-yellow-500 to-yellow-700" :
                        data.provider.provider === "axis" ? "bg-linear-to-r from-purple-500 to-purple-700" :
                        data.provider.provider === "tri" ? "bg-linear-to-r from-red-300 to-red-500" :
                        data.provider.provider === "xl" ? "bg-linear-to-r from-blue-500 to-blue-700" :
                        data.provider.provider ==="smartfren" ? "bg-linear-to-r from-orange-500 to-orange-700": ""} mt-7 relative px-40 rounded-xl p-10 shadow-2xl`}>
                <div className="flex items-start text-white justify-between mb-4">
                    <div className="">
                    <div className="bg-green-500 absolute left-6 top-6 w-25 text-white mb-2 rounded-full text-sm p-2 flex justify-center items-center shadow-lg">
                        <CheckCircle2 className="w-5 h-5 mr-1" />
                        <span>Active</span>
                    </div>
                    <h2 className="text-4xl font-bold mb-1 drop-shadow-lg">{data.label}</h2>
                    <p className="text-2xl opacity-90">Order #{phone}</p>
                    </div>
                    <div className="text-right">
                    <div className="text-4xl font-bold drop-shadow-lg">{data.discPrice}</div>
                    <div className="text-xl opacity-80">Masa Aktif {data.exp}</div>
                    </div>
                </div>
                <div className="flex justify-between text-white gap-4 mt-6">
                    <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                    <Wifi className="w-8 h-8" />
                    <div>
                        <div className="text-lg opacity-80">Kuota</div>
                        <div className="font-semibold text-xl">{data.quota}</div>
                    </div>
                    </div>
                    <div className="flex items-center text-white gap-3 bg-white/10 p-4 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                    <Clock className="w-8 h-8" />
                    <div>
                        <div className="text-lg opacity-80">Kecepatan</div>
                        <div className="font-semibold text-xl">100 Mbps</div>
                    </div>
                    </div>
                </div>
            </div>
            <div className="bg-white/80 w-full flex-col items-center mt-4 lg:mt-7 rounded-xl p-4 lg:p-6 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                <div className="flex items-center justify-center mb-4 lg:mb-6">
                    <img src={`/provider/${data.provider.provider==="telkomsel" ? "telkomsel-logo.png" :
                        data.provider.provider === "indosat" ? "indosat-logo.png" :
                        data.provider.provider === "axis" ? "axis-logo.png" :
                        data.provider.provider === "tri" ? "tri-logo.svg" :
                        data.provider.provider === "xl" ? "xl-logo.png" :
                        data.provider.provider ==="smartfren" ? "smartfren-logo.png": ""}`}
                        className='h-24 lg:h-35 mx-auto transform hover:scale-110 transition-transform duration-300'
                        alt=""/>
                </div>
                <div className="w-full flex flex-col lg:flex-row">
                    <div className="w-full lg:w-1/2 border-r-2 border-gray-300 flex justify-center items-center p-4 lg:p-6">
                        <div className="text-center">
                            <Package className="w-10 h-10 lg:w-12 lg:h-12 mx-auto mb-4 text-blue-500" />
                            <h1 className="font-bold text-2xl lg:text-3xl mb-2">{data.quota}</h1>
                            <h1 className="text-lg lg:text-xl font-semibold mb-2">{data.label}</h1>
                            <h2 className="text-sm lg:text-base text-gray-600">{data.content}</h2>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 px-4 lg:px-6">
                        <div className="border-b-2 flex flex-col items-start w-full border-gray-600 pb-4">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="font-bold text-xl lg:text-2xl">Rincian Paket :</span>
                            </div>
                            <div className="flex justify-between w-full mb-3 mt-3 text-lg lg:text-xl">
                                <span className='font-bold'>Masa Aktif:</span>
                                <span className='font-bold'>{data.exp}</span>
                            </div>
                            <div className="flex flex-col gap-3 w-full">
                                {parseDetail(data.detail).map((d, i) => (
                                    <div key={i} className="flex justify-between text-lg lg:text-xl">
                                        <span className='font-bold'>{d.label}:</span>
                                        <span className='font-bold'>{d.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col mt-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs lg:text-sm line-through text-gray-500">Harga Normal: Rp.{data.normalPrice},-</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-xl lg:text-2xl text-green-600">Harga Sekarang: Rp.{data.discPrice},-</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-4 lg:p-6 mb-4 lg:mb-6 border-t-2 border-gray-300 mt-6 lg:mt-9 pt-4 lg:pt-6">
                    <div className="flex w-full justify-center mb-6 lg:mb-8">
                        <h2 className="text-2xl lg:text-4xl font-bold mb-4 flex items-center gap-2">
                        Benefit Paket
                        </h2>
                    </div>


                    <ul className="space-y-3">
                        {benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200">
                            <CheckCircle2 className="w-5 h-5 lg:w-7 lg:h-7 text-green-700 mt-0.5 shrink-0" />
                            <span className="text-lg lg:text-xl">{benefit}</span>
                        </li>
                        ))}
                    </ul>
                </div>

            </div>
            
            <div className="mt-6 bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsGuideOpen(!isGuideOpen)}>
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <List className="w-6 h-6 text-blue-500" />
                        Panduan Pembelian
                    </h2>
                    <svg className={`w-6 h-6 transition-transform duration-300 ${isGuideOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
                {isGuideOpen && (
                    <div className="mt-4 space-y-4 flex flex-col items-center justify-center animate-fade-in">
                        <div className="flex items-start w-1/2 space-x-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                        <div className="shrink-0 w-10 h-10 bg-linear-to-r from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">1</div>
                            <div className="flex w-full flex-col items-center">
                                <h3 className="font-semibold text-gray-800 text-lg">Periksa Detail Paket dan Nomor HP</h3>
                                <p className="text-gray-600 text-sm mt-1">Periksa Kembali Detail Paket yang ingin dibeli dan kesesuaian Nomor HP</p>
                            </div>
                        </div>
                        <div className="flex items-start w-1/2 space-x-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                        <div className="shrink-0 w-10 h-10 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">2</div>
                            <div className="flex w-full flex-col items-center">
                                <h3 className="font-semibold text-gray-800 text-lg">Pilih Metode Pembayaran</h3>
                                <p className="text-gray-600 text-sm mt-1">Pilih Metode Pembayaran dan Segera Lakukan Pembayaran</p>
                            </div>
                        </div>
                        <div className="flex items-start w-1/2 space-x-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                            <div className="shrink-0 w-10 h-10 bg-linear-to-r from-purple-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">3</div>
                            <div className="flex w-full flex-col items-center">
                                <h3 className="font-semibold text-gray-800 text-lg">Pembayaran Diterima dan Paket Terkirim</h3>
                                <p className="text-gray-600 text-sm mt-1">Apabila telah menyelesaikan pembayaran paket akan diterima selambat lambatnya 2 jam setelah pembayaran</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-4 flex flex-col items-center  bg-white/80 rounded-xl shadow-lg px-20 py-10">
                <h2 className="text-4xl font-bold mb-4">Informasi Pemesanan</h2>
                <div className="space-y-2 mb-6 mt-10 w-10/12">
                    <div className="flex justify-between">
                        <span className="text-black font-bold text-xl">No. Telephone:</span>
                        <div className="grow border-b border-dotted mx-2"></div>
                        <span className="font-semibold text-xl">{phone}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-black font-bold text-xl">Nama Paket:</span>
                        <div className="grow border-b border-dotted mx-2"></div>
                        <span className="font-semibold text-xl">{data.label}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-black font-bold text-xl">Provider:</span>
                        <div className="grow border-b border-dotted mx-2"></div>
                        <span className="font-semibold text-xl">{data.provider.provider}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-black font-bold text-xl">Total Harga:</span>
                        <div className="grow border-b border-dotted mx-2"></div>
                        <span className="font-bold text-green-600 text-xl">Rp.{data.discPrice},-</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-black font-bold text-xl">Masa Aktif:</span>
                        <div className="grow border-b border-dotted mx-2"></div>
                        <span className="font-semibold text-xl">{data.exp}</span>
                    </div>
                </div>
                <div className="flex gap-6 w-full mt-9 justify-end">
                    <Button variant="contained" sx={{
                        padding: "12px 32px",
                        fontSize: "18px",
                        borderRadius: "12px",
                        backgroundColor: "#2563eb",
                        '&:hover': { backgroundColor: "#1d4ed8" }
                    }} onClick={()=>setPage(2)}>Setuju dan Lanjutkan</Button>

                    <Button variant="outlined" sx={{
                        padding: "12px 32px",
                        fontSize: "18px",
                        borderRadius: "12px",
                        borderColor: "#dc2626",
                        color: "#dc2626",
                        '&:hover': { backgroundColor: "#fef2f2", borderColor: "#b91c1c" }
                    }}
                    onClick={()=>handleOnclick()}>Batal</Button>
                </div>
            </div>
        </div>
    )
}