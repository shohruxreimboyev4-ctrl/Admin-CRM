import React, { useEffect, useState } from "react";
import { getAllGroups } from "../services/api";

const Guruhlar = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getAllGroups();
        const list = Array.isArray(res) ? res : res?.data || res?.groups || [];
        if (mounted) setGroups(list);
      } catch (err) {
        console.error("Guruhlarni olishda xatolik:", err);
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

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Guruhlar</h1>
      <div className="overflow-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Guruh nomi</th>
              <th className="p-4">Kurs</th>
              <th className="p-4">Talabalar soni</th>
              <th className="p-4">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {groups.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-gray-500">
                  Guruhlar topilmadi
                </td>
              </tr>
            )}
            {groups.map((g) => (
              <tr key={g.id || g._id} className="border-b">
                <td className="p-4">{g.name || g.groupName || "-"}</td>
                <td className="p-4">{g.courseName || g.course || "-"}</td>
                <td className="p-4">{g.studentsCount || g.size || "-"}</td>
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

export default Guruhlar;