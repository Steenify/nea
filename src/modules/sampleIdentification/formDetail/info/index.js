import React from 'react';

import './style.scss';

const InfoTab = props => {
  const { detail } = props;
  if (!detail) {
    return <div />;
  }
  return (
    <div className="inspection_form_info">
      <div className="inspection_form_info__content">
        <div className="row">
          <div className="col-6">
            <div className="inspection_form_info__row">
              <div className="inspection_form_info__label">RO</div>
              <div className="inspection_form_info__value">
                {detail.sampleIdForm3InfoVo.roCd}
              </div>
            </div>
            <div className="inspection_form_info__row">
              <div className="inspection_form_info__label">Survey Purpose</div>
              <div className="inspection_form_info__value">Ang Mo Kio</div>
            </div>
          </div>
          <div className="col-6">
            <div className="inspection_form_info__row">
              <div className="inspection_form_info__label">
                Date and Time Collected
              </div>
              <div className="inspection_form_info__value">123</div>
            </div>
            <div className="inspection_form_info__row">
              <div className="inspection_form_info__label">
                Address of Premises
              </div>
              <div className="inspection_form_info__value">Ang Mo Kio Road</div>
            </div>
            <div className="inspection_form_info__row">
              <div className="inspection_form_info__label">
                Collector's Name / Designation
              </div>
              <div className="inspection_form_info__value">
                {detail.sampleIdForm3InfoVo.collectorName}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoTab;
