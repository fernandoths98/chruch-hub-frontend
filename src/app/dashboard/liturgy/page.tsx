'use client';
import { useState, useEffect, useRef } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

interface LiturgyItem {
  id: string;
  type: string;
  order: number;
  title?: string;
  description?: string;
  verse?: string;
  duration?: number;
}

interface Liturgy {
  id: string;
  title: string;
  date: string;
  items: LiturgyItem[];
}

const ITEM_TYPES = [
  { value: 'SONG', label: '🎵 Pujian', color: '#7C3AED', bg: '#F5F3FF' },
  { value: 'PRAYER', label: '🙏 Doa', color: '#059669', bg: '#F0FDF4' },
  { value: 'VERSE', label: '📖 Firman', color: '#0284C7', bg: '#E0F2FE' },
  { value: 'SERMON', label: '📢 Khotbah', color: '#DC2626', bg: '#FEF2F2' },
  { value: 'ANNOUNCEMENT', label: '📋 Pengumuman', color: '#D97706', bg: '#FFFBEB' },
];

const getType = (type: string) => ITEM_TYPES.find(t => t.value === type) || ITEM_TYPES[0];

const authHeader = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('access_token')}`,
});

export default function LiturgyPage() {
  const [liturgies, setLiturgies] = useState<Liturgy[]>([]);
  const [selected, setSelected] = useState<Liturgy | null>(null);
  const [loading, setLoading] = useState(true);
  const [showNewModal, setShowNewModal] = useState(false);
  const [showAddItem, setShowAddItem] = useState(false);
  const [newForm, setNewForm] = useState({ title: '', date: new Date().toISOString().slice(0, 10) });
  const [itemForm, setItemForm] = useState({ type: 'SONG', title: '', description: '', verse: '', duration: '' });
  const [editingItem, setEditingItem] = useState<LiturgyItem | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [presenterMode, setPresenterMode] = useState(false);
  const [presenterIdx, setPresenterIdx] = useState(0);

  const fetchLiturgies = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/liturgy`, { headers: authHeader() });
      const data = await res.json();
      setLiturgies(data.data || []);
      if (data.data?.length && !selected) setSelected(data.data[0]);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchLiturgies(); }, []);

  const createLiturgy = async () => {
    try {
      const res = await fetch(`${API_URL}/liturgy`, {
        method: 'POST', headers: authHeader(), body: JSON.stringify(newForm),
      });
      const data = await res.json();
      setLiturgies(prev => [data.data, ...prev]);
      setSelected(data.data);
      setShowNewModal(false);
      setNewForm({ title: '', date: new Date().toISOString().slice(0, 10) });
    } catch {}
  };

  const deleteLiturgy = async (id: string) => {
    if (!confirm('Hapus liturgi ini?')) return;
    await fetch(`${API_URL}/liturgy/${id}`, { method: 'DELETE', headers: authHeader() });
    setLiturgies(prev => prev.filter(l => l.id !== id));
    setSelected(null);
  };

  const addItem = async () => {
    if (!selected) return;
    try {
      const res = await fetch(`${API_URL}/liturgy/${selected.id}/items`, {
        method: 'POST', headers: authHeader(),
        body: JSON.stringify({ ...itemForm, order: selected.items.length }),
      });
      const data = await res.json();
      setSelected(prev => prev ? { ...prev, items: [...prev.items, data.data] } : prev);
      setShowAddItem(false);
      setItemForm({ type: 'SONG', title: '', description: '', verse: '', duration: '' });
    } catch {}
  };

  const updateItem = async () => {
    if (!editingItem) return;
    try {
      const res = await fetch(`${API_URL}/liturgy/items/${editingItem.id}`, {
        method: 'PATCH', headers: authHeader(),
        body: JSON.stringify({ ...itemForm, order: editingItem.order, type: editingItem.type }),
      });
      const data = await res.json();
      setSelected(prev => prev ? {
        ...prev,
        items: prev.items.map(i => i.id === editingItem.id ? data.data : i),
      } : prev);
      setEditingItem(null);
      setShowAddItem(false);
    } catch {}
  };

  const deleteItem = async (itemId: string) => {
    await fetch(`${API_URL}/liturgy/items/${itemId}`, { method: 'DELETE', headers: authHeader() });
    setSelected(prev => prev ? { ...prev, items: prev.items.filter(i => i.id !== itemId) } : prev);
  };

  const handleDragStart = (id: string) => setDragging(id);
  const handleDragOver = (e: React.DragEvent, id: string) => { e.preventDefault(); setDragOver(id); };

  const handleDrop = async (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!dragging || !selected || dragging === targetId) { setDragging(null); setDragOver(null); return; }

    const items = [...selected.items].sort((a, b) => a.order - b.order);
    const fromIdx = items.findIndex(i => i.id === dragging);
    const toIdx = items.findIndex(i => i.id === targetId);
    const reordered = [...items];
    const [moved] = reordered.splice(fromIdx, 1);
    reordered.splice(toIdx, 0, moved);
    const withOrder = reordered.map((item, idx) => ({ ...item, order: idx }));

    setSelected({ ...selected, items: withOrder });
    setDragging(null);
    setDragOver(null);

    await fetch(`${API_URL}/liturgy/${selected.id}/reorder`, {
      method: 'POST', headers: authHeader(),
      body: JSON.stringify({ items: withOrder.map(i => ({ id: i.id, order: i.order })) }),
    });
  };

  const openEdit = (item: LiturgyItem) => {
    setEditingItem(item);
    setItemForm({ type: item.type, title: item.title || '', description: item.description || '', verse: item.verse || '', duration: item.duration?.toString() || '' });
    setShowAddItem(true);
  };

  const openPresenter = () => { setPresenterIdx(0); setPresenterMode(true); };

  const sortedItems = selected ? [...selected.items].sort((a, b) => a.order - b.order) : [];

  return (
    <div style={{ display: 'flex', gap: '1rem', height: 'calc(100vh - 100px)' }}>
      {/* Sidebar - list liturgi */}
      <div style={{ width: '260px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1E293B' }}>📋 Liturgi</h1>
          <button className="btn-primary" style={{ fontSize: '0.8125rem', padding: '0.375rem 0.75rem' }} onClick={() => setShowNewModal(true)}>
            + Buat
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
          {loading ? <p style={{ color: '#94A3B8', textAlign: 'center', padding: '1rem' }}>Loading...</p>
          : liturgies.length === 0 ? <p style={{ color: '#94A3B8', textAlign: 'center', padding: '1rem' }}>Belum ada liturgi</p>
          : liturgies.map(l => (
            <button key={l.id} onClick={() => setSelected(l)} style={{
              padding: '0.625rem 0.75rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: selected?.id === l.id ? '#EEF2FF' : 'white',
              textAlign: 'left', boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              borderLeft: selected?.id === l.id ? '3px solid #4F46E5' : '3px solid transparent',
            }}>
              <div style={{ fontWeight: '600', fontSize: '0.875rem', color: '#1E293B' }}>{l.title}</div>
              <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.25rem' }}>
                {new Date(l.date).toLocaleDateString('id-ID', { dateStyle: 'long' })}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{l.items.length} item</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem', overflow: 'hidden' }}>
        {!selected ? (
          <div className="card" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '3rem' }}>📋</div>
            <p style={{ color: '#64748B', fontWeight: '600' }}>Pilih atau buat liturgi baru</p>
            <button className="btn-primary" onClick={() => setShowNewModal(true)}>+ Buat Liturgi Baru</button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontWeight: '700', color: '#1E293B' }}>{selected.title}</h2>
                <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
                  {new Date(selected.date).toLocaleDateString('id-ID', { dateStyle: 'full' })} • {sortedItems.length} item
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-secondary" style={{ fontSize: '0.8125rem' }} onClick={openPresenter}>📺 Presenter</button>
                <button className="btn-primary" style={{ fontSize: '0.8125rem' }} onClick={() => { setEditingItem(null); setItemForm({ type: 'SONG', title: '', description: '', verse: '', duration: '' }); setShowAddItem(true); }}>
                  + Tambah Item
                </button>
                <button onClick={() => deleteLiturgy(selected.id)} style={{ padding: '0.375rem 0.75rem', background: '#FEE2E2', color: '#DC2626', border: '1px solid #FCA5A5', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  🗑️
                </button>
              </div>
            </div>

            {/* Items - drag & drop */}
            <div className="card" style={{ flex: 1, overflow: 'auto', padding: '1rem' }}>
              {sortedItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#94A3B8' }}>
                  <p style={{ fontSize: '2rem' }}>📋</p>
                  <p style={{ marginTop: '0.75rem' }}>Belum ada item. Klik "+ Tambah Item"</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {sortedItems.map((item, idx) => {
                    const type = getType(item.type);
                    return (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={() => handleDragStart(item.id)}
                        onDragOver={e => handleDragOver(e, item.id)}
                        onDrop={e => handleDrop(e, item.id)}
                        onDragEnd={() => { setDragging(null); setDragOver(null); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.75rem',
                          padding: '0.75rem 1rem', borderRadius: '10px',
                          background: dragOver === item.id ? '#EEF2FF' : 'white',
                          border: `1px solid ${dragOver === item.id ? '#4F46E5' : '#E2E8F0'}`,
                          cursor: 'grab', transition: 'all 0.15s',
                          opacity: dragging === item.id ? 0.5 : 1,
                          boxShadow: dragging === item.id ? '0 4px 12px rgba(0,0,0,0.15)' : '0 1px 3px rgba(0,0,0,0.05)',
                        }}>
                        {/* Drag handle */}
                        <div style={{ color: '#CBD5E1', fontSize: '1.25rem', cursor: 'grab' }}>⋮⋮</div>

                        {/* Number */}
                        <div style={{
                          width: '28px', height: '28px', borderRadius: '50%',
                          background: type.bg, color: type.color,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: '700', fontSize: '0.8125rem', flexShrink: 0,
                        }}>{idx + 1}</div>

                        {/* Type badge */}
                        <span style={{
                          padding: '0.2rem 0.625rem', borderRadius: '20px',
                          background: type.bg, color: type.color,
                          fontSize: '0.75rem', fontWeight: '600', flexShrink: 0,
                        }}>{type.label}</span>

                        {/* Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: '600', color: '#1E293B', fontSize: '0.9375rem' }}>
                            {item.title || type.label}
                          </div>
                          {item.description && (
                            <div style={{ fontSize: '0.8125rem', color: '#64748B', marginTop: '0.125rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {item.description}
                            </div>
                          )}
                          {item.verse && (
                            <div style={{ fontSize: '0.8125rem', color: '#0284C7', marginTop: '0.125rem' }}>📖 {item.verse}</div>
                          )}
                        </div>

                        {/* Duration */}
                        {item.duration && (
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8', flexShrink: 0 }}>⏱ {item.duration} mnt</span>
                        )}

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '0.375rem', flexShrink: 0 }}>
                          <button onClick={() => openEdit(item)} style={{ padding: '0.25rem 0.5rem', background: '#F1F5F9', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8125rem' }}>✏️</button>
                          <button onClick={() => deleteItem(item.id)} style={{ padding: '0.25rem 0.5rem', background: '#FEE2E2', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8125rem' }}>🗑️</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Modal: Buat Liturgi */}
      {showNewModal && (
        <div className="modal-overlay" onClick={() => setShowNewModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Buat Liturgi Baru</h2>
              <button onClick={() => setShowNewModal(false)} style={{ border: 'none', background: 'none', fontSize: '1.25rem', cursor: 'pointer', color: '#64748B' }}>✕</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Judul Ibadah *</label>
                <input className="input" placeholder="Ibadah Minggu, Ibadah Pemuda, dll" value={newForm.title} onChange={e => setNewForm({ ...newForm, title: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Tanggal *</label>
                <input className="input" type="date" value={newForm.date} onChange={e => setNewForm({ ...newForm, date: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setShowNewModal(false)}>Batal</button>
              <button className="btn-primary" onClick={createLiturgy} disabled={!newForm.title}>Buat Liturgi</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Tambah/Edit Item */}
      {showAddItem && (
        <div className="modal-overlay" onClick={() => setShowAddItem(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '480px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>{editingItem ? 'Edit Item' : 'Tambah Item'}</h2>
              <button onClick={() => setShowAddItem(false)} style={{ border: 'none', background: 'none', fontSize: '1.25rem', cursor: 'pointer', color: '#64748B' }}>✕</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Tipe Item</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {ITEM_TYPES.map(t => (
                    <button key={t.value} onClick={() => setItemForm({ ...itemForm, type: t.value })} style={{
                      padding: '0.375rem 0.875rem', borderRadius: '20px', border: 'none', cursor: 'pointer',
                      background: itemForm.type === t.value ? t.color : t.bg,
                      color: itemForm.type === t.value ? 'white' : t.color,
                      fontWeight: '500', fontSize: '0.8125rem',
                    }}>{t.label}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Judul / Nama Lagu</label>
                <input className="input" placeholder="Contoh: Kj. 1 - Haleluya Pujilah" value={itemForm.title} onChange={e => setItemForm({ ...itemForm, title: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Keterangan</label>
                <textarea className="input" rows={3} placeholder="Keterangan tambahan..." value={itemForm.description} onChange={e => setItemForm({ ...itemForm, description: e.target.value })} />
              </div>
              {itemForm.type === 'VERSE' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Ayat Alkitab</label>
                  <input className="input" placeholder="Contoh: Yohanes 3:16" value={itemForm.verse} onChange={e => setItemForm({ ...itemForm, verse: e.target.value })} />
                </div>
              )}
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Durasi (menit)</label>
                <input className="input" type="number" placeholder="5" value={itemForm.duration} onChange={e => setItemForm({ ...itemForm, duration: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setShowAddItem(false)}>Batal</button>
              <button className="btn-primary" onClick={editingItem ? updateItem : addItem}>
                {editingItem ? 'Simpan' : 'Tambah'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Presenter Mode */}
      {presenterMode && sortedItems.length > 0 && (
        <div style={{
          position: 'fixed', inset: 0, background: '#000', zIndex: 200,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '2rem',
        }}>
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
            <span style={{ color: '#64748B', fontSize: '0.875rem', alignSelf: 'center' }}>
              {presenterIdx + 1} / {sortedItems.length}
            </span>
            <button onClick={() => setPresenterMode(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>✕ Tutup</button>
          </div>

          {/* Progress bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'rgba(255,255,255,0.1)' }}>
            <div style={{ height: '100%', background: '#4F46E5', width: `${((presenterIdx + 1) / sortedItems.length) * 100}%`, transition: 'width 0.3s' }} />
          </div>

          {(() => {
            const item = sortedItems[presenterIdx];
            const type = getType(item.type);
            return (
              <div style={{ textAlign: 'center', maxWidth: '800px' }}>
                <div style={{ fontSize: '1rem', color: '#64748B', marginBottom: '1rem' }}>{selected?.title}</div>
                <span style={{ padding: '0.375rem 1rem', borderRadius: '20px', background: type.bg, color: type.color, fontWeight: '600', fontSize: '0.875rem' }}>
                  {type.label}
                </span>
                <h1 style={{ fontSize: '3rem', fontWeight: '700', color: 'white', margin: '1.5rem 0', lineHeight: 1.3 }}>
                  {item.title || type.label}
                </h1>
                {item.description && (
                  <p style={{ fontSize: '1.5rem', color: '#94A3B8', lineHeight: 1.6 }}>{item.description}</p>
                )}
                {item.verse && (
                  <p style={{ fontSize: '1.25rem', color: '#60A5FA', marginTop: '1rem' }}>📖 {item.verse}</p>
                )}
                {item.duration && (
                  <p style={{ fontSize: '1rem', color: '#64748B', marginTop: '0.75rem' }}>⏱ {item.duration} menit</p>
                )}
              </div>
            );
          })()}

          {/* Navigation */}
          <div style={{ position: 'absolute', bottom: '2rem', display: 'flex', gap: '1rem' }}>
            <button onClick={() => setPresenterIdx(Math.max(0, presenterIdx - 1))}
              disabled={presenterIdx === 0}
              style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', opacity: presenterIdx === 0 ? 0.4 : 1 }}>
              ← Sebelumnya
            </button>
            <button onClick={() => setPresenterIdx(Math.min(sortedItems.length - 1, presenterIdx + 1))}
              disabled={presenterIdx === sortedItems.length - 1}
              style={{ background: '#4F46E5', border: 'none', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', opacity: presenterIdx === sortedItems.length - 1 ? 0.4 : 1 }}>
              Berikutnya →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}