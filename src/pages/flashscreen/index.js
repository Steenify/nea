import React from 'react';
import Loading from 'components/common/loading';
import './style.scss';
import { storeData, getData } from 'utils';
import { Redirect } from 'react-router-dom';
import { connect } from 'react-redux';
import { updateUserInfo, authenticateTokenAction } from 'store/actions';
import { authenticateTokenService } from 'services';

class FlashScreen extends React.Component {
  state = {
    redirectLink: '',
  };

  async componentDidMount() {
    const { updateUserInfoAction } = this.props;
    const url_string = window.location.href;
    const url = new URL(url_string);
    const token = url.searchParams.get('token') || getData('userId');
    // this.setState({ redirectLink: 'maintaince' });
    // return;
    sessionStorage.removeItem('token');
    if (!token) {
      this.setState({ redirectLink: 'blocked' });
      return;
    }

    try {
      const {
        status,
        data: { data },
      } = await authenticateTokenService(token);
      if (status === 200) {
        updateUserInfoAction(data);
        const { hasFamilyPass, jwtToken } = data;

        storeData('userId', token);
        storeData('token', jwtToken);

        if (url.searchParams.get('redirect')) {
          this.setState({ redirectLink: url.searchParams.get('redirect') });
        } else if (hasFamilyPass === true) {
          this.setState({ redirectLink: 'menu' });
        } else if (hasFamilyPass === false) {
          this.setState({ redirectLink: 'menu' });
        } else {
          this.setState({ redirectLink: 'blocked' });
        }
      } else {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('userId');
        this.setState({ redirectLink: 'blocked' });
      }
    } catch (error) {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('userId');
      this.setState({ redirectLink: 'blocked' });
      console.log(error);
    }
  }

  render() {
    const { redirectLink } = this.state;
    return (
      <div>
        {redirectLink !== '' ? (
          <Redirect to={redirectLink} />
        ) : (
          <div className="app__page home__page">
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
              }}
            >
              <Loading />
            </div>
          </div>
        )}
      </div>
    );
  }
}

const mapStateToProps = ({ global }) => ({
  redirectLink: global.ui.redirectLink,
});
const mapDispatchToProps = {
  updateUserInfoAction: updateUserInfo,
  authenticateTokenAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(FlashScreen);
