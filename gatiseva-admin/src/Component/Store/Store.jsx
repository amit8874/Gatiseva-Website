import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const PAGE_SIZE = 10;

const emptyStore = {
  storeId: '',
  storeName: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'India',
  phoneNumber: '',
  email: '',
  managerName: '',
  managerPhone: '',
  openTime: '',
  closeTime: '',
  radiusKm: 3,
  status: 'active',
  logo: null,
};

const genStoreId = () => 'ST-' + Math.random().toString(36).substr(2, 6).toUpperCase();

export default function Store() {
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  // Data + UI state
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Controls
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState({ key: 'storeName', dir: 'asc' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE);

  // Modal for Add/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStore, setEditingStore] = useState(null);
  const [form, setForm] = useState(emptyStore);
  const [previewLogo, setPreviewLogo] = useState(null);

  // Fetch from backend
  useEffect(() => {
    fetchStores();
  }, []);

  async function fetchStores() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/stores');
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      // Expect an array of stores in data.data
      setStores(data.data || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Create or Update
  async function saveStore(e) {
    e && e.preventDefault();
    try {
      const payload = { ...form };
      // If logo is File -> send as FormData
      if (form.logo instanceof File) {
        const fd = new FormData();
        Object.keys(payload).forEach(k => {
          if (k === 'logo') return;
          fd.append(k, payload[k]);
        });
        fd.append('logo', form.logo);

        const method = editingStore ? 'PUT' : 'POST';
        const url = editingStore ? `/api/stores/${editingStore._id}` : '/api/stores';
        const res = await fetch(url, { method, body: fd });
        if (!res.ok) throw new Error(await res.text());
      } else {
        const method = editingStore ? 'PUT' : 'POST';
        const url = editingStore ? `/api/stores/${editingStore._id}` : '/api/stores';
        const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(await res.text());
      }

      await fetchStores();
      closeModal();
      console.log('Saved');
    } catch (err) {
      console.error('Save failed', err);
      alert('Save failed: ' + err.message);
    }
  }

  async function removeStore(storeId) {
    if (!confirm('Delete this store?')) return;
    try {
      const res = await fetch(`/api/stores/${storeId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(res.statusText);
      setStores(prev => prev.filter(s => s._id !== storeId));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  async function toggleStatus(store) {
    try {
      const newStatus = store.status === 'active' ? 'inactive' : 'active';
      const res = await fetch(`/api/stores/${store._id}/status`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: newStatus }) });
      if (!res.ok) throw new Error(res.statusText);
      setStores(prev => prev.map(s => s._id === store._id ? { ...s, status: newStatus } : s));
    } catch (err) {
      console.error(err);
      alert('Status update failed');
    }
  }

  // Open add modal
  function openAddModal() {
    setEditingStore(null);
    setForm({ ...emptyStore, storeId: genStoreId() });
    setPreviewLogo(null);
    setIsModalOpen(true);
  }

  // Open edit modal
  function openEditModal(store) {
    setEditingStore(store);
    setForm({ ...store });
    setPreviewLogo(store.logoUrl || null);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingStore(null);
    setForm(emptyStore);
    setPreviewLogo(null);
  }

  // Search + sort + paginate (client side for responsiveness)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = stores.slice();
    if (q) {
      list = list.filter(s => [s.storeName, s.storeId, s.city, s.phoneNumber, s.email, s.managerName].some(f => (f || '').toString().toLowerCase().includes(q)));
    }

    // sort
    list.sort((a, b) => {
      const A = (a[sortBy.key] || '').toString().toLowerCase();
      const B = (b[sortBy.key] || '').toString().toLowerCase();
      if (A < B) return sortBy.dir === 'asc' ? -1 : 1;
      if (A > B) return sortBy.dir === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  }, [stores, query, sortBy]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [totalPages]);

  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  function changeSort(key) {
    setSortBy(prev => prev.key === key ? { ...prev, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });
  }

  function onLogoChange(e) {
    const f = e.target.files && e.target.files[0];
    setForm(prev => ({ ...prev, logo: f || prev.logo }));
    if (f) setPreviewLogo(URL.createObjectURL(f));
  }

  return (
    <div className={`min-h-screen p-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <div className={`rounded-xl shadow-md overflow-hidden ${darkMode ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-800'}`}>

          {/* Header */}
          <div className="p-6 max-h-[80vh] overflow-y-auto flex justify-between items-center border-b" style={{ borderColor: darkMode ? '#374151' : '#EDF2F7' }}>
            <h2 className="text-2xl font-semibold">Store List</h2>
            <div className="flex items-center space-x-3">
              <div className="flex space-x-2">
                <button onClick={() => { navigator.clipboard.writeText(JSON.stringify(filtered)); alert('Copied'); }} className="px-3 py-1.5 border rounded-md text-sm">Copy</button>
                <button onClick={() => alert('Excel export placeholder')} className="px-3 py-1.5 border rounded-md text-sm">Excel</button>
                <button onClick={() => alert('PDF export placeholder')} className="px-3 py-1.5 border rounded-md text-sm">PDF</button>
                <button onClick={() => window.print()} className="px-3 py-1.5 border rounded-md text-sm">Print</button>
              </div>
              <button onClick={openAddModal} className="px-5 py-2 rounded-md text-white font-medium" style={{ backgroundColor: '#EA4545' }}>New</button>
            </div>
          </div>

          {/* Search / Filters */}
          <div className="p-4 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex items-center gap-3">
              <input value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Search by name, id, city, phone or manager" className="px-3 py-2 rounded-md border w-72" />
              <select className="px-3 py-2 border rounded-md" onChange={e => setPageSize(Number(e.target.value))} value={pageSize}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-500">Showing <strong>{(page - 1) * pageSize + 1}</strong> to <strong>{Math.min(page * pageSize, total)}</strong> of <strong>{total}</strong> entries</div>
              <div className="flex gap-2">
                <button className="px-3 py-1 border rounded-md" onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</button>
                <div className="px-3 py-1 border rounded-md bg-red-600 text-white">{page}</div>
                <button className="px-3 py-1 border rounded-md" onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className={`sticky top-0 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} z-10`}> 
                <tr className="text-left text-xs uppercase text-gray-500">
                  <th className="px-4 py-3 cursor-pointer" onClick={() => changeSort('sn')}>SN</th>
                  <th className="px-4 py-3 cursor-pointer" onClick={() => changeSort('storeId')}>Store ID</th>
                  <th className="px-4 py-3 cursor-pointer" onClick={() => changeSort('storeName')}>Store Name</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">State</th>
                  <th className="px-4 py-3">Zip</th>
                  <th className="px-4 py-3">Country</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Manager</th>
                  <th className="px-4 py-3">Timing</th>
                  <th className="px-4 py-3">Radius</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={15} className="p-6 text-center">Loading...</td></tr>
                )}
                {!loading && visible.length === 0 && (
                  <tr><td colSpan={15} className="p-6 text-center text-gray-500">No stores found.</td></tr>
                )}
                {!loading && visible.map((s, idx) => (
                  <tr key={s._id || s.storeId} className={`border-b hover:bg-gray-50 transition`}> 
                    <td className="px-4 py-3">{(page - 1) * pageSize + idx + 1}</td>
                    <td className="px-4 py-3">{s.storeId}</td>
                    <td className="px-4 py-3 font-medium flex items-center gap-3">
                      {s.logoUrl ? <img src={s.logoUrl} alt="logo" className="h-8 w-8 rounded-md object-cover" /> : <div className="h-8 w-8 rounded-md bg-gray-200 flex items-center justify-center text-xs">S</div>}
                      <div>
                        <div>{s.storeName}</div>
                        <div className="text-xs text-gray-400">Created: {new Date(s.createdAt || s._createdAt || Date.now()).toLocaleDateString()}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{s.address}</td>
                    <td className="px-4 py-3">{s.city}</td>
                    <td className="px-4 py-3">{s.state}</td>
                    <td className="px-4 py-3">{s.zipCode}</td>
                    <td className="px-4 py-3">{s.country}</td>
                    <td className="px-4 py-3">{s.phoneNumber}</td>
                    <td className="px-4 py-3 truncate max-w-xs">{s.email}</td>
                    <td className="px-4 py-3">{s.managerName}</td>
                    <td className="px-4 py-3">{s.openTime || '--'} - {s.closeTime || '--'}</td>
                    <td className="px-4 py-3">{s.radiusKm ?? '--'} km</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${s.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{s.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button title="View" onClick={() => navigate(`/store/${s._id || s.storeId}`)} className="p-2 rounded-md border">View</button>
                        <button title="Edit" onClick={() => openEditModal(s)} className="p-2 rounded-md border">Edit</button>
                        <button title="Toggle" onClick={() => toggleStatus(s)} className="p-2 rounded-md border">Toggle</button>
                        <button title="Delete" onClick={() => removeStore(s._id || s.storeId)} className="p-2 rounded-md border text-red-600">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Modal: Add / Edit Store */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <form onSubmit={saveStore} className={`bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 ${darkMode ? 'bg-gray-800 text-gray-200' : ''}`}>
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold">{editingStore ? 'Edit Store' : 'Add Store'}</h3>
                <button type="button" onClick={closeModal} className="text-gray-500">Close</button>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4 max-h-[80vh] overflow-y-scroll ">
                <div>
                  <label className="text-sm">Store ID</label>
                  <input value={form.storeId} onChange={e => setForm(f => ({ ...f, storeId: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">Store Name</label>
                  <input required value={form.storeName} onChange={e => setForm(f => ({ ...f, storeName: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div>
                  <label className="text-sm">Address</label>
                  <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">City</label>
                  <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div>
                  <label className="text-sm">State</label>
                  <input value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">Zip Code</label>
                  <input value={form.zipCode} onChange={e => setForm(f => ({ ...f, zipCode: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div>
                  <label className="text-sm">Country</label>
                  <input value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">Phone</label>
                  <input value={form.phoneNumber} onChange={e => setForm(f => ({ ...f, phoneNumber: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div>
                  <label className="text-sm">Email</label>
                  <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">Manager Name</label>
                  <input value={form.managerName} onChange={e => setForm(f => ({ ...f, managerName: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div>
                  <label className="text-sm">Manager Phone</label>
                  <input value={form.managerPhone} onChange={e => setForm(f => ({ ...f, managerPhone: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">Open Time</label>
                  <input type="time" value={form.openTime} onChange={e => setForm(f => ({ ...f, openTime: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div>
                  <label className="text-sm">Close Time</label>
                  <input type="time" value={form.closeTime} onChange={e => setForm(f => ({ ...f, closeTime: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>
                <div>
                  <label className="text-sm">Radius (km)</label>
                  <input type="number" min={0} value={form.radiusKm} onChange={e => setForm(f => ({ ...f, radiusKm: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border" />
                </div>

                <div className="col-span-2">
                  <label className="text-sm">Logo</label>
                  <div className="flex items-center gap-3 mt-2">
                    <input type="file" accept="image/*" onChange={onLogoChange} />
                    {previewLogo && <img src={previewLogo} alt="preview" className="h-16 w-16 rounded-md object-cover" />}
                  </div>
                </div>

                <div>
                  <label className="text-sm">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="mt-1 w-full px-3 py-2 rounded-md border">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 border rounded-md">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-md text-white" style={{ backgroundColor: '#EA4545' }}>{editingStore ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
