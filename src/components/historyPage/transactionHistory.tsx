import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/auth";
import { api } from "../../services/api";
import { Clock, Smartphone, Trash2 } from "lucide-react";
import { showSuccessToast, showErrorToast } from "../../utility/toastHelper";

interface TransactionHistoryTypes{
    id: string
    label: string
    price: string
    userId: string
    phoneNumber: string
    createdAt: string
}

export default function TransactionHistory(){
    const{user} = useAuth()
    const [history, setHistory] = useState<TransactionHistoryTypes[]>([])
    useEffect(()=>{
        const fetchdata = async ()=>{
            const res = await api.get(`/transactionDataInternet?userId=${user?.id}`)
            setHistory(res.data)
        }
        fetchdata()
    },[])

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const deleteAllHistory = async () => {
    try {
        const { data } = await api.get(`/transactionDataInternet?userId=${user?.id}`);
        await Promise.all(
        data.map((item:TransactionHistoryTypes) => api.delete(`/transactionDataInternet/${item.id}`))
        );
        setHistory([]);
        showSuccessToast("Semua riwayat transaksi berhasil dihapus");
    } catch (error) {
        console.error('Error deleting all history:', error);
        showErrorToast("Gagal menghapus riwayat transaksi");
    }
    };

    return(
        <div className="flex flex-col gap-4 bg-linear-to-br from-white to-gray-50 mt-5 p-6 rounded-2xl shadow-lg border border-gray-100">
            {history.length > 0 && (
                <div className="flex justify-end">
                    <button
                        onClick={deleteAllHistory}
                        className="flex items-center gap-2 bg-red-500! hover:bg-red-600! text-white px-4 py-2 rounded-lg transition-colors duration-200"
                    >
                        <Trash2 className="w-4 h-4" />
                        Hapus Semua History
                    </button>
                </div>
            )}
            {history.length === 0 ? (
                <div className="text-center py-12">
                    <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4"/>
                    <p className="text-gray-500 text-lg">Tidak ada transaksi</p>
                    <p className="text-gray-400 text-sm">Semua Transaksimu bisa dilihat disini</p>
                </div>
            ) : (
                history.map((t)=>(
                    <div key={t.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="bg-blue-100 p-3 rounded-full">
                                    <Smartphone className="w-6 h-6 text-blue-600"/>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-semibold text-gray-800 text-lg">{t.label}</span>
                                    <span className="text-gray-500 text-sm">{t.phoneNumber}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-1 text-green-600 font-bold text-lg">
                                    Rp.{t.price},-
                                </div>
                                <div className="flex items-center gap-1 text-gray-400 text-sm mt-1">
                                    <Clock className="w-3 h-3"/>
                                    {formatDate(t.createdAt)}
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}
