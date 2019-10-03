import React from 'react';

// import './style.scss';

const InfoTab = props => {
  const { detail } = props;
  if (!detail) {
    return <div />;
  }
  return (
    <div className="inspection_form_info">
      <p className="tab-pane__title text-bold">FORM 3 ID: 014989</p>
      <div className="card bg-white">
        <div className="card-body">
          <div className="row">
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">RO</label>
                <p className="col-form-label font-weight-bold">Central</p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">
                  Date and Time Collected
                </label>
                <p className="col-form-label font-weight-bold">
                  01/01/2019 13:30
                </p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">
                  Collector's Name (Designation)
                </label>
                <p className="col-form-label font-weight-bold">
                  Ben Wong (Inspector)
                </p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Disease Control</label>
                <p className="col-form-label font-weight-bold">
                  Survey Control
                </p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Address of Premises</label>
                <p className="col-form-label font-weight-bold">
                  Blk 300, Ang Mo Kio <br />
                  Street 10, #10-10, <br /> S123456
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoTab;
