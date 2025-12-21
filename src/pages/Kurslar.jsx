import React, { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import api from "../services/api";

const Kurslar = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await getCourses({ is_freeze: false });
        const list = Array.isArray(res) ? res : res?.data || res?.courses || [];
        if (mounted) setCourses(list);
      } catch (err) {
        console.error("Kurslarni olishda xatolik:", err);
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

  const display = (v) => {
    if (v === null || typeof v === "undefined") return "-";
    if (typeof v === "object") return v.name || v.title || v._id || JSON.stringify(v);
    return String(v);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Kurslar</h1>
        <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2">+
          Kurs Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.length === 0 && (
          <div className="col-span-full p-6 text-center text-gray-500 bg-white rounded-lg shadow">
            Kurslar topilmadi
          </div>
        )}

        {courses.map((c) => {
          const title = display(c.title || c.name || c.course);
          const subtitle = display(c.subtitle || c.description || c.desc || "Yangi kurs");
          const price = c.price || c.price_uzs || c.cost || null;
          const duration = c.duration || c.period || c.time || "-";
          const students = c.studentsCount || c.students || c.count || 0;

          return (
            <div key={c.id || c._id} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{title}</h3>
                  <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
                {price && <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">{price} UZS</div>}
              </div>

              <div className="mt-4 space-y-2 text-gray-600">
                <div className="flex items-center gap-2"><span className="opacity-70">⏱</span> {duration}</div>
                <div className="flex items-center gap-2"><span className="opacity-70">👥</span> {students} students</div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button onClick={() => handleEdit(c)} className="px-4 py-2 rounded border cursor-pointer hover:bg-gray-100">Edit</button>
                <button onClick={() => handleDelete(c)} className="px-4 py-2 rounded bg-red-500 text-white cursor-pointer hover:opacity-90">O'chirish</button>
                <button onClick={() => handleFreeze(c)} className="px-4 py-2 rounded bg-blue-500 text-white cursor-pointer hover:opacity-90">Muzlatish</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

async function handleDelete(raw) {
  if (!confirm("Kursni o'chirishni tasdiqlaysizmi?")) return;
  try {
    const id = raw.id || raw._id;
    if (id) await api.delete(`/course/${id}`);
    window.location.reload();
  } catch (e) {
    window.location.reload();
  }
}

function handleEdit(raw) {
  const id = raw.id || raw._id;
  if (!id) return;
  window.location.href = `/kurslar/${id}/edit`;
}

async function handleFreeze(raw) {
  const id = raw.id || raw._id;
  if (!id) return;
  try {
    await api.post(`/course/${id}/toggle-freeze`);
    window.location.reload();
  } catch (e) {
    window.alert('Muzlatish amalga oshmadi');
  }
}

export default Kurslar;