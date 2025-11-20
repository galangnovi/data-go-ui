import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/auth";
import { api } from "../../services/api";
import { Clock, TrendingUp, TrendingDown, Wallet, Trash2 } from "lucide-react";
import { showSuccessToast, showErrorToast } from "../../utility/toastHelper";

interface WalletHistoryTypes{
    id: string
    amount: string
    type: string
    userId: string
    createdAt: string
}

export default function WalletHistory(){
    const{user} = useAuth()
    const [history, setHistory] = useState<WalletHistoryTypes[]>([])
    useEffect(()=>{
        const fetchdata = async ()=>{
            const res = await api.get(`/transactionWallet?userId=${user?.id}`)
            setHistory(res.data)
        }
        fetchdata()
    },[])

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const getTransactionIcon = (type: string) => {
        if (type.toLowerCase().includes('topup') || type.toLowerCase().includes('deposit')) {
            return <TrendingUp className="w-6 h-6 text-green-600"/>;
        } else if (type.toLowerCase().includes('withdraw') || type.toLowerCase().includes('payment')) {
            return <TrendingDown className="w-6 h-6 text-red-600"/>;
        }
        return <Wallet className="w-6 h-6 text-blue-600"/>;
    };

    const getAmountColor = (type: string) => {
        if (type.toLowerCase().includes('topup') || type.toLowerCase().includes('deposit')) {
            return 'text-green-600';
        } else if (type.toLowerCase().includes('withdraw') || type.toLowerCase().includes('payment')) {
            return 'text-red-600';
        }
        return 'text-blue-600';
    };

    const deleteAllHistory = async () => {
        try {
            const { data } = await api.get(`/transactionWallet?userId=${user?.id}`);
            await Promise.all(
            data.map((item:WalletHistoryTypes) => api.delete(`/transactionWallet/${item.id}`))
            );
            setHistory([]);
            showSuccessToast("Semua riwayat wallet berhasil dihapus");
        } catch (error) {
            console.error('Error deleting all history:', error);
            showErrorToast("Gagal menghapus riwayat wallet");
        }
    }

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
                    <Wallet className="w-16 h-16 text-gray-300 mx-auto mb-4"/>
                    <p className="text-gray-500 text-lg">Tidak Ada Transaksi Wallet</p>
                    <p className="text-gray-400 text-sm">Transaksi Walletmu direkam disini</p>
                </div>
            ) : (
                history.map((t)=>(
                    <div key={t.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="bg-blue-100 p-3 rounded-full">
                                    {getTransactionIcon(t.type)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-semibold text-gray-800 text-lg capitalize">{t.type}</span>
                                    <div className="flex items-center gap-1 text-gray-400 text-sm mt-1">
                                        <Clock className="w-3 h-3"/>
                                        {formatDate(t.createdAt)}
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className={`font-bold text-lg ${getAmountColor(t.type)}`}>
                                    {t.type.toLowerCase().includes('withdraw') || t.type.toLowerCase().includes('payment') ? '-' : '+'}
                                    Rp.{t.amount},-
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}
