'use client';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

interface User { id: string; fullName: string; email: string; role: string; }
interface Servant { id: string; userId: string; user: User; }
interface Role { id: string; name: string; color: string; }
interface Schedule {
  id: string; servantId: string; serviceId: string; scheduledDate: string;
  status: string; notes?: string;
  servant: { user: { fullName: string; email: string } };
  service: { name: string };
}

const STATUS_MAP: any = {
  SCHEDULED: { label: 'Dijadwalkan', badge: 'badge-blue' },
  CONFIRMED: { label: 'Konfirmasi', badge: 'badge-green' },
  COMPLETED: { label: 'Selesai', badge: 'badge-green' },
  CANCELLED: { label: 'Batal', badge: 'badge-red' },
  NO_SHOW: { label: 'Tidak Hadir', badge: 'badge-red' },
};

const authHeader = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('access_token')}`,
});

export default function ServantsPage() {
  const [tab, setTab] = useState<'servants' | 'schedules' | 'roles'>('servants');
  const [servants, setServants] = useState<Servant[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [showAddServant, setShowAddServant] = useState(false);
  const [showAddRole, setShowAddRole] = useState(false);
  const [showAddSchedule, setShowAddSchedule] = useState(false);

  const [selectedUserId, setSelectedUserId] = useState('');
  const [roleForm, setRoleForm] = useState({ name: '', color: '#4F46E5' });
  const [scheduleForm, setScheduleForm] = useState({
    servantId: '', roleId: '', serviceId: '', scheduledDate: '', notes: '',
  });
  const [services, setServices] = useState<any[]>([]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [s, r, sch, u] = await Promise.all([
        fetch(`${API_URL}/servants`, { headers: authHeader() }).then(r => r.json()),
        fetch(`${API_URL}/servants/roles`, { headers: authHeader() }).then(r => r.json()),
        fetch(`${API_URL}/servants/schedules`, { headers: authHeader() }).then(r => r.json()),
        fetch(`${API_URL}/servants/users`, { headers: authHeader() }).then(r => r.json()),
      ]);
      setServants(s.data || []);
      setRoles(r.data || []);
      setSchedules(sch.data || []);
      setUsers(u.data || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);

  const addServant = async () => {
    if (!selectedUserId) return;
    try {
      await fetch(`${API_URL}/servants`, {
        method: 'POST', headers: authHeader(),
        body: JSON.stringify({ userId: selectedUserId }),
      });
      setShowAddServant(false);
      setSelectedUserId('');
      fetchAll();
    } catch {}
  };

  const removeServant = async (id: string) => {
    if (!confirm('Hapus pelayan ini?')) return;
    await fetch(`${API_URL}/servants/${id}`, { method: 'DELETE', headers: authHeader() });
    fetchAll();
  };

  const addRole = async () => {
    if (!roleForm.name) return;
    await fetch(`${API_URL}/servants/roles`, {
      method: 'POST', headers: authHeader(),
      body: JSON.stringify(roleForm),
    });
    setShowAddRole(false);
    setRoleForm({ name: '', color: '#4F46E5' });
    fetchAll();
  };

  const deleteRole = async (id: string) => {
    if (!confirm('Hapus role ini?')) return;
    await fetch(`${API_URL}/servants/roles/${id}`, { method: 'DELETE', headers: authHeader() });
    fetchAll();
  };

  const addSchedule = async () => {
    if (!scheduleForm.servantId || !scheduleForm.scheduledDate) return;
    await fetch(`${API_URL}/servants/schedules`, {
      method: 'POST', headers: authHeader(),
      body: JSON.stringify(scheduleForm),
    });
    setShowAddSchedule(false);
    setScheduleForm({ servantId: '', roleId: '', serviceId: '', scheduledDate: '', notes: '' });
    fetchAll();
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch(`${API_URL}/servants/schedules/${id}`, {
      method: 'PATCH', headers: authHeader(),
      body: JSON.stringify({ status }),
    });
    fetchAll();
  };

  const deleteSchedule = async (id: string) => {
    if (!confirm('Hapus jadwal ini?')) return;
    await fetch(`${API_URL}/servants/schedules/${id}`, { method: 'DELETE', headers: authHeader() });
    fetchAll();
  };

  const COLORS = ['#4F46E5', '#7C3AED', '#059669', '#DC2626', '#D97706', '#0284C7', '#DB2777'];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1E293B' }}>🙏 Pelayan Gereja</h1>
          <p style={{ color: '#64748B', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {servants.length} pelayan terdaftar
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {tab === 'servants' && <button className="btn-primary" onClick={() => setShowAddServant(true)}>+ Tambah Pelayan</button>}
          {tab === 'roles' && <button className="btn-primary" onClick={() => setShowAddRole(true)}>+ Tambah Role</button>}
          {tab === 'schedules' && <button className="btn-primary" onClick={() => setShowAddSchedule(true)}>+ Buat Jadwal</button>}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {([
          { key: 'servants', label: '👥 Pelayan' },
          { key: 'schedules', label: '📅 Jadwal' },
          { key: 'roles', label: '🏷️ Role' },
        ] as const).map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '0.5rem 1.25rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
            background: tab === t.key ? '#4F46E5' : 'white',
            color: tab === t.key ? 'white' : '#64748B',
            fontWeight: '500', fontSize: '0.875rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}>{t.label}</button>
        ))}
      </div>

      {/* Tab: Pelayan */}
      {tab === 'servants' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Role Sistem</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>Loading...</td></tr>
              ) : servants.length === 0 ? (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>Belum ada pelayan</td></tr>
              ) : servants.map(s => (
                <tr key={s.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#EEF2FF', color: '#4F46E5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                        {s.user.fullName[0]}
                      </div>
                      <span style={{ fontWeight: '500' }}>{s.user.fullName}</span>
                    </div>
                  </td>
                  <td style={{ color: '#64748B' }}>{s.user.email}</td>
                  <td><span className="badge badge-purple">{s.user.role.replace('_', ' ')}</span></td>
                  <td>
                    <button onClick={() => removeServant(s.id)} style={{ padding: '0.25rem 0.625rem', background: '#FEE2E2', color: '#DC2626', border: '1px solid #FCA5A5', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8125rem' }}>
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab: Jadwal */}
      {tab === 'schedules' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Pelayan</th>
                <th>Ibadah</th>
                <th>Tanggal</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>Loading...</td></tr>
              ) : schedules.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>Belum ada jadwal</td></tr>
              ) : schedules.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: '500' }}>{s.servant?.user?.fullName}</td>
                  <td style={{ color: '#64748B' }}>{s.service?.name || '-'}</td>
                  <td style={{ color: '#64748B' }}>{new Date(s.scheduledDate).toLocaleDateString('id-ID', { dateStyle: 'long' })}</td>
                  <td>
                    <select
                      value={s.status}
                      onChange={e => updateStatus(s.id, e.target.value)}
                      style={{ padding: '0.25rem 0.5rem', borderRadius: '6px', border: '1px solid #E2E8F0', fontSize: '0.8125rem', cursor: 'pointer' }}
                    >
                      {Object.entries(STATUS_MAP).map(([k, v]: any) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button onClick={() => deleteSchedule(s.id)} style={{ padding: '0.25rem 0.625rem', background: '#FEE2E2', color: '#DC2626', border: '1px solid #FCA5A5', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8125rem' }}>
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab: Roles */}
      {tab === 'roles' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {roles.map(r => (
            <div key={r.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: r.color }} />
                <span style={{ fontWeight: '600', color: '#1E293B' }}>{r.name}</span>
              </div>
              <button onClick={() => deleteRole(r.id)} style={{ padding: '0.2rem 0.5rem', background: '#FEE2E2', color: '#DC2626', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem' }}>✕</button>
            </div>
          ))}
          {roles.length === 0 && <p style={{ color: '#94A3B8' }}>Belum ada role. Buat role dulu.</p>}
        </div>
      )}

      {/* Modal: Tambah Pelayan */}
      {showAddServant && (
        <div className="modal-overlay" onClick={() => setShowAddServant(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Tambah Pelayan</h2>
              <button onClick={() => setShowAddServant(false)} style={{ border: 'none', background: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Pilih User</label>
              <select className="input" value={selectedUserId} onChange={e => setSelectedUserId(e.target.value)}>
                <option value="">-- Pilih user --</option>
                {users.filter(u => !servants.find(s => s.userId === u.id)).map(u => (
                  <option key={u.id} value={u.id}>{u.fullName} ({u.email})</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setShowAddServant(false)}>Batal</button>
              <button className="btn-primary" onClick={addServant} disabled={!selectedUserId}>Tambah</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Tambah Role */}
      {showAddRole && (
        <div className="modal-overlay" onClick={() => setShowAddRole(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Tambah Role Pelayan</h2>
              <button onClick={() => setShowAddRole(false)} style={{ border: 'none', background: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Nama Role</label>
                <input className="input" placeholder="Worship Leader, Pemain Gitar, dll" value={roleForm.name} onChange={e => setRoleForm({ ...roleForm, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Warna</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {COLORS.map(c => (
                    <button key={c} onClick={() => setRoleForm({ ...roleForm, color: c })} style={{
                      width: '32px', height: '32px', borderRadius: '50%', background: c, border: roleForm.color === c ? '3px solid #1E293B' : '3px solid transparent', cursor: 'pointer',
                    }} />
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setShowAddRole(false)}>Batal</button>
              <button className="btn-primary" onClick={addRole}>Tambah Role</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Buat Jadwal */}
      {showAddSchedule && (
        <div className="modal-overlay" onClick={() => setShowAddSchedule(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Buat Jadwal Pelayan</h2>
              <button onClick={() => setShowAddSchedule(false)} style={{ border: 'none', background: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Pelayan *</label>
                <select className="input" value={scheduleForm.servantId} onChange={e => setScheduleForm({ ...scheduleForm, servantId: e.target.value })}>
                  <option value="">-- Pilih pelayan --</option>
                  {servants.map(s => <option key={s.id} value={s.id}>{s.user.fullName}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Role *</label>
                <select className="input" value={scheduleForm.roleId} onChange={e => setScheduleForm({ ...scheduleForm, roleId: e.target.value })}>
                  <option value="">-- Pilih role --</option>
                  {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Tanggal Ibadah *</label>
                <input className="input" type="date" value={scheduleForm.scheduledDate} onChange={e => setScheduleForm({ ...scheduleForm, scheduledDate: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Catatan</label>
                <textarea className="input" rows={2} value={scheduleForm.notes} onChange={e => setScheduleForm({ ...scheduleForm, notes: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setShowAddSchedule(false)}>Batal</button>
              <button className="btn-primary" onClick={addSchedule}>Buat Jadwal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}