import React, { Component } from 'react';
import ReactTable from 'react-table';

import Paging from 'components/common/pagination';
import ShowList from 'components/ui/showlist';

class DataTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      page: 0,
      pageSize: 10,
    };
  }

  onChangePageSize = event => {
    this.setState({
      pageSize: event.target.value,
    });
  };

  onChangePage = number => {
    this.setState({
      page: number,
    });
  };

  render() {
    const { page, pageSize } = this.state;
    const { data, columns, getTrProps } = this.props;
    return (
      <>
        <ShowList pageSize={pageSize} totalItems={data.length} onChangePageSize={this.onChangePageSize} />
        <ReactTable
          className="react__table"
          data={data}
          columns={columns}
          page={page}
          pageSize={pageSize}
          showPagination={false}
          sortable={false}
          style={{ marginBottom: 16 }}
          getTrProps={getTrProps}
        />
        <Paging number={page} totalPages={data.length / pageSize} onClickPager={this.onChangePage} />
      </>
    );
  }
}

export default DataTable;
