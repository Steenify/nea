import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { TabContent, TabPane } from 'reactstrap';
import queryString from 'query-string';
import { Formik, Form } from 'formik';

import Header from 'components/ui/header';
import TabNav from 'components/ui/tabnav';
import NavBar from 'components/layout/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import InPageLoading from 'components/common/inPageLoading';

import StatementOfcer from './statementOfficer';
import AdditionalInfo from './additionalInfo';

import { getSOFDetailAction, sofSaveAction, sofSubmitAction, sofDownloadAction, resetSOFDetailAction } from './action';

import './style.scss';

const OfficerSof = props => {
  const {
    resetSOFDetailAction,
    getSOFDetailAction,
    sofDownloadAction,
    sofSaveAction,
    sofSubmitAction,
    location: { search },
    history,
    ui: { isLoading, isSubmitted },
    data: { inspectionId, sof },
    fontSize,
  } = props;

  const [activeTab, setActiveTab] = useState('0');
  const [isDetailLoaded, setIsDetailLoaded] = useState(false);
  const [isEditing, setIsEditing] = useState(true);

  const isAmending = true;

  useEffect(() => {
    const { inspectionId, isEditing } = queryString.parse(search, { parseBooleans: true });
    if (inspectionId) {
      resetSOFDetailAction();
      getSOFDetailAction(inspectionId).then(() => {
        setIsDetailLoaded(true);
      });
    }
    if (isEditing != null) {
      setIsEditing(isEditing);
    }
  }, [getSOFDetailAction, resetSOFDetailAction, search]);

  const validate = values => {
    // Officer Info
    const officerInfo = {};
    if (!values.officerInfo?.inspectionDate) officerInfo.inspectionDate = '(Required)';
    if (!values.officerInfo?.inspectionTime) officerInfo.inspectionTime = '(Required)';
    if (!values.officerInfo?.breedingLocation) officerInfo.breedingLocation = '(Required)';
    if (!values.officerInfo?.vectorType) officerInfo.vectorType = '(Required)';
    if (!values.officerInfo?.witnessRelationship) officerInfo.witnessRelationship = '(Required)';
    if (!values.officerInfo?.witnessName) officerInfo.witnessName = '(Required)';
    if (!values.officerInfo?.witnessIdType) officerInfo.witnessIdType = '(Required)';
    if (!values.officerInfo?.witnessId) officerInfo.witnessId = '(Required)';

    // Additional Info
    const {
      isElderResidents,
      elderResidentsRemark,
      isMaidDomesticHelper,
      maidDomesticHelperRemark,
      isOtherOccupants,
      otherOccupantsRemark,
      isPersonWithDisabilities,
      personWithDisabilitiesRemark,
      isHoardingIssues,
      hoardingIssuesRemark,
      isHousekeepingIssues,
      housekeepingIssuesRemark,
    } = values.additionalInfo;
    const additionalInfo = {};
    if (isElderResidents == null) additionalInfo.isElderResidents = '(Required)';
    if (isElderResidents && !elderResidentsRemark) additionalInfo.elderResidentsRemark = '(Required)';

    if (isMaidDomesticHelper == null) additionalInfo.isMaidDomesticHelper = '(Required)';
    if (isMaidDomesticHelper && !maidDomesticHelperRemark) additionalInfo.maidDomesticHelperRemark = '(Required)';

    if (isOtherOccupants == null) additionalInfo.isOtherOccupants = '(Required)';
    if (isOtherOccupants && !otherOccupantsRemark) additionalInfo.otherOccupantsRemark = '(Required)';

    if (isPersonWithDisabilities == null) additionalInfo.isPersonWithDisabilities = '(Required)';
    if (isPersonWithDisabilities && !personWithDisabilitiesRemark)
      additionalInfo.personWithDisabilitiesRemark = '(Required)';

    if (isHoardingIssues == null) additionalInfo.isHoardingIssues = '(Required)';
    if (isHoardingIssues && !hoardingIssuesRemark) additionalInfo.hoardingIssuesRemark = '(Required)';

    if (isHousekeepingIssues == null) additionalInfo.isHousekeepingIssues = '(Required)';
    if (isHousekeepingIssues && !housekeepingIssuesRemark) additionalInfo.housekeepingIssuesRemark = '(Required)';

    const errors = {};
    if (Object.keys(officerInfo).length > 0) errors.officerInfo = officerInfo;
    if (Object.keys(additionalInfo).length > 0) errors.additionalInfo = additionalInfo;
    console.log(errors);

    return errors;
  };

  const onSubmit = (values, actions) => {
    console.log('onSubmit', values);
    if (values.isSaving) {
      sofSaveAction(values).then(() => {
        setIsEditing(false);
      });
    } else {
      sofSubmitAction(values).then(() => {
        setIsEditing(false);
      });
    }
    actions.setSubmitting(false);
    actions.setErrors({});
  };

  const initialValues = {
    isSaving: false,
    officerInfo: {
      officerName: null,
      officerId: null,
      designation: null,
      regionOffice: null,
      division: null,
      inspectionDate: null,
      inspectionTime: null,
      breedingLocation: null,
      vectorType: null,
      witnessRelationship: null,
      witnessName: null,
      witnessIdType: null,
      witnessId: null,
    },
    remarks: null,
    dateOfStatement: null,
    reasonForAmendment: null,
    dateOfAmendment: null,
    additionalInfo: {
      isEditable: true,
      isElderResidents: null,
      isMaidDomesticHelper: null,
      isOtherOccupants: null,
      isPersonWithDisabilities: null,
      isHoardingIssues: null,
      isHousekeepingIssues: true,
      elderResidentsRemark: '',
      maidDomesticHelperRemark: '',
      otherOccupantsRemark: '',
      personWithDisabilitiesRemark: '',
      hoardingIssuesRemark: '',
      housekeepingIssuesRemark: '',
    },
    ...sof,
  };
  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="task" />
        <div className="contentWrapper">
          <BreadCrumb />
          {isDetailLoaded && (
            <Formik initialValues={{ ...initialValues }} validate={validate} onSubmit={onSubmit}>
              {({ values, isSubmitting, setFieldValue, submitForm, touched }) => {
                console.log('touched', touched);
                const childProps = {
                  sof,
                  fontSize,
                  values,
                  setFieldValue,
                  isAmending,
                  isEditing,
                };
                return (
                  <Form>
                    <div className="go-back">
                      <a onClick={() => history.goBack()}>Statement of Officer for Inspection ID: {inspectionId}</a>
                      {isEditing && (
                        <>
                          <button
                            type="button"
                            className="btn btn-pri float-right"
                            disabled={isSubmitting}
                            onClick={() => {
                              setFieldValue('isSaving', false, false);
                              submitForm();
                            }}
                          >
                            Submit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sec mr-3 float-right"
                            disabled={isSubmitting}
                            onClick={() => {
                              setFieldValue('isSaving', true, false);
                              submitForm();
                            }}
                          >
                            Save as draft
                          </button>
                        </>
                      )}
                      {!isEditing && (
                        <>
                          <button
                            type="button"
                            className="btn btn-sec mr-3 float-right"
                            onClick={() => sofDownloadAction(inspectionId)}
                          >
                            Download
                          </button>
                          <button
                            type="button"
                            className="btn btn-sec mr-3 float-right"
                            onClick={() => setIsEditing(true)}
                          >
                            Amend
                          </button>
                        </>
                      )}
                    </div>
                    <div className="tabsContainer">
                      <TabNav
                        onToggleTab={setActiveTab}
                        activeTab={activeTab}
                        menu={['Statement of Officer', 'Additional Info']}
                      />
                      <TabContent activeTab={activeTab}>
                        <TabPane tabId="0">
                          <StatementOfcer {...childProps} />
                        </TabPane>
                        <TabPane tabId="1">
                          <AdditionalInfo {...childProps} />
                        </TabPane>
                      </TabContent>
                    </div>
                  </Form>
                );
              }}
            </Formik>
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
  sofSubmitAction,
  sofSaveAction,
  sofDownloadAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(OfficerSof));
