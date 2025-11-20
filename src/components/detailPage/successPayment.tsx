import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SuccessPayment({setPage}:{setPage:(value:number)=> void}) {
  const navigate = useNavigate();
  const handleSuccess=()=>{
    setPage(1)
    navigate("/")
  }
  return (
    <div className="min-h-screen flex items-center justify-center mt-4 rounded-xl bg-white/60 p-4 lg:p-6">
      <div className="bg-white/80 rounded-2xl shadow-md border border-red-600 p-6 lg:p-10 max-w-xl text-center w-full">

        <div className="flex justify-center mb-4 lg:mb-6">
          <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-red-50 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 lg:w-16 lg:h-16 text-red-500" />
          </div>
        </div>

        <h1 className="text-xl lg:text-2xl font-bold text-gray-800 mb-3">
          Pembayaran Berhasil!
        </h1>

        <p className="text-gray-600 text-xs lg:text-sm leading-relaxed mb-6 lg:mb-8">
          Transaksi Anda telah berhasil diproses. Paket data
          akan segera aktif dalam beberapa saat.
        </p>

        <button
          onClick={() => handleSuccess()}
          className="w-full bg-red-500! text-white py-3 rounded-xl text-sm lg:text-base font-semibold
                     hover:bg-red-600 transition"
        >
          Kembali ke Home
        </button>
      </div>
    </div>
  );
}
