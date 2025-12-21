import React, { useState } from 'react'

const Payment = () => {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({ talaba: '', guruh: '', miqdor: '', oy: '', usul: '', sana: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    setPayments((p) => [{ ...form, id: Date.now() }, ...p]);
    setForm({ talaba: '', guruh: '', miqdor: '', oy: '', usul: '', sana: '' });
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">To'lovlar</h1>
        <button onClick={() => {}} className="bg-black text-white px-4 py-2 rounded-lg">+ To'lov qo'shish</button>
      </div>

      <form onSubmit={handleAdd} className="mb-4 grid grid-cols-1 sm:grid-cols-6 gap-3">
        <input value={form.talaba} onChange={(e)=>setForm(f=>({...f, talaba:e.target.value}))} placeholder="Talaba" className="p-2 border rounded" />
        <input value={form.guruh} onChange={(e)=>setForm(f=>({...f, guruh:e.target.value}))} placeholder="Guruh" className="p-2 border rounded" />
        <input value={form.miqdor} onChange={(e)=>setForm(f=>({...f, miqdor:e.target.value}))} placeholder="Miqdor" className="p-2 border rounded" />
        <input value={form.oy} onChange={(e)=>setForm(f=>({...f, oy:e.target.value}))} placeholder="Oy" className="p-2 border rounded" />
        <input value={form.usul} onChange={(e)=>setForm(f=>({...f, usul:e.target.value}))} placeholder="Usul" className="p-2 border rounded" />
        <input value={form.sana} onChange={(e)=>setForm(f=>({...f, sana:e.target.value}))} type="date" className="p-2 border rounded" />
        <div className="sm:col-span-6">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer hover:opacity-90">Saqlash</button>
        </div>
      </form>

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
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">Hech qanday to'lov yo'q</td>
              </tr>
            )}
            {payments.map(p => (
              <tr key={p.id} className="border-b hover:bg-gray-50 cursor-pointer">
                <td className="p-4">{p.talaba || '-'}</td>
                <td className="p-4">{p.guruh || '-'}</td>
                <td className="p-4">{p.miqdor || '-'}</td>
                <td className="p-4">{p.oy || '-'}</td>
                <td className="p-4">{p.usul || '-'}</td>
                <td className="p-4">{p.sana || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Payment