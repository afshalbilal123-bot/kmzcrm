import React, { useState } from 'react';
import {
  Building,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Star,
  Phone,
  User,
  Search,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Hotel } from '../../types';
import { Modal } from '../common/Modal';
import { GoldBadge } from '../common/GoldBadge';

export const HotelList: React.FC = () => {
  const { hotels, addHotel, updateHotel, deleteHotel } = useData();
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    city: 'Makkah' as Hotel['city'],
    starRating: 5 as Hotel['starRating'],
    distanceFromHaramMeters: 50,
    distanceFromLadiesGateMeters: 100,
    contactPerson: '',
    contactPhone: '',
    baseQuadRate: 80000,
    baseDoubleRate: 120000,
    imageUrl: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?w=600&auto=format&fit=crop&q=80',
  });

  const handleOpenAdd = () => {
    setEditingHotel(null);
    setFormData({
      name: '',
      city: 'Makkah',
      starRating: 5,
      distanceFromHaramMeters: 50,
      distanceFromLadiesGateMeters: 100,
      contactPerson: 'Saleh Al-Otaibi',
      contactPhone: '+966 12 500 0000',
      baseQuadRate: 85000,
      baseDoubleRate: 130000,
      imageUrl: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?w=600&auto=format&fit=crop&q=80',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (h: Hotel) => {
    setEditingHotel(h);
    setFormData({
      name: h.name,
      city: h.city,
      starRating: h.starRating,
      distanceFromHaramMeters: h.distanceFromHaramMeters,
      distanceFromLadiesGateMeters: h.distanceFromLadiesGateMeters || 0,
      contactPerson: h.contactPerson,
      contactPhone: h.contactPhone,
      baseQuadRate: h.baseQuadRate,
      baseDoubleRate: h.baseDoubleRate,
      imageUrl: h.imageUrl,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingHotel) {
      updateHotel({ ...editingHotel, ...formData });
    } else {
      addHotel(formData);
    }
    setIsModalOpen(false);
  };

  const filteredHotels = hotels.filter((h) => {
    const matchSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCity = cityFilter === 'all' || h.city === cityFilter;
    return matchSearch && matchCity;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <Building className="w-6 h-6 text-amber-400" />
            Saudi Hotels & Haram Proximity Directory
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Database of contracted 5-Star & 4-Star hotels in Makkah Mukarramah and Madina Munawwarah.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Hotel</span>
        </button>
      </div>

      {/* Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/80" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search hotel name..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-amber-500/20 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex items-center gap-2">
          {['all', 'Makkah', 'Madina', 'Jeddah'].map((c) => (
            <button
              key={c}
              onClick={() => setCityFilter(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                cityFilter === c
                  ? 'bg-amber-500 text-zinc-950 font-bold'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {c === 'all' ? 'All Cities' : c}
            </button>
          ))}
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map((h) => (
          <div
            key={h.id}
            className="rounded-2xl bg-zinc-900 border border-amber-500/20 hover:border-amber-500/50 overflow-hidden shadow-2xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative h-44 bg-zinc-950">
                <img src={h.imageUrl} alt={h.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <GoldBadge variant={h.city === 'Makkah' ? 'gold' : 'emerald'}>
                    {h.city}
                  </GoldBadge>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-amber-300 text-xs font-bold bg-zinc-950/80 px-2 py-0.5 rounded border border-amber-500/30">
                  {Array.from({ length: h.starRating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1">{h.starRating} Star</span>
                </div>
              </div>

              <div className="p-4 space-y-3 text-xs">
                <h3 className="text-base font-bold text-white font-serif">{h.name}</h3>

                <div className="space-y-1 text-zinc-300">
                  <div className="flex items-center gap-1.5 text-amber-300">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {h.distanceFromHaramMeters === 0
                        ? 'Direct Haram Courtyard Access'
                        : `${h.distanceFromHaramMeters}m to Haram`}
                    </span>
                  </div>
                  {h.distanceFromLadiesGateMeters ? (
                    <div className="text-[11px] text-zinc-400 pl-5">
                      {h.distanceFromLadiesGateMeters}m to Ladies Gate (Madina)
                    </div>
                  ) : null}
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-400">Quad Base Rate:</span>
                    <span className="font-bold text-amber-300">
                      PKR {h.baseQuadRate.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-400">Double Base Rate:</span>
                    <span className="font-bold text-amber-300">
                      PKR {h.baseDoubleRate.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-zinc-400 space-y-0.5">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3 text-amber-400" /> Manager: {h.contactPerson}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-amber-400" /> {h.contactPhone}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 border-t border-zinc-800 bg-zinc-950/80 flex justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(h)}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 text-amber-300 hover:bg-zinc-700 text-xs font-bold"
              >
                Edit
              </button>
              <button
                onClick={() => deleteHotel(h.id)}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 text-rose-400 hover:bg-rose-500/20 text-xs font-bold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingHotel ? 'Edit Hotel' : 'Add Saudi Hotel'}
        subtitle="Set Haram distance and base room contract rates."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Hotel Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Holy City</label>
              <select
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value as Hotel['city'] })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              >
                <option value="Makkah">Makkah</option>
                <option value="Madina">Madina</option>
                <option value="Jeddah">Jeddah</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Distance to Haram (Meters)
              </label>
              <input
                type="number"
                value={formData.distanceFromHaramMeters}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    distanceFromHaramMeters: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Base Quad Rate (PKR)
              </label>
              <input
                type="number"
                value={formData.baseQuadRate}
                onChange={(e) =>
                  setFormData({ ...formData, baseQuadRate: parseInt(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 text-zinc-950 text-xs font-extrabold hover:bg-amber-400"
            >
              Save Hotel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
