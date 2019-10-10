import React from 'react';

// import './style.scss';

const InfoTab = props => {
  const { detail } = props;
  if (!detail) {
    return <div />;
  }
  const {
    premisesAddress,
    inspectionStatus,
    regionOfficeCode,
    collectorName,
    collectorDesignation,
    collectedDateTime,
  } = detail;
  // TODO: show VOID in upper right corner
  return (
    <div className="inspection_form_info">
      {/* <p className="tab-pane__title text-bold">FORM 3 ID: {form3Id}</p> */}
      <div className="card bg-white">
        <div className="card-body">
          <div className="row">
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">RO</label>
                <p className="col-form-label font-weight-bold">{regionOfficeCode}</p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Date and Time Collected</label>
                <p className="col-form-label font-weight-bold">{collectedDateTime}</p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Collector's Name (Designation)</label>
                <p className="col-form-label font-weight-bold">
                  {collectorName} ({collectorDesignation})
                </p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Disease Control</label>
                <p className="col-form-label font-weight-bold">Survey Control</p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Address of Premises</label>
                <p className="col-form-label font-weight-bold">{premisesAddress}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoTab;
