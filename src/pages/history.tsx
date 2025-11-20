import { Package, Wallet, TrendingUp } from "lucide-react";
import { useState } from "react";
import TransactionHistory from "../components/historyPage/transactionHistory";
import WalletHistory from "../components/historyPage/walletHistory";

export default function History() {
    const [tabActive, setTabActive]= useState(1)
    return (
        <div className="w-full mt-2 px-4">
            <div className="w-full flex flex-col sm:flex-row gap-2 bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl h-auto sm:h-20 p-2 shadow-sm border border-gray-100">
                <div
                    onClick={()=> setTabActive(1)}
                    className={`w-full sm:w-1/2 flex items-center justify-center hover:cursor-pointer rounded-xl transition-all duration-200 p-3 sm:p-0 ${
                        tabActive === 1
                            ? "bg-linear-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                            : "hover:bg-white/50"
                    }`}
                >
                    <Package className="w-5 h-5 sm:w-6 sm:h-6 mr-2"/>
                    <span className="text-base sm:text-lg font-semibold">Paket Data</span>
                </div>
                <div
                    onClick={()=> setTabActive(2)}
                    className={`w-full sm:w-1/2 flex items-center justify-center hover:cursor-pointer rounded-xl transition-all duration-200 p-3 sm:p-0 ${
                        tabActive === 2
                            ? "bg-linear-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                            : "hover:bg-white/50"
                    }`}
                >
                    <Wallet className="w-5 h-5 sm:w-6 sm:h-6 mr-2"/>
                    <span className="text-base sm:text-lg font-semibold">E-Wallet</span>
                </div>
            </div>
            <div className="mt-4">
                <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600"/>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-800">
                        {tabActive === 1 ? "Transaksi Paket data" : "Transaksi E-Wallet"}
                    </h2>
                </div>
                {tabActive === 1 ? <TransactionHistory /> : <WalletHistory />}
            </div>
        </div>
    );
}
