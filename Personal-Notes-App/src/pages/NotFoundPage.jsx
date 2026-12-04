import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <p className="eyebrow">PAGE NOT FOUND</p>

        <h2>Halaman tidak ditemukan</h2>

        <p>
          Sepertinya halaman yang kamu cari tidak tersedia atau
          alamatnya salah.
        </p>

        <Link to="/" className="primary-button">
          Kembali ke halaman utama
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;