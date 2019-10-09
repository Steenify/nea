import React from 'react';

// import './style.scss';

const InfoTab = props => {
  const { detail } = props;
  if (!detail) {
    return <div />;
  }
  const {
    sampleIdForm3InfoVo: {
      address,
      inspectionStatus,
      roDesc,
      collectorName,
      collectorDesignation,
      collectedDate,
      form3Id,
    },
  } = detail;
  return (
    <div className="inspection_form_info">
      <p className="tab-pane__title text-bold">FORM 3 ID: {form3Id}</p>
      <div className="card bg-white">
        <div className="card-body">
          <div className="row">
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">RO</label>
                <p className="col-form-label font-weight-bold">{roDesc}</p>
              </div>
            </div>
            <div className="col-4">
              <div className="label-group mb-4">
                <label className="col-form-label">Date and Time Collected</label>
                <p className="col-form-label font-weight-bold">{collectedDate}</p>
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
                <p className="col-form-label font-weight-bold">{address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoTab;
