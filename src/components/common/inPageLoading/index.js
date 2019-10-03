/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React from 'react';

const InPageLoading = () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 300,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="lds-ripple">
          <div />
          <div />
        </div>
        <span>Loading</span>
      </div>
    </div>
  );
};
export default InPageLoading;
