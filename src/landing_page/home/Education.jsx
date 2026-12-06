import React from 'react';

function Education() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-6">
          <img
            src="media/education.svg"
            alt="Market education illustration"
            style={{ width: '70%' }}
          />
        </div>
        <div className="col-6">
          <h1 className="mb-3 fs-2">Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            <br /> covering everything from the basics to advanced trading
          </p>
          <a href="/varsity" style={{ textDecoration: 'none' }}>
            Varsity <b>→</b>
          </a>

          <p className="mt-5">
            TradingQ&amp;A, the most active trading and investment community in
            <br /> India for all your market related queries.
          </p>
          <a href="/tradingqna" style={{ textDecoration: 'none' }}>
            TradingQ&amp;A <b>→</b>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
