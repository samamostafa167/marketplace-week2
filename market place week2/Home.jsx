import React from 'react';

function Home({ setPage }) {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <header className="auth-header">
          <h2>UniTrade Campus Marketplace</h2>
          <p>Buy, sell, and exchange textbooks, electronics, and study supplies.</p>
        </header>

        <div className="profile-actions">
          <button type="button" className="btn-primary" onClick={() => setPage("items")}>
            Browse Items
          </button>
          <button type="button" className="btn-secondary" onClick={() => setPage("create")}>
            Post New Item
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;