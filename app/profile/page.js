import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';

export default function ProfilePage() {
  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">Manage your account details.</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <span
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--mint))',
            color: '#fff',
            fontWeight: 700,
            fontSize: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          B
        </span>
        <div>
          <h3 style={{ margin: 0 }}>Bhumika</h3>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: 14 }}>
            bhumika@example.com
          </p>
        </div>
      </div>
    </AppShell>
  );
}
