import React, { useEffect, useState, useRef } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { TabContent, TabPane } from 'reactstrap';
import queryString from 'query-string';
import { Formik, Field, Form, ErrorMessage, FieldArray } from 'formik';

import Header from 'components/ui/header';
import TabNav from 'components/ui/tabnav';
import NavBar from 'components/layout/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import InPageLoading from 'components/common/inPageLoading';

import StatementOfcer from './statementOfficer';
import AdditionalInfo from './additionalInfo';

import { getSOFDetailAction, resetSOFDetailAction } from './action';

import './style.scss';

const OfficerSof = props => {
  const {
    resetSOFDetailAction,
    getSOFDetailAction,
    location: { search },
    history,
    ui: { isLoading, isSubmitted },
    data: { inspectionId, sof },
    fontSize,
  } = props;

  const [activeTab, setActiveTab] = useState('0');
  const [isDetailLoaded, setIsDetailLoaded] = useState(false);

  useEffect(() => {
    const { inspectionId } = queryString.parse(search);
    if (inspectionId) {
      resetSOFDetailAction();
      getSOFDetailAction(inspectionId).then(() => {
        setIsDetailLoaded(true);
      });
    }
  }, []);

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="task" />
        <div className="contentWrapper">
          <BreadCrumb />
          {isDetailLoaded && (
            <Formik
              initialValues={sof}
              validate={values => {
                const errors = {};
                return errors;
              }}
              onSubmit={(values, actions) => {
                actions.setSubmitting(false);
                actions.setErrors({});
              }}
              render={({ values, errors, isSubmitting, setFieldValue }) => {
                return (
                  <>
                    <div className="go-back">
                      <a
                        onClick={() => {
                          history.goBack();
                        }}
                      >
                        Statement of Officer for Inspection ID: {inspectionId}
                      </a>

                      <button type="button" className="btn btn-outline-primary float-right">
                        Submit
                      </button>
                      <button type="button" className="btn btn-outline-primary mr-3 float-right">
                        Save as draft
                      </button>
                    </div>
                    <div className="tabsContainer">
                      <TabNav
                        onToggleTab={setActiveTab}
                        activeTab={activeTab}
                        menu={['Statement of Officer', 'Additional Info']}
                      />
                      <TabContent activeTab={activeTab}>
                        <TabPane tabId="0">
                          <StatementOfcer sof={sof} fontSize={fontSize} values={values} />
                        </TabPane>
                        <TabPane tabId="1">
                          <AdditionalInfo sof={sof} values={values} setFieldValue={setFieldValue} />
                        </TabPane>
                      </TabContent>
                    </div>
                  </>
                );
              }}
            />
          )}
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { officerSof } }, ownProps) => ({
  ...ownProps,
  ...officerSof,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getSOFDetailAction,
  resetSOFDetailAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(OfficerSof));
