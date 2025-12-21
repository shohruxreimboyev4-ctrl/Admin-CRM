import React, { useEffect, useState } from "react";
import { getAllGroups } from "../services/api";
import { FiSearch } from "react-icons/fi";

const Guruhlar = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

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

  const fmtStudents = (g) => g.studentsCount ?? g.size ?? g.students?.length ?? 0;
  const fmtStart = (g) => {
    const v = g.start_time || g.startedAt || g.createdAt || g.start || null;
    if (!v) return "-";
    try {
      const dt = new Date(v);
      return isNaN(dt) ? String(v) : dt.toLocaleString();
    } catch (e) {
      return String(v);
    }
  };

  const normalized = groups.map((g, idx) => ({
    idx: idx + 1,
    raw: g,
    name: g.name || g.groupName || "-",
    students: fmtStudents(g),
    start: fmtStart(g),
  }));

  const filtered = normalized.filter((g) => {
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      if (!String(g.name).toLowerCase().includes(q)) return false;
    }
    if (filter !== "all") {
      if (filter === "ongoing") {
        const end = g.raw.end_time || g.raw.endedAt || g.raw.end || null;
        if (end) {
          const dt = new Date(end);
          if (!isNaN(dt) && dt.getTime() < Date.now()) return false;
        }
      }
      if (filter === "finished") {
        const end = g.raw.end_time || g.raw.endedAt || g.raw.end || null;
        if (!end) return false;
        const dt = new Date(end);
        if (isNaN(dt) || dt.getTime() >= Date.now()) return false;
      }
    }
    return true;
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Guruhlar ro'yxati</h1>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="p-2 bg-black text-white rounded-lg"
            >
              <FiSearch />
            </button>
            {searchOpen && (
              <input
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Guruh nomi bo'yicha qidirish"
                className="absolute right-0 top-0 transform translate-y-12 w-56 p-2 border rounded shadow"
              />
            )}
          </div>

          <button className="bg-black text-white px-4 py-2 rounded-lg">+ Guruh Qo'shish</button>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="all">All</option>
            <option value="ongoing">Davom etmoqda</option>
            <option value="finished">Tugagan</option>
          </select>
        </div>
      </div>

      <div className="overflow-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">No</th>
              <th className="p-4">Guruh nomi</th>
              <th className="p-4">O'quvchilar soni</th>
              <th className="p-4">Boshlangan vaqti</th>
              <th className="p-4">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  Guruhlar topilmadi
                </td>
              </tr>
            )}

            {filtered.map((g) => (
              <tr key={g.raw.id || g.raw._id} className="border-b">
                <td className="p-4">{g.idx}</td>
                <td className="p-4">{g.name}</td>
                <td className="p-4">{g.students}</td>
                <td className="p-4">{g.start}</td>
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