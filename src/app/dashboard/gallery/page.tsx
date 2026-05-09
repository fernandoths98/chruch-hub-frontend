'use client';

export default function GalleryPage() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 150px)', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ fontSize: '4rem' }}>🖼️</div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1E293B' }}>Galeri</h1>
      <div style={{ background: '#FEF3C7', color: '#92400E', padding: '0.5rem 1.25rem', borderRadius: '20px', fontWeight: '600', fontSize: '0.875rem' }}>
        🚧 Coming Soon
      </div>
      <p style={{ color: '#64748B', textAlign: 'center', maxWidth: '360px' }}>
        Fitur galeri foto & video sedang dalam pengembangan. Akan segera hadir!
      </p>
    </div>
  );
}