import { useState } from "react";
import { CreditCard, Wallet, Banknote, ChevronRight } from "lucide-react";
import type { DetailInternetDataProps } from "./detailInternetData";
import { useAuth } from "../../hooks/auth";
import { api } from "../../services/api";
import { showSuccessToast, showErrorToast } from "../../utility/toastHelper";

export default function PaymentInternetData({data, phone, setPage}:DetailInternetDataProps) {
    const {user, setUser, setPhone} = useAuth()
  const [selected, setSelected] = useState<string>("card");
    function toNumber(str: string) {
      return Number(str.replace(/[^0-9]/g, ''));
    }
    async function handleSubmit() {
        try{
          if(selected !== "ewallet") throw new Error("Pilihan Pembayaran Tidak Bisa Digunakan")
          if (!user || !user.balance) throw new Error("User tidak ada");
          const balanceNumber = toNumber(user.balance);
          const discPriceNumber = toNumber(data.discPrice);
          if(balanceNumber <= discPriceNumber) throw new Error("Saldo Tidak Cukup")
          const updatedBalance = balanceNumber - discPriceNumber;
          const updatedBalanceFormatted = updatedBalance.toLocaleString('id-ID');
          const now = new Date();
          const days = parseInt(data.exp)
          const expDate = new Date();
          expDate.setDate(now.getDate() + days);
          const formattedDate = `${String(now.getMonth() + 1).padStart(2,'0')}/${String(now.getDate()).padStart(2,'0')}/${now.getFullYear()}`;
          const formattedExpDate = `${String(expDate.getMonth() + 1).padStart(2,'0')}/${String(expDate.getDate()).padStart(2,'0')}/${expDate.getFullYear()}`;
          const updateUser = await api.patch(`/user/${user?.id}`, {
              "balance": updatedBalanceFormatted
          })

          setUser(updateUser.data)

          await api.post("/transactionDataInternet",{
              "label": data.label,
              "price": data.discPrice,
              "userId": user.id,
              "phoneNumber": phone,
              "createdAt": formattedDate
          })

          await api.post("/transactionWallet",{
              "userId":user.id,
              "type": "payment",
              "amount": data.discPrice,
              "createdAt":formattedDate
          })

          const phoneData = await api.get(`/phoneNumber?number=${phone}`);
          const found = phoneData.data[0];

          if (!found) {
            console.error("Nomor tidak ditemukan");
            return;
          }

          const updatedPhone = await api.patch(`/phoneNumber/${found.id}`, {
            internetLabel: data.label,
            expDate: formattedExpDate
          });

          setPhone(updatedPhone.data)
          
          showSuccessToast("Pembayaran berhasil!");
          setPage(3)
        } catch (err:any){
          console.log(err)
            const message = err.response?.data?.message || err.message || "Pembayaran gagal!";
            showErrorToast(message);;
        }
        
    }

  const methods = [
    {
      id: "card",
      title: "Kartu Kredit/Debit (Belum tersedia)",
      subtitle: "Visa, Mastercard, JCB",
      icon: <CreditCard className="text-red-500" />,
    },
    {
      id: "ewallet",
      title: "E-Wallet",
      subtitle: `Go Wallet - Rp.${user?.balance},-`,
      icon: <Wallet className="text-red-500" />,
    },
    {
      id: "bank",
      title: "Transfer Bank (Belum Tersedia)",
      subtitle: "BCA, Mandiri, BNI, BRI",
      icon: <Banknote className="text-red-500" />,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white/60 mt-5 rounded-xl flex justify-center py-10">
      <div className="w-[90%] max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="md:col-span-2 space-y-6">

          <div className="bg-white/80 rounded-xl p-6 shadow-sm border border-red-600">
            <h2 className="text-lg font-semibold mb-4 flex gap-2 items-center">
              <span className="text-red-600">Ringkasan Paket</span> 
            </h2>
                <h2 className="font-bold">{data.label} - {data.provider.provider}</h2>   
            <div className="bg-red-50 border border-red-100 rounded-xl p-5 flex justify-between">
              <div>
                <p className="font-semibold">Kuota</p>
                <p className="text-xl font-bold">{data.quota}</p>
              </div>

              <div>
                <p className="font-semibold">Kecepatan</p>
                <p className="text-xl font-bold">100 Mbps</p>
              </div>

              <div>
                <p className="font-semibold">Masa Aktif</p>
                <p className="text-xl font-bold">{data.exp}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 rounded-xl p-6 shadow-sm border border-red-600">
            <h2 className="text-lg font-semibold mb-4">
              Metode Pembayaran
            </h2>

            <div className="space-y-4">
              {methods.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  className={`cursor-pointer border rounded-xl p-4 flex items-start gap-4 transition 
                        ${selected === m.id
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300 bg-white"
                    }`}
                >
                  <input
                    type="radio"
                    checked={m.id === "ewallet" && selected === m.id }
                    disabled={m.id !== "ewallet"}
                    onChange={() => setSelected(m.id)}
                    className="mt-1"
                  />

                  <div className="text-red-500">{m.icon}</div>

                  <div className="flex flex-col items-start">
                    <p className="font-semibold text-gray-800">{m.title}</p>
                    <p className="text-sm text-gray-500">{m.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/80 rounded-xl p-6 shadow-sm border border-red-600 h-fit">
          <h2 className="text-lg font-semibold mb-4">Ringkasan Pesanan</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Harga Paket</span>
              <span className="font-medium">Rp {data.discPrice}</span>
            </div>

            <div className="flex justify-between">
              <span>Biaya Admin</span>
              <span className="font-medium">Free</span>
            </div>

            <hr />

            <div className="flex justify-between text-red-600 font-bold text-lg">
              <span>Total Pembayaran</span>
              <span>Rp {data.discPrice}</span>
            </div>
          </div>

          <button onClick={()=>handleSubmit()} className="w-full bg-red-600! hover:bg-red-700! text-white py-3 rounded-xl mt-6 flex justify-center items-center gap-2 font-medium">
            Bayar Sekarang <ChevronRight className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-gray-500 text-sm mt-3">
            🔒 Pembayaran aman & terenkripsi
          </div>

          <div className="bg-green-100 text-green-700 text-sm mt-4 p-3 rounded-xl flex items-center gap-2">
            ✔ Paket akan otomatis aktif 30 Menit setelah pembayaran berhasil
          </div>
        </div>
      </div>
    </div>
  );
}
