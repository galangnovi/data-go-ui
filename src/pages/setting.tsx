import { useState } from "react";
import { useAuth } from "../hooks/auth";
import { Input, Modal, Form, Select, message } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined, PhoneOutlined, UserOutlined, MailOutlined, WalletOutlined, CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import type { PhoneTypes } from "../components/home/walletBar";
import { api } from "../services/api";
import { showSuccessToast, showErrorToast } from "../utility/toastHelper";

const { Option } = Select;

export default function Setting() {
  const { user, setUser, phone, setPhone } = useAuth();
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [userForm, setUserForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState<PhoneTypes | null>(null);
  const [phoneForm, setPhoneForm] = useState({
    number: "",
    label: "",
    provider: "",
  });
  const [balanceAmount, setBalanceAmount] = useState("");

  const handleUserEdit = () => {
    if (user) {
      const fetchEditDataUser = async ()=>{
        const newUser = await api.patch(`/user/${user.id}`,{
          "name": userForm.name,
          "email": userForm.email
      })
      setUser(newUser.data);
      }
      fetchEditDataUser()
      showSuccessToast("Detail pengguna berhasil diperbarui");
    }
    setIsEditingUser(false);
  };

  const handleAddPhone = () => {
    if (phone.length >= 3) {
      showErrorToast("Maksimal 3 nomor telepon diperbolehkan");
      return;
    }
    setEditingPhone(null);
    setPhoneForm({ number: "", label: "", provider: "" });
    setIsPhoneModalOpen(true);
  };

  const handleEditPhone = (p: PhoneTypes) => {
    setEditingPhone(p);
    setPhoneForm({ number: p.number, label: p.label, provider: p.provider });
    setIsPhoneModalOpen(true);
  };

  const handlePhoneSubmit = async () => {
    try {
      if (editingPhone) {
        const res = await api.patch(`/phoneNumber/${editingPhone.id}`, {
          number: phoneForm.number,
          label: phoneForm.label,
          provider: phoneForm.provider.toLowerCase()
        });

        setPhone((prev) =>
          prev.map((item) =>
            item.id === editingPhone.id ? res.data : item
          )
        );

        message.success("Phone number updated");
      }

      else {
        const res = await api.post(`/phoneNumber`, {
          id: crypto.randomUUID().slice(0, 4),
          userId: user?.id,
          number: phoneForm.number,
          label: phoneForm.label,
          provider: phoneForm.provider.toLowerCase(),
          internetLabel: "",
          expDate: ""
        });

        setPhone((prev) => [...prev, res.data]);

        showSuccessToast("Nomor telepon berhasil ditambahkan");
      }

      setIsPhoneModalOpen(false);
    } catch (err) {
      console.error(err);
      showErrorToast("Gagal menyimpan nomor telepon");
    }
  };


  const handleDeletePhone = async (id: string) => {
    try {
      await api.delete(`/phoneNumber/${id}`);
      setPhone((prev) => prev.filter((p) => p.id !== id));

      showSuccessToast("Nomor telepon berhasil dihapus");
    } catch (err) {
      console.error(err);
      showErrorToast("Gagal menghapus nomor telepon");
    }
  };

  function toNumber(str: string) {
      return Number(str.replace(/[^0-9]/g, ''));
    }

  const handleBalanceUpdate = () => {
    if (user && balanceAmount) {
      if (!user || !user.balance) throw new Error("User tidak ada");
          const balanceNumber = toNumber(user.balance);
          const newBalance = toNumber(balanceAmount);
          const updatedBalance = balanceNumber + newBalance;
          const updatedBalanceFormatted = updatedBalance.toLocaleString('id-ID');
          const now = new Date();
          const formattedDate = `${String(now.getMonth() + 1).padStart(2,'0')}/${String(now.getDate()).padStart(2,'0')}/${now.getFullYear()}`;

        const fetchUpdateDataBalance = async ()=>{
          const newUser = await api.patch(`/user/${user.id}`,{
            "balance": updatedBalanceFormatted
            })
            await api.post("/transactionWallet",{
              "userId":user.id,
              "type": "deposit",
              "amount": balanceAmount,
              "createdAt":formattedDate
          })
            setUser(newUser.data);
            }
            fetchUpdateDataBalance()
            showSuccessToast("Saldo berhasil diperbarui");
            setBalanceAmount("");
          }
        };

  return (
    <div className="min-h-screen bg-white/65 p-6 rounded-xl">
      <div className="max-w-6xl mx-auto space-y-8">

        <div className="text-center py-8">
          <h1 className="text-4xl font-bold bg-linear-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-2">
            Pengaturan Akun
          </h1>
        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <UserOutlined className="text-white text-xl"/>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Profil Pengguna</h2>
              <p className="text-gray-600">Informasi akun dan detail pribadi</p>
            </div>
          </div>

          {!isEditingUser ? (
            <div className="space-y-6">
              <div className="bg-white/60 rounded-2xl p-6 shadow-sm border border-white/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <UserOutlined className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Nama Lengkap</p>
                    <p className="text-xl font-semibold text-gray-800">{user?.name || "Belum diatur"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 rounded-2xl p-6 shadow-sm border border-white/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <MailOutlined className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Email</p>
                    <p className="text-xl font-semibold text-gray-800">{user?.email || "Belum diatur"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 rounded-2xl p-6 shadow-sm border border-white/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <WalletOutlined className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Saldo E-Wallet</p>
                    <p className="text-xl font-semibold text-green-600">Rp {user?.balance || "0"}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsEditingUser(true)}
                className="w-full bg-linear-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-3"
              >
                <EditOutlined />
                Edit Profil
              </button>
            </div>
          ) : (
            <div className="bg-white/60 rounded-2xl p-6 shadow-sm border border-white/30">
              <Form layout="vertical" onFinish={handleUserEdit}>
                <div className="space-y-6">
                  <Form.Item label={<span className="text-gray-700 font-semibold">Nama Lengkap</span>}>
                    <Input
                      value={userForm.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, name: e.target.value })}
                      placeholder="Masukkan nama lengkap"
                      className="rounded-xl border-gray-200 h-12 text-lg"
                    />
                  </Form.Item>
                  <Form.Item label={<span className="text-gray-700 font-semibold">Email</span>}>
                    <Input
                      value={userForm.email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserForm({ ...userForm, email: e.target.value })}
                      placeholder="Masukkan email"
                      className="rounded-xl border-gray-200 h-12 text-lg"
                    />
                  </Form.Item>
                  <div className="flex gap-4">
                    <button
                      type="submit"
                      className="flex-1 bg-linear-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      <CheckCircleOutlined />
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingUser(false)}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      <CloseCircleOutlined />
                      Batal
                    </button>
                  </div>
                </div>
              </Form>
            </div>
          )}
        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-linear-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
              <PhoneOutlined className="text-white text-xl"/>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Nomor Telepon</h2>
              <p className="text-gray-600">Kelola nomor telepon Anda ({phone.length}/3)</p>
            </div>
          </div>

          <div className="space-y-4">
            {phone.map((p) => (
              <div key={p.id} className="bg-white/60 rounded-2xl p-6 shadow-sm border border-white/30 hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-linear-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                      <PhoneOutlined className="text-white" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className="text-lg font-semibold text-gray-800">{p.number}</p>
                      <p className="text-gray-600">{p.label} • {p.provider.toUpperCase()}</p>
                      {p.internetLabel && p.expDate && (
                        <p className="text-sm text-green-600 font-medium">{p.internetLabel} - Aktif sampai {p.expDate}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEditPhone(p)}
                      className="bg-blue-500! hover:bg-blue-600! text-white p-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <EditOutlined />
                    </button>
                    <button
                      onClick={() => handleDeletePhone(p.id)}
                      className="bg-red-500! hover:bg-red-600! text-white p-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <DeleteOutlined />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {phone.length < 3 && (
              <button
                onClick={handleAddPhone}
                className="w-full bg-linear-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-3"
              >
                <PlusOutlined />
                Tambah Nomor Telepon
              </button>
            )}
          </div>
        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-linear-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
              <WalletOutlined className="text-white text-xl"/>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Top Up Saldo</h2>
              <p className="text-gray-600">Tambah saldo untuk testing development</p>
            </div>
          </div>

          <div className="bg-white/60 rounded-2xl p-6 shadow-sm border border-white/30">
            <Form layout="vertical" onFinish={handleBalanceUpdate}>
              <Form.Item label={<span className="text-gray-700 font-semibold">Jumlah Top Up</span>}>
                <Input
                  value={balanceAmount}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBalanceAmount(e.target.value)}
                  placeholder="Masukkan jumlah top up"
                  type="number"
                  className="rounded-xl border-gray-200 h-12 text-lg"
                />
              </Form.Item>
              <button
                type="submit"
                className="w-full bg-linear-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-3"
              >
                <WalletOutlined />
                Top Up Saldo
              </button>
            </Form>
          </div>
        </div>

        <Modal
          title={
            <div className="text-xl font-bold text-gray-800">
              {editingPhone ? "Edit Nomor Telepon" : "Tambah Nomor Telepon"}
            </div>
          }
          open={isPhoneModalOpen}
          onCancel={() => setIsPhoneModalOpen(false)}
          onOk={handlePhoneSubmit}
          okText="Simpan"
          cancelText="Batal"
          className="rounded-2xl"
          okButtonProps={{
            className: "bg-gradient-to-r from-blue-500 to-purple-500 border-none rounded-xl h-10 font-semibold"
          }}
          cancelButtonProps={{
            className: "rounded-xl h-10 font-semibold"
          }}
        >
          <Form layout="vertical" className="mt-6">
            <Form.Item label={<span className="text-gray-700 font-semibold">Nomor Telepon</span>}>
              <Input
                value={phoneForm.number}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhoneForm({ ...phoneForm, number: e.target.value })}
                placeholder="Masukkan nomor telepon"
                className="rounded-xl border-gray-200 h-12"
              />
            </Form.Item>
            <Form.Item label={<span className="text-gray-700 font-semibold">Label</span>}>
              <Input
                value={phoneForm.label}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhoneForm({ ...phoneForm, label: e.target.value })}
                placeholder="Contoh: Utama, Kantor"
                className="rounded-xl border-gray-200 h-12"
              />
            </Form.Item>
            <Form.Item label={<span className="text-gray-700 font-semibold">Provider</span>}>
              <Select
                value={phoneForm.provider}
                onChange={(value) => setPhoneForm({ ...phoneForm, provider: value })}
                placeholder="Pilih provider"
                className="rounded-xl"
                size="large"
              >
                <Option value="telkomsel">Telkomsel</Option>
                <Option value="indosat">Indosat</Option>
                <Option value="xl">XL</Option>
                <Option value="tri">Tri</Option>
                <Option value="smartfren">Smartfren</Option>
                <Option value="axis">Axis</Option>
              </Select>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </div>
  );
}
