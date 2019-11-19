import React, { Component } from 'react';

import withFixedColumns from 'react-table-hoc-fixed-columns';
import ReactTable from 'react-table';

import Paging from 'components/common/pagination';
import ShowList from 'components/common/showlist';

const ReactTableFixedColumns = withFixedColumns(ReactTable);

class DataTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      page: 0,
      pageSize: props.pageSize || 10,
      data: props.data || [],
    };
  }

  static getDerivedStateFromProps(props, state) {
    if (props.data !== state.data) {
      return {
        page: 0,
        data: props.data || [],
      };
    }
    return null;
  }

  onChangePageSize = event => {
    this.setState({
      pageSize: event.target.value,
      page: 0,
    });
  };

  onChangePage = number => {
    this.setState({
      page: number,
    });
  };

  render() {
    const { page, pageSize, data } = this.state;
    const { columns, getTrProps, showListHidden, title, tableClassName, showListPosition } = this.props;
    return (
      <>
        {(!showListHidden || title) && (
          <ShowList
            pageSize={pageSize}
            totalItems={data.length}
            onChangePageSize={this.onChangePageSize}
            showListHidden={showListHidden}
            title={title}
            showListPosition={showListPosition}
          />
        )}
        <ReactTableFixedColumns
          className={`react__table ${tableClassName}`}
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
