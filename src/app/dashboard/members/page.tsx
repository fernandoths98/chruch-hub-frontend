'use client';
import { useEffect, useState } from 'react';
import { membersService } from '@/services/api';
import { Member } from '@/types';

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', gender: '',
    dateOfBirth: '', address: '', city: '', status: 'ACTIVE',
    maritalStatus: '', joinDate: '', baptismDate: '',
  });

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await membersService.getAll({ search });
      setMembers(res.data.data || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchMembers(); }, [search]);

  const openAdd = () => {
    setEditing(null);
    setForm({ fullName: '', email: '', phone: '', gender: '', dateOfBirth: '', address: '', city: '', status: 'ACTIVE', maritalStatus: '', joinDate: '', baptismDate: '' });
    setShowModal(true);
  };

  const openEdit = (m: Member) => {
    setEditing(m);
    setForm({
      fullName: m.fullName, email: m.email || '', phone: m.phone || '',
      gender: m.gender || '', dateOfBirth: m.dateOfBirth || '',
      address: m.address || '', city: m.city || '', status: m.status,
      maritalStatus: m.maritalStatus || '', joinDate: m.joinDate || '',
      baptismDate: m.baptismDate || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await membersService.update(editing.id, form);
      } else {
        await membersService.create(form);
      }
      setShowModal(false);
      fetchMembers();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Gagal menyimpan');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus jemaat ini?')) return;
    try {
      await membersService.delete(id);
      fetchMembers();
    } catch {}
  };

  const statusBadge = (status: string) => {
    const map: any = { ACTIVE: 'badge-green', INACTIVE: 'badge-red', VISITING: 'badge-yellow', SUSPENDED: 'badge-red' };
    const label: any = { ACTIVE: 'Aktif', INACTIVE: 'Tidak Aktif', VISITING: 'Tamu', SUSPENDED: 'Ditangguhkan' };
    return <span className={`badge ${map[status] || 'badge-blue'}`}>{label[status] || status}</span>;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1E293B' }}>👥 Data Jemaat</h1>
          <p style={{ color: '#64748B', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {members.length} jemaat terdaftar
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => membersService.export().then(res => {
            const url = window.URL.createObjectURL(res.data);
            const a = document.createElement('a'); a.href = url; a.download = 'jemaat.xlsx'; a.click();
          })}>
            📥 Export
          </button>
          <button className="btn-primary" onClick={openAdd}>+ Tambah Jemaat</button>
        </div>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: '1rem', padding: '0.875rem 1rem' }}>
        <input
          className="input"
          placeholder="🔍 Cari nama, email, telepon..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: '360px' }}
        />
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Telepon</th>
                <th>Kota</th>
                <th>Status</th>
                <th>Bergabung</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>Loading...</td></tr>
              ) : members.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>
                  Belum ada data jemaat
                </td></tr>
              ) : members.map(m => (
                <tr key={m.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '32px', height: '32px', borderRadius: '50%',
                        background: '#EEF2FF', color: '#4F46E5',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: '600', fontSize: '0.875rem',
                      }}>{m.fullName[0]}</div>
                      <span style={{ fontWeight: '500' }}>{m.fullName}</span>
                    </div>
                  </td>
                  <td style={{ color: '#64748B' }}>{m.email || '-'}</td>
                  <td style={{ color: '#64748B' }}>{m.phone || '-'}</td>
                  <td style={{ color: '#64748B' }}>{m.city || '-'}</td>
                  <td>{statusBadge(m.status)}</td>
                  <td style={{ color: '#64748B' }}>{m.joinDate ? new Date(m.joinDate).toLocaleDateString('id-ID') : '-'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-secondary" style={{ padding: '0.25rem 0.625rem', fontSize: '0.8125rem' }} onClick={() => openEdit(m)}>Edit</button>
                      <button onClick={() => handleDelete(m.id)} style={{ padding: '0.25rem 0.625rem', fontSize: '0.8125rem', background: '#FEE2E2', color: '#DC2626', border: '1px solid #FCA5A5', borderRadius: '6px', cursor: 'pointer' }}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>
                {editing ? 'Edit Jemaat' : 'Tambah Jemaat'}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ border: 'none', background: 'none', fontSize: '1.25rem', cursor: 'pointer', color: '#64748B' }}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                {[
                  { key: 'fullName', label: 'Nama Lengkap *', type: 'text', required: true },
                  { key: 'email', label: 'Email', type: 'email', required: false },
                  { key: 'phone', label: 'Telepon', type: 'text', required: false },
                  { key: 'dateOfBirth', label: 'Tanggal Lahir', type: 'date', required: false },
                  { key: 'address', label: 'Alamat', type: 'text', required: false },
                  { key: 'city', label: 'Kota', type: 'text', required: false },
                  { key: 'joinDate', label: 'Tanggal Bergabung', type: 'date', required: false },
                  { key: 'baptismDate', label: 'Tanggal Baptis', type: 'date', required: false },
                ].map(f => (
                  <div key={f.key} style={{ gridColumn: f.key === 'fullName' || f.key === 'address' ? 'span 2' : 'span 1' }}>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>{f.label}</label>
                    <input className="input" type={f.type} required={f.required} value={(form as any)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                  </div>
                ))}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Gender</label>
                  <select className="input" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                    <option value="">Pilih</option>
                    <option value="MALE">Laki-laki</option>
                    <option value="FEMALE">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Status</label>
                  <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    <option value="ACTIVE">Aktif</option>
                    <option value="INACTIVE">Tidak Aktif</option>
                    <option value="VISITING">Tamu</option>
                    <option value="SUSPENDED">Ditangguhkan</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
                <button type="submit" className="btn-primary">{editing ? 'Simpan Perubahan' : 'Tambah Jemaat'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
