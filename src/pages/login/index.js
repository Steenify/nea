import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { UserRole } from 'constants/index';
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
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token="Admin"
                        data-role={UserRole.Admin}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in Supper Admin
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token="eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.PfjSeVQYW_0hWjvp-Bh3l2NHQ1QipbPuPq27MUgemNsfPMs5awYrwec_b4Iha-18TvffQoF1UwLKGOyUaffrQ7ZLulkjCIrd5-y1vNGpfazrraq8SVDnjDb6TatboaBCDRjvyhkBnrmwVwU6b1an2EQjNq8eWGXOTU3dXD3MCAcXLbFEDTZk6w06lQHuwtsUebwXvX4tB4vc0Y0DbOsaJpOSi-c1fF-cPZ014a9H4e04BlasNb_pWTlC8uf-98mPUylk4P4BwAvVyKvOIck50BR2DKGDuHZarLKbXy70wmO9FZ4imlA-jtdaTuRE7w7ZcoOrHY5rAvr-JMR2tlvzXA.vo-RqIOazFVApw_aFlhGQK60QJDLknoExzI2SQH7w4Q.7Rzu59IC-_DyWdVhqMrknzSnSAYuxZ2VYzjtjsGAhFtcgh-F7np0aIJdXSBTSHrXPq7cSyyzTk9hCXFj6WK8M-dbLU50jqXBQu4NylfBI8wFCb3MN70ENFrs_RuaenrlkoiyFd0-ct9g8iEeAeplWU11uY9wNxY-jvTk9ICkWgyc0aP6548Byj5Weyb6UihFwA9Ggd_JPRMB4qZEpHtMVvwJNhpwyLHL6PrLf24re-ab2AJazbo0f039vZ-AIf3X_W92hr3vkNzoHKM3BqrfY3wtC_9Vxm7cwCp2bHesTxA20jU5ushWzH8kdI05LkZX1UX2sJbtvxhDCp7slklNsWw94oI4T7kXJCGZw2y2L4yS429K4U_GMMCGq5Ff13AqELDOTdHmg910yjFUb_G9kMz3qHq0Sl8Mg69giNTUFaHl3TvsW8bj8PrD2uT4QqyX8WNAOwZF_m048hPCBSinvy8DVtOGTMUFc6K4fF4YFJlPvBtF7CqRNh6v53s1ZTShkQYJEk2gY0sFMg.3nMjX4AqRRtuCKYd9X91Uw"
                        data-role={UserRole.EHI_Analyst}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in EHI Analyst
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token="eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.Wt44f4e1tty-hdA-KTbrBof3Pj38xrdwjjT78ZazovpaTeUM7RLilEI7iEWCT5twAb15Ec0Q9FmAtsaEtXTRBrOlIrkl0NoSaCDifOR0F1HblOkZsmCfyc5sLaAqiYq402eGQgjYfnqT6QttecZP0UHgBrA1ri9cAJuoJoncT2FVFQvKd1Qkvcy_u5R7xUgmxtmeL2OHyli8FiwU-HWsjc4_EJH4OkwL__zi5B0qDwLGjSNrTCkMz1LX8X1vY8tleHCBEPz9P7HPUv0uFAcF88wYdCG_e7UQHkV_UNAMVBFfrxBfbJSgqnD7somBSmQ8djBkah_XKMNU3OgUFhLw0A.8z5NSqx6RuvM-6qD9OzeJ2NCHbCnuM3dXjZa-PZTZcU.-zmjPFP4PKcxXuAgpsHNvQoX6Yho3kZ0ew4eYnB6lM6JHlp-aenS6v9qKtHCsa4DOYy2_m-liZudjQvXMYfeDxoOPgHcvocfteMAfiN3yQ_Of1vagudxIDfCn7XJo5I_DVyZZezoWjF5vdythnV1wpYIb1IvnkXqrVBxMU-dBwKMi97aJQ1MB9aH6-ri0edxtl8suiqZtZ0YCghruZyvg7u1GCdfF_CFe48nYAka8c6tFlr8coNP0rKAP6SgSjnn0YlOUwqKhRSl7WuAlFZmuEpn-UBVyy2kTuIT20jOcRJmh40AZ-ow_n0OpeS3EsX6R1Y1UPf2wAM0wTjpQKmmmJ1dBl9Yf5Z2Cc_rmVn7RIGP_tRvyolgESBqhabtQqyA34grQdZ__4IYvwiw9bLgCP2oRFeDY__NFA7tsSfVn-ZaTsCZV630eet59G6MtCO8Z5cXWnG39fIwJ-zArPjWxJ11ZI3Y2IYE4BYkS7w3AbP6llg0EGJvXidHxPO3YgKduJlApwQ9Ne3_QSE5LSgMj_YHOMfHMwM.Tm8ZILpURk4h0QmKa2YeBw"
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
                        token=""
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
                        token=""
                        data-role={UserRole.Team_Leader}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in Team Leader
                      </button>
                    </div>
                    <div className="">
                      <button
                        onClick={handleLogin}
                        token=""
                        data-role={UserRole.Manager}
                        type="button"
                        className="btn btn-pri mb-3"
                      >
                        Sign in Manager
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
