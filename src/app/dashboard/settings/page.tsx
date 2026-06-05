'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

const authHeader = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('access_token')}`,
});

export default function SettingsPage() {
  const { user, fetchMe } = useAuthStore();
  const [tab, setTab] = useState<'church' | 'profile' | 'password'>('church');

  const [church, setChurch] = useState<any>(null);
  const [churchForm, setChurchForm] = useState({ name: '', email: '', phone: '', address: '', city: '', province: '', description: '', youtubeChannelId: '' });

  const [profileForm, setProfileForm] = useState({ fullName: '', phone: '' });

  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showMsg = (type: 'success' | 'error', text: string) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 3000);
  };

  useEffect(() => {
    fetch(`${API_URL}/settings/church`, { headers: authHeader() })
      .then(r => r.json()).then(d => {
        setChurch(d.data);
        setChurchForm({
          name: d.data?.name || '', email: d.data?.email || '',
          phone: d.data?.phone || '', address: d.data?.address || '',
          city: d.data?.city || '', province: d.data?.province || '',
          description: d.data?.description || '',
          youtubeChannelId: d.data?.youtubeChannelId || '',
        });
      });
    fetch(`${API_URL}/settings/profile`, { headers: authHeader() })
      .then(r => r.json()).then(d => {
        setProfileForm({ fullName: d.data?.fullName || '', phone: d.data?.phone || '' });
      });
  }, []);

  const saveChurch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch(`${API_URL}/settings/church`, {
        method: 'PATCH', headers: authHeader(), body: JSON.stringify(churchForm),
      });
      showMsg('success', 'Data gereja berhasil disimpan');
    } catch { showMsg('error', 'Gagal menyimpan'); }
    setLoading(false);
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch(`${API_URL}/settings/profile`, {
        method: 'PATCH', headers: authHeader(), body: JSON.stringify(profileForm),
      });
      await fetchMe();
      showMsg('success', 'Profil berhasil disimpan');
    } catch { showMsg('error', 'Gagal menyimpan'); }
    setLoading(false);
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showMsg('error', 'Password baru tidak cocok');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      showMsg('error', 'Password minimal 6 karakter');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/settings/change-password`, {
        method: 'POST', headers: authHeader(),
        body: JSON.stringify({ oldPassword: passwordForm.oldPassword, newPassword: passwordForm.newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      showMsg('success', 'Password berhasil diubah');
    } catch (err: any) { showMsg('error', err.message || 'Gagal mengubah password'); }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1E293B' }}>⚙️ Pengaturan</h1>
        <p style={{ color: '#64748B', fontSize: '0.875rem', marginTop: '0.25rem' }}>Kelola data gereja dan profil Anda</p>
      </div>

      {/* Alert */}
      {msg && (
        <div style={{
          padding: '0.875rem 1rem', borderRadius: '8px', marginBottom: '1rem',
          background: msg.type === 'success' ? '#D1FAE5' : '#FEE2E2',
          color: msg.type === 'success' ? '#065F46' : '#991B1B',
          fontWeight: '500', fontSize: '0.875rem',
        }}>
          {msg.type === 'success' ? '✅' : '❌'} {msg.text}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {([
          { key: 'church', label: '⛪ Data Gereja' },
          { key: 'profile', label: '👤 Profil Saya' },
          { key: 'password', label: '🔒 Ubah Password' },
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

      {/* Tab: Data Gereja */}
      {tab === 'church' && (
        <div className="card">
          <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#1E293B', marginBottom: '1.25rem' }}>⛪ Informasi Gereja</h2>
          <form onSubmit={saveChurch}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Nama Gereja *</label>
                <input className="input" required value={churchForm.name} onChange={e => setChurchForm({ ...churchForm, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Email *</label>
                <input className="input" type="email" required value={churchForm.email} onChange={e => setChurchForm({ ...churchForm, email: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Telepon</label>
                <input className="input" value={churchForm.phone} onChange={e => setChurchForm({ ...churchForm, phone: e.target.value })} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Alamat</label>
                <input className="input" value={churchForm.address} onChange={e => setChurchForm({ ...churchForm, address: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Kota</label>
                <input className="input" value={churchForm.city} onChange={e => setChurchForm({ ...churchForm, city: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Provinsi</label>
                <input className="input" value={churchForm.province} onChange={e => setChurchForm({ ...churchForm, province: e.target.value })} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Deskripsi</label>
                <textarea className="input" rows={3} value={churchForm.description} onChange={e => setChurchForm({ ...churchForm, description: e.target.value })} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>🎬 YouTube Channel ID</label>
                <input className="input" placeholder="Contoh: UCUgfjD_YVR3oPndbQ9M9N4w" value={churchForm.youtubeChannelId} onChange={e => setChurchForm({ ...churchForm, youtubeChannelId: e.target.value })} />
                <p style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.375rem' }}>Dapatkan dari YouTube Studio → Settings → Channel → Advanced</p>
              </div>
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Menyimpan...' : '💾 Simpan Data Gereja'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab: Profil */}
      {tab === 'profile' && (
        <div className="card">
          <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#1E293B', marginBottom: '1.25rem' }}>👤 Profil Saya</h2>

          {/* Info read-only */}
          <div style={{ background: '#F8FAFC', borderRadius: '10px', padding: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[
                { label: 'Email', value: user?.email },
                { label: 'Username', value: user?.username },
                { label: 'Role', value: user?.role?.replace('_', ' ') },
              ].map(f => (
                <div key={f.label}>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: '500' }}>{f.label}</div>
                  <div style={{ fontSize: '0.875rem', color: '#1E293B', fontWeight: '500', marginTop: '0.25rem' }}>{f.value || '-'}</div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={saveProfile}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Nama Lengkap *</label>
                <input className="input" required value={profileForm.fullName} onChange={e => setProfileForm({ ...profileForm, fullName: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Nomor Telepon</label>
                <input className="input" value={profileForm.phone} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} />
              </div>
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Menyimpan...' : '💾 Simpan Profil'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab: Password */}
      {tab === 'password' && (
        <div className="card">
          <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#1E293B', marginBottom: '1.25rem' }}>🔒 Ubah Password</h2>
          <form onSubmit={changePassword}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Password Lama *</label>
                <input className="input" type="password" required value={passwordForm.oldPassword} onChange={e => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Password Baru *</label>
                <input className="input" type="password" required minLength={6} value={passwordForm.newPassword} onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>Konfirmasi Password Baru *</label>
                <input className="input" type="password" required value={passwordForm.confirmPassword} onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} />
                {passwordForm.confirmPassword && passwordForm.newPassword !== passwordForm.confirmPassword && (
                  <p style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.375rem' }}>Password tidak cocok</p>
                )}
              </div>
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Mengubah...' : '🔒 Ubah Password'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}