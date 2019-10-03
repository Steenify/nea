import React from 'react';
import { common } from 'assets';
import { withRouter } from 'react-router-dom';
import { storeData } from 'utils';

import './style.scss';

const Login = () => {
  const handleLogin = event => {
    event.preventDefault();
    const token = event.target.getAttribute('token');
    const dataRole = event.target.getAttribute('data-role');
    console.log('TCL: Login -> dataRole', dataRole);
    storeData('token', token);
  };
  return (
    <div className="loginBG">
      <div className="container">
        <div className="row">
          <div className="col-md-8 offset-md-2 col-lg-6 offset-lg-3 col-xl-4 offset-xl-4">
            <div className="loginWrapper">
              <div className="row">
                <div className="col-md-12 neaLogo">
                  <img src={common.logo} alt="logo" />
                </div>
              </div>
              <div className="row">
                <div className="col-md-12 paddingTop10 paddingBottom10 bold-font">
                  <h3>Login to VCS2</h3>
                </div>
              </div>
              <form>
                <div className="row">
                  <div className="col-md-12 paddingTop20">
                    <button
                      onClick={handleLogin}
                      token="Admin"
                      data-role="Admin"
                      type="button"
                      className="btn btn-pri mb-3"
                    >
                      Sign in Supper Admin
                    </button>
                    <button
                      onClick={handleLogin}
                      token="2Analist"
                      data-role="Analist"
                      type="button"
                      className="btn btn-pri mb-3"
                    >
                      Sign in EHI Analist
                    </button>
                    <button
                      onClick={handleLogin}
                      token="EHI Admin"
                      data-role="EHI Admin"
                      type="button"
                      className="btn btn-pri mb-3"
                    >
                      Sign in EHI Admin
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withRouter(Login);
