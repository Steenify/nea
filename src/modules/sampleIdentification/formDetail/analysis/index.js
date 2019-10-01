/* eslint-disable space-before-function-paren */
/* eslint-disable func-names */
/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react';
import { ReactComponent as Close } from 'assets/svg/close.svg';

// import Dropbox from 'components/pages/';
// import Review from '../review';

import './style.scss';

class AnalysisTab extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      files: [],
    };
  }

  handleUpload = files => {
    const newFiles = [];
    const that = this;
    Array.prototype.forEach.call(files, file => {
      const img = document.createElement('img');
      img.src = window.URL.createObjectURL(file);

      img.onload = function() {
        const url = this.src;
        newFiles.push({
          file,
          url,
        });
        that.setState({ files: newFiles });
      };
    });
  };

  render() {
    const { files } = this.state;
    const { detail } = this.props;
    if (!detail) {
      return <div />;
    }
    const { sampleIdForm3AnalysisVo } = detail;
    return (
      <div className="inspection_form_analysis">
        <div className="inspection_form_analysis__section">
          <div className="inspection_form_analysis__header">Habitat 1:</div>
          <div className="inspection_form_analysis__content">
            <div className="row">
              <div className="col-6">
                <div className="inspection_form_analysis__number">
                  <div className="label">Total Number of Sample Bottle(s)</div>
                  <div className="value">1</div>
                </div>
                <div className="inspection_form_analysis__number">
                  <div className="label">Total Number of Specimen(s)</div>
                  <div className="value">10</div>
                </div>
              </div>

              <div className="col-6">
                <div className="inspection_form_analysis__types">
                  <div className="inspection_form_analysis__row">
                    <div className="inspection_form_analysis__label">
                      Specimen:
                    </div>
                  </div>
                  <div className="inspection_form_analysis__type">
                    <div className="type">Ae.aegypti</div>
                    <div className="male">Male 1</div>
                    <div className="female">Female 1</div>
                  </div>
                  <div className="inspection_form_analysis__type">
                    <div className="type">Ae.aegypti</div>
                    <div className="male">Male 1</div>
                    <div className="female">Female 1</div>
                  </div>
                  <div className="inspection_form_analysis__type">
                    <div className="type">Ae.aegypti</div>
                    <div className="male">Male 1</div>
                    <div className="female">Female 1</div>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="inspection_form_analysis__remark">
                  <div className="label">Remarks:</div>
                  <div className="value">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse hendrerit commodo enim, et malesuada tortor
                    suscipit non. Maecenas at bibendum nulla, et semper elit.
                    Vivamus nec dolor vitae orci bibendum pellentesque. Etiam
                    metus mi, viverra id dignissim at, aliquam rutrum arcu.
                    Suspendisse vel leo sit amet sem interdum mattis vel in
                    magna. Nam fermentum imperdiet ante, non ornare neque
                    convallis a. Quisque consectetur non risus vitae bibendum.
                    Donec dolor neque, ultricies a viverra nec, vehicula et
                    nisi. Nullam placerat odio sit amet risus porttitor
                    faucibus. Donec convallis mollis lacus ac vulputate.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AnalysisTab;
