import React from 'react';
import Header from 'components/layout/header';
import Button from 'components/common/button';
import { Link } from 'react-router-dom';
import './style.scss';

class Home extends React.Component {
  componentDidMount() {}

  render() {
    return (
      <div className="app__page home__page">
        <Header />
        <main className="home__content container-fluid">
          <div className="home__title">What would you like to do today?</div>
          <Link to="/booking" title="booking ticket">
            <Button type="main" className="home__btn home__booking">
              BOOK A SLOT
            </Button>
          </Link>
          <Link to="/booking-history" title="booking ticket">
            <Button type="secondary" className="home__btn home__past">
              VIEW PAST BOOKINGS
            </Button>
          </Link>
        </main>
      </div>
    );
  }
}

export default Home;
