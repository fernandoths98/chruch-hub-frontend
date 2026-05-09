'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [registerForm, setRegisterForm] = useState({
    fullName: '', email: '', username: '', password: '',
    churchName: '', churchSubdomain: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Login gagal. Periksa email dan password.');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const { authService } = await import('@/services/api');
      await authService.register(registerForm);
      setTab('login');
      setError('');
      alert('Registrasi berhasil! Silakan login.');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Registrasi gagal.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '60px', height: '60px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 0.75rem',
            fontSize: '1.75rem',
          }}>⛪</div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1E293B' }}>
            Church Management
          </h1>
          <p style={{ color: '#64748B', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Platform Manajemen Gereja Terpadu
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          background: '#F1F5F9',
          borderRadius: '10px',
          padding: '4px',
          marginBottom: '1.5rem',
        }}>
          {(['login', 'register'] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(''); }}
              style={{
                flex: 1,
                padding: '0.5rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '0.875rem',
                background: tab === t ? 'white' : 'transparent',
                color: tab === t ? '#4F46E5' : '#64748B',
                boxShadow: tab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.2s',
              }}
            >
              {t === 'login' ? 'Login' : 'Daftar Gereja'}
            </button>
          ))}
        </div>

        {error && (
          <div style={{
            background: '#FEE2E2', color: '#991B1B',
            padding: '0.75rem', borderRadius: '8px',
            fontSize: '0.875rem', marginBottom: '1rem',
          }}>{error}</div>
        )}

        {tab === 'login' ? (
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Email
              </label>
              <input
                className="input"
                type="email"
                placeholder="admin@gereja.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Password
              </label>
              <input
                className="input"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '0.9375rem',
                fontWeight: '600',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading ? 'Masuk...' : 'Masuk'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            {[
              { key: 'fullName', label: 'Nama Lengkap', placeholder: 'John Doe', type: 'text' },
              { key: 'email', label: 'Email', placeholder: 'admin@gereja.com', type: 'email' },
              { key: 'username', label: 'Username', placeholder: 'johndoe', type: 'text' },
              { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password' },
              { key: 'churchName', label: 'Nama Gereja', placeholder: 'Gereja Sion Jakarta', type: 'text' },
              { key: 'churchSubdomain', label: 'Subdomain', placeholder: 'gereja-sion', type: 'text' },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: '0.875rem' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: '500', color: '#374151', marginBottom: '0.375rem' }}>
                  {field.label}
                </label>
                <input
                  className="input"
                  type={field.type}
                  placeholder={field.placeholder}
                  value={(registerForm as any)[field.key]}
                  onChange={e => setRegisterForm({ ...registerForm, [field.key]: e.target.value })}
                  required
                />
              </div>
            ))}
            <button
              type="submit"
              style={{
                width: '100%',
                marginTop: '0.5rem',
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '0.9375rem',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Daftarkan Gereja
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
