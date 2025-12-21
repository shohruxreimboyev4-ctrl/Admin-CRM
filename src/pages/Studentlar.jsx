import React, { useEffect, useState } from "react";
import { getAllStudents } from "../services/api";
import { FiSearch } from "react-icons/fi";

const Studentlar = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getAllStudents();
        const list = Array.isArray(res)
          ? res
          : res?.data || res?.students || [];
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

  const fmtPhone = (s) => s?.phone || s?.phone_number || s?.telephone || "-";
  const fmtGroupsCount = (s) => s?.groups?.length ?? s?.groupsCount ?? s?.groupCount ?? s?.groups_number ?? 0;
  const fmtStatus = (s) => s?.status || (s?.isActive ? "faol" : "nofaol") || "-";

  const normalized = students.map((s) => ({
    _raw: s,
    first: s.first_name || s.name || s.fullName || s.full_name || "-",
    last: s.last_name || s.surname || s.familya || "-",
    phone: fmtPhone(s),
    groupsCount: fmtGroupsCount(s),
    status: fmtStatus(s),
  }));

  const filtered = normalized.filter((s) => {
    if (filter !== "all") {
      if (filter === "faol" && s.status !== "faol") return false;
      if (filter === "nofaol" && s.status !== "nofaol") return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      return (
        String(s.first).toLowerCase().includes(q) ||
        String(s.last).toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Studentlar ro'yxati</h1>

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
                placeholder="Ism bo'yicha qidirish"
                className="absolute right-0 top-0 transform translate-y-12 w-56 p-2 border rounded shadow"
              />
            )}
          </div>

          <button className="bg-black text-white px-4 py-2 rounded-lg">+ Student Qo'shish</button>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="all">All</option>
            <option value="faol">Faol</option>
            <option value="nofaol">Nofaol</option>
          </select>
        </div>
      </div>

      <div className="overflow-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4">Ism</th>
              <th className="p-4">Familiya</th>
              <th className="p-4">Telefon raqami</th>
              <th className="p-4">Guruhlar soni</th>
              <th className="p-4">Holat</th>
              <th className="p-4">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">
                  Studentlar topilmadi
                </td>
              </tr>
            )}

            {filtered.map((s) => (
              <tr key={s._raw.id || s._raw._id} className="border-b">
                <td className="p-4">{s.first}</td>
                <td className="p-4">{s.last}</td>
                <td className="p-4">{s.phone}</td>
                <td className="p-4">{s.groupsCount}</td>
                <td className="p-4">{s.status}</td>
                <td className="p-4">
                  <button className="px-3 py-1 rounded hover:bg-gray-100 cursor-pointer">...</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Studentlar;
