'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Edit, Trash2, Plus, X, Save } from 'lucide-react';

interface Booking {
  _id: string;
  charterType: string;
  location: string;
  duration: string;
  date: string;
  numberOfPassengers: number;
  budget: string;
  createdAt: string;
}

interface Yacht {
  _id: string;
  id: string;
  name: string;
  location: string;
  price: string;
  image: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [yachts, setYachts] = useState<Yacht[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Booking editing state
  const [editingBooking, setEditingBooking] = useState<string | null>(null);
  const [bookingFormData, setBookingFormData] = useState<Partial<Booking>>({});

  // Yacht editing/adding state
  const [editingYacht, setEditingYacht] = useState<string | null>(null);
  const [showYachtForm, setShowYachtForm] = useState(false);
  const [yachtFormData, setYachtFormData] = useState<Partial<Yacht>>({});

  useEffect(() => {
    const storedToken = localStorage.getItem('adminToken');
    if (!storedToken) {
      router.push('/admin/login');
      return;
    }
    setToken(storedToken);
    verifyToken(storedToken);
  }, [router]);

  const verifyToken = async (tokenToVerify: string) => {
    try {
      const response = await fetch('/api/admin/verify', {
        headers: {
          Authorization: `Bearer ${tokenToVerify}`,
        },
      });

      if (!response.ok) {
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
        return;
      }

      await fetchData(tokenToVerify);
    } catch (error) {
      console.error('Token verification error:', error);
      localStorage.removeItem('adminToken');
      router.push('/admin/login');
    }
  };

  const fetchData = async (authToken: string) => {
    try {
      setLoading(true);
      const [bookingsRes, yachtsRes] = await Promise.all([
        fetch('/api/admin/bookings', {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }),
        fetch('/api/yachts'),
      ]);

      if (!bookingsRes.ok) {
        throw new Error('Failed to fetch bookings');
      }

      const bookingsData = await bookingsRes.json();
      const yachtsData = await yachtsRes.json();

      setBookings(bookingsData.bookings || []);
      setYachts(yachtsData.yachts || []);
    } catch (error: any) {
      setError(error.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  // Booking handlers
  const handleEditBooking = (booking: Booking) => {
    setEditingBooking(booking._id);
    setBookingFormData({
      charterType: booking.charterType,
      location: booking.location,
      duration: booking.duration,
      date: booking.date,
      numberOfPassengers: booking.numberOfPassengers,
      budget: booking.budget,
    });
  };

  const handleSaveBooking = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingFormData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to update booking');
      }

      await fetchData(token!);
      setEditingBooking(null);
      setBookingFormData({});
    } catch (error: any) {
      alert(error.message || 'Failed to update booking');
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/bookings/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete booking');
      }

      await fetchData(token!);
    } catch (error: any) {
      alert(error.message || 'Failed to delete booking');
    }
  };

  // Yacht handlers
  const handleEditYacht = (yacht: Yacht) => {
    setEditingYacht(yacht._id);
    setYachtFormData({
      id: yacht.id,
      name: yacht.name,
      location: yacht.location,
      price: yacht.price,
      image: yacht.image,
    });
  };

  const handleSaveYacht = async (id?: string) => {
    try {
      if (id) {
        // Update existing yacht
        const response = await fetch(`/api/yachts/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(yachtFormData),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || 'Failed to update yacht');
        }
      } else {
        // Create new yacht
        const response = await fetch('/api/yachts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(yachtFormData),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || 'Failed to create yacht');
        }
      }

      await fetchData(token!);
      setEditingYacht(null);
      setShowYachtForm(false);
      setYachtFormData({});
    } catch (error: any) {
      alert(error.message || 'Failed to save yacht');
    }
  };

  const handleDeleteYacht = async (id: string) => {
    if (!confirm('Are you sure you want to delete this yacht?')) {
      return;
    }

    try {
      const response = await fetch(`/api/yachts/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete yacht');
      }

      await fetchData(token!);
    } catch (error: any) {
      alert(error.message || 'Failed to delete yacht');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B89352] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#000033]">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking History Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#000033]">Booking History</h2>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {bookings.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No bookings found</p>
              ) : (
                bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {editingBooking === booking._id ? (
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Charter Type</label>
                          <select
                            value={bookingFormData.charterType || ''}
                            onChange={(e) =>
                              setBookingFormData({ ...bookingFormData, charterType: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          >
                            <option value="day">Day Charter</option>
                            <option value="multi">Multi-Day</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Location</label>
                          <input
                            type="text"
                            value={bookingFormData.location || ''}
                            onChange={(e) =>
                              setBookingFormData({ ...bookingFormData, location: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Duration</label>
                          <input
                            type="text"
                            value={bookingFormData.duration || ''}
                            onChange={(e) =>
                              setBookingFormData({ ...bookingFormData, duration: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Date</label>
                          <input
                            type="date"
                            value={bookingFormData.date || ''}
                            onChange={(e) =>
                              setBookingFormData({ ...bookingFormData, date: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Passengers</label>
                          <input
                            type="number"
                            value={bookingFormData.numberOfPassengers || ''}
                            onChange={(e) =>
                              setBookingFormData({
                                ...bookingFormData,
                                numberOfPassengers: parseInt(e.target.value),
                              })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Budget</label>
                          <input
                            type="text"
                            value={bookingFormData.budget || ''}
                            onChange={(e) =>
                              setBookingFormData({ ...bookingFormData, budget: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveBooking(booking._id)}
                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => {
                              setEditingBooking(null);
                              setBookingFormData({});
                            }}
                            className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="font-medium">Type:</span> {booking.charterType}
                          </div>
                          <div>
                            <span className="font-medium">Location:</span> {booking.location}
                          </div>
                          <div>
                            <span className="font-medium">Duration:</span> {booking.duration}
                          </div>
                          <div>
                            <span className="font-medium">Date:</span> {booking.date}
                          </div>
                          <div>
                            <span className="font-medium">Passengers:</span> {booking.numberOfPassengers}
                          </div>
                          <div>
                            <span className="font-medium">Budget:</span> {booking.budget}
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => handleEditBooking(booking)}
                            className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1.5 rounded text-sm hover:bg-blue-700"
                          >
                            <Edit size={14} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBooking(booking._id)}
                            className="flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded text-sm hover:bg-red-700"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Add Ships / Yachts Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#000033]">Add Ships / Yachts</h2>
              <button
                onClick={() => {
                  setShowYachtForm(true);
                  setEditingYacht(null);
                  setYachtFormData({});
                }}
                className="flex items-center gap-2 bg-[#B89352] text-white px-4 py-2 rounded hover:bg-[#A68242]"
              >
                <Plus size={18} />
                Add New
              </button>
            </div>

            {(showYachtForm || editingYacht) && (
              <div className="mb-6 border border-gray-200 rounded-lg p-4 bg-gray-50">
                <h3 className="font-semibold mb-4">
                  {editingYacht ? 'Edit Yacht' : 'Add New Yacht'}
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Yacht ID</label>
                    <input
                      type="text"
                      value={yachtFormData.id || ''}
                      onChange={(e) => setYachtFormData({ ...yachtFormData, id: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                      disabled={!!editingYacht}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Name</label>
                    <input
                      type="text"
                      value={yachtFormData.name || ''}
                      onChange={(e) => setYachtFormData({ ...yachtFormData, name: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Location</label>
                    <input
                      type="text"
                      value={yachtFormData.location || ''}
                      onChange={(e) =>
                        setYachtFormData({ ...yachtFormData, location: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Price</label>
                    <input
                      type="text"
                      value={yachtFormData.price || ''}
                      onChange={(e) => setYachtFormData({ ...yachtFormData, price: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                      placeholder="$15,500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Image URL</label>
                    <input
                      type="text"
                      value={yachtFormData.image || ''}
                      onChange={(e) => setYachtFormData({ ...yachtFormData, image: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSaveYacht(editingYacht || undefined)}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      <Save size={16} />
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setShowYachtForm(false);
                        setEditingYacht(null);
                        setYachtFormData({});
                      }}
                      className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {yachts.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No yachts found</p>
              ) : (
                yachts.map((yacht) => (
                  <div
                    key={yacht._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {editingYacht === yacht._id ? (
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Yacht ID</label>
                          <input
                            type="text"
                            value={yachtFormData.id || ''}
                            disabled
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 bg-gray-100"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Name</label>
                          <input
                            type="text"
                            value={yachtFormData.name || ''}
                            onChange={(e) =>
                              setYachtFormData({ ...yachtFormData, name: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Location</label>
                          <input
                            type="text"
                            value={yachtFormData.location || ''}
                            onChange={(e) =>
                              setYachtFormData({ ...yachtFormData, location: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Price</label>
                          <input
                            type="text"
                            value={yachtFormData.price || ''}
                            onChange={(e) =>
                              setYachtFormData({ ...yachtFormData, price: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Image URL</label>
                          <input
                            type="text"
                            value={yachtFormData.image || ''}
                            onChange={(e) =>
                              setYachtFormData({ ...yachtFormData, image: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveYacht(yacht._id)}
                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => {
                              setEditingYacht(null);
                              setYachtFormData({});
                            }}
                            className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex gap-4">
                          {yacht.image && (
                            <img
                              src={yacht.image}
                              alt={yacht.name}
                              className="w-24 h-24 object-cover rounded"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80';
                              }}
                            />
                          )}
                          <div className="flex-1">
                            <div className="text-sm text-gray-500 mb-1">ID: {yacht.id}</div>
                            <h3 className="font-bold text-lg text-[#000033] mb-2">{yacht.name}</h3>
                            <div className="text-sm text-gray-600 mb-1">{yacht.location}</div>
                            <div className="text-lg font-bold text-[#B89352]">{yacht.price}</div>
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => handleEditYacht(yacht)}
                            className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1.5 rounded text-sm hover:bg-blue-700"
                          >
                            <Edit size={14} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteYacht(yacht._id)}
                            className="flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded text-sm hover:bg-red-700"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
