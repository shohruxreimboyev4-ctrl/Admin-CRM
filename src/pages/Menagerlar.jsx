import { useEffect, useState } from "react";
import { getAllManagers } from "../services/api";

const Menagerlar = () => {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const res = await getAllManagers();
        const list = Array.isArray(res) ? res : res?.data || res?.managers || [];
        if (mounted) setManagers(list);
      } catch (err) {
        console.error("Menagerlarni olishda xatolik:", err);
        if (mounted) setError(err?.message || String(err));
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);


  if (loading) return <p className="p-6">Yuklanmoqda...</p>;
  if (error) return <p className="p-6 text-red-600">Xatolik: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Foydalanuvchilar ro'yxati</h1>

      <div className="overflow-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Ism</th>
              <th className="p-4">Familiya</th>
              <th className="p-4">Email</th>
              <th className="p-4">Rol</th>
              <th className="p-4">Holat</th>
              <th className="p-4">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {managers.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">
                  Managerlar topilmadi
                </td>
              </tr>
            )}

            {managers.map((m) => (
              <tr key={m.id || m._id} className="border-b">
                <td className="p-4">{m.first_name || m.name || "-"}</td>
                <td className="p-4">{m.last_name || m.surname || "-"}</td>
                <td className="p-4">{m.email || "-"}</td>
                <td className="p-4">{m.role || "-"}</td>
                <td className="p-4">{m.status || (m.isActive ? "faol" : "nofaol") || "-"}</td>
                <td className="p-4">
                  <button className="px-3 py-1 rounded hover:bg-gray-100">...</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Menagerlar;
