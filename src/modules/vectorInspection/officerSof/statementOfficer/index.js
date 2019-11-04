import React from 'react';
import DataTable from 'components/common/data-table';

class StatementOfcer extends React.PureComponent {
  render() {
    console.log('abc', this.props);
    const { sof, fontSize } = this.props;
    const habitatColumns = [
      {
        Header: 'S/No',
        accessor: 'serialNo',
        headerClassName: 'header-right',
        columns: [
          {
            accessor: 'serialNo',
          },
        ],
      },
      {
        Header: 'Habitat Type',
        accessor: 'habitatType',
        headerClassName: 'header-right',
        columns: [
          {
            accessor: 'habitatType',
          },
        ],
      },
      {
        Header: 'Habitat Size',
        accessor: 'habitatSize',
        headerClassName: 'header-right',
        columns: [
          {
            accessor: 'habitatSize',
          },
        ],
      },
      {
        Header: 'Location',
        accessor: 'locationBreeding',
        headerClassName: 'header-right',
        columns: [
          {
            accessor: 'locationBreeding',
          },
        ],
      },
      {
        Header: 'Density',
        headerClassName: 'header-right',
        columns: [
          {
            accessor: 'densityInContainer',
          },
          {
            accessor: 'densityPerDip',
          },
        ],
      },
    ];
    return (
      <>
        <div className="marginTop20 marginBottom60">
          <div className="cardWrapper">
            <div className="cardTitle bg-blue text-white">Officer Information</div>
            <div className="cardDesc bg-white">
              <div>
                <div className="row paddingBottom10">
                  <div className="col-md-4 col-lg-3">Name of Officer</div>
                  <div className="col-md-4 col-lg-3">{sof?.officerInfo?.officerName}</div>
                </div>
                <div className="row paddingBottom10">
                  <div className="col-md-4 col-lg-3">NRIC</div>
                  <div className="col-md-4 col-lg-3">{sof?.officerInfo?.officerId}</div>
                </div>
                <div className="row paddingBottom10">
                  <div className="col-md-4 col-lg-3">Designation</div>
                  <div className="col-md-4 col-lg-3">{sof?.officerInfo?.designation}</div>
                </div>
                <div className="row paddingBottom10">
                  <div className="col-md-4 col-lg-3">Regional Office</div>
                  <div className="col-md-4 col-lg-3">{sof?.officerInfo?.regionOffice}</div>
                </div>
                <div className="row paddingBottom10">
                  <div className="col-md-4 col-lg-3">Constituency in Charge</div>
                  <div className="col-md-4 col-lg-3">{sof?.officerInfo?.division}</div>
                </div>
              </div>
              <div className="row paddingTop20">
                <div className="col-md-12">
                  On <strong>{sof?.officerInfo?.inspectionDate}</strong>, at about{' '}
                  <strong>{sof?.officerInfo?.inspectionTime}</strong>, I was deployed to{' '}
                  <strong>{sof?.officerInfo?.breedingLocation}</strong> and detected{' '}
                  <strong>{sof?.officerInfo?.vectorType}</strong>. The sample was shown to the{' '}
                  <strong>
                    {sof?.officerInfo?.witnessRelationship}, {sof?.officerInfo?.witnessName},{' '}
                    {sof?.officerInfo?.witnessIdType} {sof?.officerInfo?.witnessId}
                  </strong>{' '}
                  <br />
                  <br />
                  Verbally given / Physically seen
                  <br />
                  Details of breeding detected are as follow:
                </div>
              </div>
            </div>
          </div>
          <div className="cardWrapper">
            <div className="cardTitle bg-blue text-white">Habitat Information</div>
            <div className="cardDesc bg-white">
              <div className="row">
                <div className="col-md-12">
                  <div className="">
                    <div className="tblCompo habitatTbl">
                      <table>
                        <thead>
                          <tr className="tbl-headings">
                            <th align="left" valign="middle" className="col1">
                              S/No
                            </th>
                            <th align="left" valign="middle" className="col2">
                              Habitat Type
                            </th>
                            <th align="left" valign="middle" className="col4">
                              Habitat Size
                            </th>
                            <th align="left" valign="middle" className="col4">
                              Location
                            </th>
                            <th align="center" valign="middle" colSpan="2" className="col5 text-center">
                              Density
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td align="left" valign="middle" className="text-blue">
                              1
                            </td>
                            <td align="left" valign="middle">
                              Flower Pots
                            </td>
                            <td align="left" valign="middle">
                              15 cm2/m2
                            </td>
                            <td align="left" valign="middle">
                              Garden
                            </td>
                            <td align="left" valign="middle">
                              X in Container
                            </td>
                            <td align="left" valign="middle">
                              X Per dip (80cc)
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td align="left" valign="middle" className="text-blue">
                              2
                            </td>
                            <td align="left" valign="middle">
                              Containers
                            </td>
                            <td align="left" valign="middle">
                              15 cm2/m2
                            </td>
                            <td align="left" valign="middle">
                              Garden
                            </td>
                            <td align="left" valign="middle">
                              X in Container
                            </td>
                            <td align="left" valign="middle">
                              X Per dip (80cc)
                            </td>
                          </tr>
                          <tr>
                            <td align="left" valign="middle" className="text-blue">
                              3
                            </td>
                            <td align="left" valign="middle">
                              Habitat Type 3
                            </td>
                            <td align="left" valign="middle">
                              15 cm2/m2
                            </td>
                            <td align="left" valign="middle">
                              Garden
                            </td>
                            <td align="left" valign="middle">
                              X in Container
                            </td>
                            <td align="left" valign="middle">
                              X Per dip (80cc)
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td align="left" valign="middle" className="text-blue">
                              4
                            </td>
                            <td align="left" valign="middle">
                              Habitat Type 4
                            </td>
                            <td align="left" valign="middle">
                              15 cm2/m2
                            </td>
                            <td align="left" valign="middle">
                              Garden
                            </td>
                            <td align="left" valign="middle">
                              X in Container
                            </td>
                            <td align="left" valign="middle">
                              X Per dip (80cc)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div style={{ fontSize: `${fontSize}px` }}>
                        <DataTable data={sof?.habitatInfos || []} columns={habitatColumns} pageSizeHidden />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="cardWrapper">
            <div className="cardTitle bg-blue text-white">Remarks</div>
            <div className="cardDesc bg-white">
              <div className="row">
                <div className="col-md-12">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                  industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                  scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                  into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                  release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                  software like Aldus PageMaker including versions of Lorem Ipsum.
                  <br />
                  <br />
                  <strong>
                    The above statement is true to the best of my knowledge and belief. I understand that if the
                    statement will be tendered in evidence, I will be liable to prosecution if I have willfully stated
                    anything which I know to be false or does not believe to be true.
                  </strong>
                </div>
              </div>
              <div>
                <div className="row paddingBottom30 paddingTop40">
                  <div className="col-md-2">Date of Statement</div>
                  <div className="col-md-2">
                    <strong>01/01/2019</strong>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-12 paddingTop10 paddingBottom30">
                  <div className="downloadBtn">
                    <a href="#">Download Statement of Officer</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
export default StatementOfcer;
