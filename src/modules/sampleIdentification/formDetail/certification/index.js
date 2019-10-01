import React, { PureComponent } from 'react';
import './style.scss';

class CertificationTab extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    return (
      <div className="certification">
        <div className="certification__content">
          <div className="certification__title">
            I hereby certify that I have examined the specimen(s) and the
            results of my findings are as indicated in the Analysis section.
          </div>
          <div className="certification__control">
            <div className="workspace__search col-lg-6">
              <div className="form-group showList">
                <label htmlFor="email" className="certification__checkbox">
                  <input
                    type="checkbox"
                    name="email"
                    id="email"
                    className="form-control"
                  />
                  Email:
                </label>
              </div>
              <div className="searchWrapper">
                <select className="form-control">
                  <option value="Failure to identify samples correctly">
                    Failure to identify samples correctly
                  </option>
                  <option value="No lapses observed">No lapses observed</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default CertificationTab;
