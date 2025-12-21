import React, { useEffect, useState } from "react";
import { getAllStudents } from "../services/api";

const Studentlar = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getAllStudents();
        const list = Array.isArray(res) ? res : res?.data || res?.students || [];
        if (mounted) setStudents(list);
      } catch (err) {
        console.error("Studentlarni olishda xatolik:", err);
        if (mounted) setError(err?.message || String(err));
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => (mounted = false);
  }, []);

  if (loading) return <p className="p-6">Yuklanmoqda...</p>;
  if (error) return <p className="p-6 text-red-600">Xatolik: {error}</p>;

  const fmtDate = (d) => {
    const v = d || d === 0 ? d : null;
    if (!v) return "-";
    try {
      const dt = new Date(v);
      return isNaN(dt) ? String(v) : dt.toLocaleDateString();
    } catch (e) {
      return String(v);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Studentlar</h1>
      </div>

      <div className="overflow-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Talaba</th>
              <th className="p-4">Guruh</th>
              <th className="p-4">Miqdor</th>
              <th className="p-4">Oy</th>
              <th className="p-4">Usul</th>
              <th className="p-4">Sana</th>
              <th className="p-4">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-gray-500">
                  Studentlar topilmadi
                </td>
              </tr>
            )}
            {students.map((s) => {
              const name = s.first_name || s.name || `${s.fullName || s.full_name || "-"}`;
              const group = s.group?.name || s.groupName || s.group || "-";
              const amount = s.amount || s.paymentAmount || s.miqdor || "-";
              const month = s.month || s.oy || s.period || "-";
              const method = s.method || s.usul || s.paymentMethod || "-";
              const date = fmtDate(s.date || s.sana || s.createdAt);
              const actionLabel = s.actions || s.amallar || s.menu || s.dots || null;

              return (
                <tr key={s.id || s._id} className="border-b">
                  <td className="p-4">{name}</td>
                  <td className="p-4">{group}</td>
                  <td className="p-4">{amount}</td>
                  <td className="p-4">{month}</td>
                  <td className="p-4">{method}</td>
                  <td className="p-4">{date}</td>
                  <td className="p-4">
                    {actionLabel ? (
                      <button className="px-3 py-1 rounded hover:bg-gray-100">{actionLabel}</button>
                    ) : (
                      <button className="px-3 py-1 rounded hover:bg-gray-100">...</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Studentlar;