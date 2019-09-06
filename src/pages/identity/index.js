/* eslint-disable react/jsx-fragments */
import React, { Fragment } from 'react';
// import { common } from 'assets';
import Header from 'components/layout/header';
import './style.scss';

const Identity = () => (
  <Fragment>
    <Header />
    <div className="main-content">
      {'this is Identity page'}
    </div>
  </Fragment>
);

export default Identity;
