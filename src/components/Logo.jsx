import React from 'react'

function Logo({width = '100px'}) {
  return (
        <img
            src="/logo.svg"
            alt="Logo"
            style={{ width }}
        />
    );
}

export default Logo