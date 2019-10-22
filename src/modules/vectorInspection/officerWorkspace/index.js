import React, {Fragment,Component} from 'react';

import { Link, withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Tables from 'components/ui/tables';
import Footer from 'components/ui/footer';


import './style.scss';

class OfficerWorkspace extends Component {
  render(){
    return(
    <Fragment>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="task" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>My Workspace</h1>
          </div>
          <div className="print-barcode--id filterMainWrapper">
            <div className="row">
              <div className="col-2 col-sm-3">
                <span className="print--title">Print Barcode ID</span>
              </div>
              <div className="col-5 col-sm-9">
                <div className="print--form-control">
                  <input type="text" className="form-control" />
                </div>
                <div className="print--button">
                  <a href="#" className="btn btn-pri">Print</a>
                </div>
              </div>
            </div>
          </div>
          <Tables />
          <Footer />
        </div>
      </div>
    </Fragment>
    )
  }
}

export default OfficerWorkspace;
