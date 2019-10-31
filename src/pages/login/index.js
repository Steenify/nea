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
                        token="eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.Cfnlaf1avU6QjlRSRAYV9mctWPGxOWw1CCJEHjvYo8cISfDn2kPKA1yjvuinuNVgMxkenf4Y5vkjB3okybyJvlJaV16yBor4EihAPPdFz-B9DcxiAh93VKmE7LkJWaocM6fWTIwfwMT0pq7op1e2n3fP5EvVU-RonhLZjTzorsf3zz1hRzeYTHzBREuu4HY4N78qIpcDAe8qgsulQchevlXuhdZISFiyvQxM6xnTc_tgRYkHred3prVa_YWYCRFqTCnmBscd_O1zdtzfuh5cwDVOBb9eDemSelGKtoEHx3w43AmQhIOmlpNl6tBiXmaWmkslrGD3jT3hW8B-ES66sQ.QIz50sQoyp-io0q2M-fnjZDqIeTtCmio4O_uKc_YQxY.2fjryif2LNRDcxZPyziFhcmLuF547nSDNroxed11xZD4ZMn4pXJg0vSBBDpOnSUmIVJPaXh6Xx7srxFeDH-SzvS4GI__bWLTUxyz8xfPoeARYnzGe0085bKc0wK_r6FEdTdgNl1uxPzsSulP3b71nQsWnubqcrV8syzSJEDHYWGNea7fgudHE392z0deofadxZYJNYxnZmziRZeR94-b-cIygn1rQKM194ja0XfhOYKBkKvy0_VW8_n4BkHhplPjRy-Tmrb-rBCBpm3HPVwroyMJsskYhr20jiNfYPvcuNW2idCNThme39RU-yhNMsb9zBghoDXzi2r0Zu1l572TKW2xi1ERXPwa403ywfaAVvDJ8YtxFWFzugLPMVP_1RCf9sSx3NFPAPYmGFND3RPHa7mYrodPcpoGIMbXbOY_qo1BH8QZuYUgrZ67Hu3f7JtZTnZ4xO9uNX0jHTZESPcs-qNsVj6OvhEWjBHgVG0zTp0CAbZaKYORsz9OK2vNRLfALJjjnbsPEf6kEOT5_ZdMc56z9nEy36DDAQ9cqnsR5qUoW-03F-041VTPBm5XJyHUp81fe7wOM6FOU7rjSy3K_PYXVfowqEqQEIrbc1-YVUSZP173bpJyjmv8NN12-_qVhqdwj5amLP69ydm9Tf4GCQrdIWJMvv7gkuSqIOqNqkQgOxll3nk-UkBz-BVtWNgMvcu02YTvA3oMosPIxxpEHm1l7GYXsZEsG8w2BO7S3PsPIH5RkbwQoEbejUH_Hpj3CWhJTnP0HswiucY1EQC-7Bq3w0fAgpXyigC_Y-NBvmR55FYA40CrY4l9hUPZ9L2uqaCUjaI9Zye1aW40g1TeZ3eKNPbLQe7qZgT6Dzmw4yt8iibfclrfZmndttYvP5brPF1rHbCFlueeDjsjr1Iaz5t_cmISwpMc3n382_A1HueIoU-b2FQuEiRMEqNXDkLjBVO0ImIKndiyjNaapazDMFGTb_Oi5s-wiLh_hTZdCvE07UBKSBNeTPW07-xCcPAr9ucADhUFoFo.wJgK_F_3izWylR3eve67YQ"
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
                        token="eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.YiabDXnii9BlUpk6YsCvNr9v6wfxDxPL40XQ0BCAuoHwgC4Wl7cM3O0Fud8Qzm5xa_-MwgmfxrWsb8rQ5MFnOttnNlPlAs86-Y-XKsy7mf3QQwNwro1fBxfosa7hG-59yJbB4k6_dJHyD4cBgn5sy6auBwYQdqJs4oaUGlFOJqHu3rkCXl8xyxs7XMMBtWyQt4LN0M1J92X_4RNsTm1d01y1AAaTNSZfpMsri_KYS2S6v5tQvNVeC9RIpLQwjHEnzOG_7P6PfXRAOs9M50IDh1v3la8eiczYiilMgjk6j25uTt7EdQ8AMT6jDhKaT6K9s8hsFWBUkoYEAtzo08jxAg.2mW-xmX1j6qCqBTif_RtqLvmWjgCMR_RpBpt2r2yYnA.QQvWjyNOBIt_n1dffyipMGRCzZEag47PYNi34Z6gNIQDFNJN5DYxCPRKVDDbGrx9gMgJReEyFzXr0AIj6aZZ7KzPpGY6snPl1Os4h5YrYfp1mNWNHM-Gom_3B5Y55y1zOZFkqeq10GTDVaOcsDxYoTERliE4UErvADD6uc72UUYQ7goRXonGGKG9OVuiQqrVehGzWRK5O6-7q1jnCRq8AaOAAnGV6HFq_IHnPxtQwSwyqZXiQyy0JZxCTFm99oglkT9PHsUMDX_YwJMGEQ-AxzUj8tvFaCaN2nHeUbVOfIzfRNyZ8EhcY75PD0ldvW10wOdwgJt2HExJwaSny7Phqsucg8hBzueubMxjNqoocQYuX0_fJkdVVJC4hH6lfy6LajubnWXBIccxXrz3xv--e2iG0qkVVwfJ2UdZag85YF4Wu8Yc2LesB2mhcZHei3v_yQdye-mjA0PhmDoLaUczyLSh_Qmf_NEj-0pVactobotoijYscyd2HRDRj7CxDX8Zjm61aGD13qA104ol59xw8s_K0LTDOIfQ31rFlecyhwU7eeSyhMG9zZp2np4Z_bc1iT0ADBuH_UB9F4xKfvwcV1AGHdi44wbjGGsKz8j8ie0cPJ6C03YzMFSOOLlibHpOZQgfrcwRik04Qi0IdE17gyF8NXq1NY9lp4_z026HR5puy7-oBssVbZSnW3pUdIv5TwZwF0S5OoCZti0tFvme-TST7FKKdJxkyyrWh5Zv.MDmBVgEsNXcUKYY0HWkUYQ"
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
