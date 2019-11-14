import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { UserRole, UserRoleToken } from 'constants/index';
import { storeData } from 'utils';
import { common } from 'assets';
import { updateUserRole } from 'store/actions';

import './style.scss';

const Login = ({ history, updateUserRoleAction }) => {
  const handleLogin = event => {
    event.preventDefault();
    const token = event.target.getAttribute('token');
    const dataRole = event.target.getAttribute('data-role');
    storeData('token', token);
    storeData('userRole', dataRole);
    updateUserRoleAction(dataRole);
    if (history) {
      history.push('/dashboard');
    }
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
                    {/* <div className="">
                      <button
                        onClick={handleLogin}
                        token="Admin"
                        data-role={UserRole.Admin}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in Supper Admin
                      </button>
                    </div> */}
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.EHI_Analyst}
                        data-role={UserRole.EHI_Analyst}
                        type="button"
                        className="btn btn-pri mb-3 test"
                      >
                        Sign in EHI Analyst
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.EHI_Admin}
                        data-role={UserRole.EHI_Admin}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in EHI Admin
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.RO_Officer}
                        data-role={UserRole.RO_Officer}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in RO Officer
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.RO_TL}
                        data-role={UserRole.RO_TL}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in RO Team Leader
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.Manager}
                        data-role={UserRole.Manager}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in Manager
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.RCU_Officer}
                        data-role={UserRole.RCU_Officer}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in RCU Officer
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token={UserRoleToken.RCU_TL}
                        data-role={UserRole.RCU_TL}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in RCU TL
                      </button>
                    </div>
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

const mapStateToProps = ({ global }, ownProps) => ({
  ...ownProps,
  userRole: global.ui.userRole,
});

const mapDispatchToProps = {
  updateUserRoleAction: updateUserRole,
};

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  )(Login),
);
