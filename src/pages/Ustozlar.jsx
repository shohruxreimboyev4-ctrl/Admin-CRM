import React, { useEffect, useState } from "react";
import { getAllTeachers } from "../services/api";

const Ustozlar = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const loadTeachers = async () => {
      try {
        setLoading(true);
        const res = await getAllTeachers();

        const list = Array.isArray(res)
          ? res
          : res?.data || res?.teachers || [];

        if (mounted) setTeachers(list);
      } catch (err) {
        console.error("Ustozlarni olishda xatolik:", err);
        if (mounted) setError(err?.message || "Xatolik yuz berdi");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadTeachers();

    return () => {
      mounted = false;
    };
  }, []);

  // 🔹 Loading
  if (loading) {
    return <p className="p-6">Yuklanmoqda...</p>;
  }

  // 🔹 Error
  if (error) {
    return <p className="p-6 text-red-600">Xatolik: {error}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Ustozlar</h1>

      <div className="overflow-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Ism</th>
              <th className="p-4">Familiya</th>
              <th className="p-4">Email</th>
              <th className="p-4">Holat</th>
              <th className="p-4">Amallar</th>
            </tr>
          </thead>

          <tbody>
            {teachers.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  Ustozlar topilmadi
                </td>
              </tr>
            )}

            {teachers.map((t) => (
              <tr key={t.id || t._id} className="border-b">
                <td className="p-4">
                  {t.firstName || t.first_name || t.name || "-"}
                </td>
                <td className="p-4">
                  {t.lastName || t.last_name || t.surname || "-"}
                </td>
                <td className="p-4">{t.email || "-"}</td>
                <td className="p-4">
                  {t.status || (t.isActive ? "faol" : "nofaol") || "-"}
                </td>
                <td className="p-4">
                  <button className="px-3 py-1 rounded hover:bg-gray-100">
                    ...
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Ustozlar;
