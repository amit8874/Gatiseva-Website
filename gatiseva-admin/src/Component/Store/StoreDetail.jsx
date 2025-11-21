import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export default function StoreDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStore();
  }, [id]);

  async function fetchStore() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/stores/${id}`);
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setStore(data.data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;
  if (!store) return <div className="p-6">Store not found</div>;

  return (
    <div className={`min-h-screen p-6 ${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-4xl mx-auto">
        <div className={`rounded-xl shadow-md overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Store Details</h2>
            <button onClick={() => navigate('/store')} className="px-4 py-2 border rounded-md">Back to Stores</button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Basic Information</h3>
                <div className="space-y-3">
                  <div><strong>Store ID:</strong> {store.storeId}</div>
                  <div><strong>Store Name:</strong> {store.storeName}</div>
                  <div><strong>Address:</strong> {store.address}</div>
                  <div><strong>City:</strong> {store.city}</div>
                  <div><strong>State:</strong> {store.state}</div>
                  <div><strong>Zip Code:</strong> {store.zipCode}</div>
                  <div><strong>Country:</strong> {store.country}</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Contact & Manager</h3>
                <div className="space-y-3">
                  <div><strong>Phone:</strong> {store.phoneNumber}</div>
                  <div><strong>Email:</strong> {store.email}</div>
                  <div><strong>Manager Name:</strong> {store.managerName}</div>
                  <div><strong>Manager Phone:</strong> {store.managerPhone}</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Operations</h3>
                <div className="space-y-3">
                  <div><strong>Open Time:</strong> {store.openTime}</div>
                  <div><strong>Close Time:</strong> {store.closeTime}</div>
                  <div><strong>Radius (km):</strong> {store.radiusKm}</div>
                  <div><strong>Status:</strong> <span className={`px-2 py-1 rounded-full text-xs ${store.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{store.status}</span></div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Logo</h3>
                {store.logo && store.logo.url ? (
                  <img src={store.logo.url} alt="Store Logo" className="h-32 w-32 object-cover rounded-md" />
                ) : (
                  <div className="h-32 w-32 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">No Logo</div>
                )}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">Timestamps</h3>
              <div className="space-y-2">
                <div><strong>Created At:</strong> {new Date(store.createdAt).toLocaleString()}</div>
                <div><strong>Updated At:</strong> {new Date(store.updatedAt).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
