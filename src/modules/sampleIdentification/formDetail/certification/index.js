import React, { Component } from 'react';
import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import { debounce } from 'lodash';
// import './style.scss';

const EmailGroups = [
  {
    groupName: 'Group 1',
    emails: ['Aloysius Tan', 'Amily Tan'],
  },
  {
    groupName: 'Group 2',
    emails: ['Ben Wong', 'James Hanz'],
  },
  {
    groupName: 'Group 3',
    emails: ['Kratos Khan', 'Ryan Higa'],
  },
  {
    groupName: 'Group 4',
    emails: ['John Smith', 'Anthony Cumberbatch'],
  },
];

class CertificationTab extends Component {
  constructor(props) {
    super(props);
    const { formDetail } = props;
    this.state = {
      ...formDetail,
      isEmailChecked: false,
      selectedEmailGroup: [],
      filteredEmailGroups: EmailGroups,
    };
    //this.onSearchEmail = debounce(this.onSearchEmail, 500);
  }

  toggleEmail = () => {
    this.setState(prevState => ({
      isEmailChecked: !prevState.isEmailChecked,
    }));
  };

  onSelectEmailGroup = group => {
    const { selectedEmailGroup } = this.state;
    const temp = selectedEmailGroup;
    const index = temp.indexOf(group);
    if (index >= 0) {
      temp.splice(index, 1);
    } else {
      temp.push(group);
    }
    this.setState({
      selectedEmailGroup: temp,
    });
  };

  onSearchEmail = event => {
    const text = event.target.value.toLocaleLowerCase();
    const emailGroups = EmailGroups.filter(
      group =>
        group.emails.filter(email => email.toLocaleLowerCase().includes(text))
          .length > 0,
    );
    this.setState({
      filteredEmailGroups: emailGroups,
    });
  };

  render() {
    const {
      isEmailChecked,
      selectedEmailGroup,
      filteredEmailGroups,
    } = this.state;
    return (
      <div>
        <div className="tab-pane__group shadow-sm">
          <div className="card bg-white">
            <div className="card-body">
              <div className="row">
                <div className="col-12">
                  <div className="label-group mb-4">
                    <p className="col-form-label">
                      I certify that I have examined the speciment(s) and the
                      result of my findings are indicated above
                    </p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-2 col-xl-1">
                  <div className="nea-chkbx form-group">
                    <label className="custom-chckbbox">
                      Email
                      <input
                        className={`form-control ${
                          isEmailChecked ? 'checked' : ''
                        }`}
                        type="checkbox"
                        checked={isEmailChecked}
                        onChange={this.toggleEmail}
                      />
                      <span className="checkmark"></span>
                    </label>
                  </div>
                </div>
                <div className="col-md-4 col-xl-3">
                  <div className="searchToken shadow-sm show">
                    <div className="searchWrapper">
                      <input
                        type="text"
                        className="searchTextfield"
                        placeholder="Enter"
                        onChange={this.onSearchEmail}
                      />
                      <SearchIcon className="searchIcon" />
                    </div>
                    <div className="chkboxCont">
                      {filteredEmailGroups.map((group, i) => (
                        <div
                          className="custom-control custom-checkbox marginBottom15"
                          key={`email_group_${i}`}
                        >
                          <input
                            type="checkbox"
                            className="custom-control-input"
                            id={`email_group_check_${i}`}
                            checked={selectedEmailGroup.includes(
                              group.groupName,
                            )}
                            onChange={() =>
                              this.onSelectEmailGroup(group.groupName)
                            }
                          />
                          <label
                            className="custom-control-label"
                            htmlFor={`email_group_check_${i}`}
                          >
                            <p className="font-weight-bold mb-0">
                              {group.groupName}
                            </p>
                            {filteredEmailGroups[i].emails.map((email, k) => (
                              <p
                                className="small-grey-text mb-0"
                                key={`email_group_${i}_${k}`}
                              >
                                {email}
                              </p>
                            ))}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="row justify-content-end mt-5">
                <div className="label-group">
                  <p className="mb-0">Ben Wong (Auto-populated)</p>
                  <p className="small-grey-text mb-0">
                    Name Designation of Analyst Appointed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button type="button" className="btn btn-pri">
            Submit
          </button>
        </div>
      </div>
    );
  }
}

export default CertificationTab;
