import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import AdminNav from '../../components/AdminNav';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get('/admin/users').then(({ data }) => setUsers(data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-wrapper">
      <AdminNav active="users" />
      <div className="admin-main">
        <div className="admin-topbar">
          <h1 className="admin-page-title">Users ({filtered.length})</h1>
        </div>
        <div style={{ marginBottom: 18 }}>
          <input className="form-input" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 340 }} />
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner"></div></div>
        ) : (
          <div className="admin-section">
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u._id}>
                      <td style={{ color: 'var(--gray-400)', fontSize: 12 }}>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 30, height: 30, background: u.role === 'admin' ? 'var(--black)' : 'var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: u.role === 'admin' ? 'var(--white)' : 'var(--black)', fontWeight: 800, flexShrink: 0 }}>
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <span style={{ fontWeight: 700, fontSize: 13 }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--gray-600)', fontSize: 12 }}>{u.email}</td>
                      <td>
                        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', padding: '3px 10px', background: u.role === 'admin' ? 'var(--black)' : 'var(--gray-100)', color: u.role === 'admin' ? 'var(--white)' : 'var(--gray-600)' }}>
                          {u.role}
                        </span>
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--gray-400)' }}>
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
