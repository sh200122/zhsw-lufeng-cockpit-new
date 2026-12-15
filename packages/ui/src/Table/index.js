import React, { forwardRef } from 'react';
import { ConfigProvider, Table as AntTable } from 'antd';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-table';

const DEFAULT_PAGINATION = {
  pageSize: 10,
  showSizeChanger: false,
};

function normalizePagination(pagination) {
  if (pagination === false) {
    return false;
  }

  if (pagination === true) {
    return { ...DEFAULT_PAGINATION };
  }

  return {
    ...DEFAULT_PAGINATION,
    ...pagination,
  };
}

const Table = forwardRef((props, ref) => {
  const {
    className,
    rowClassName,
    pagination = false,
    showSorterTooltip = false,
    ...restProps
  } = props;

  const mergedPagination = normalizePagination(pagination);

  const mergedRowClassName = (record, index, indent) => {
    const stripeClass =
      index % 2 === 0 ? `${prefixCls}-row-odd` : `${prefixCls}-row-even`;
    const customClass =
      typeof rowClassName === 'function'
        ? rowClassName(record, index, indent)
        : rowClassName;

    return classNames(stripeClass, customClass);
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            colorBgContainer: 'transparent',
            headerBg: 'transparent',
            headerColor: '#ffffff',
            headerSplitColor: '#126fb0',
            rowHoverBg: 'transparent',
            borderColor: 'transparent',
            colorText: '#ffffff',
            colorTextHeading: '#ffffff',
            bodySortBg: 'transparent',
            headerSortActiveBg: 'rgba(0, 157, 255, 0.2)',
            headerSortHoverBg: 'rgba(0, 157, 255, 0.28)',
          },
        },
      }}
    >
      <AntTable
        ref={ref}
        className={classNames(prefixCls, className)}
        pagination={mergedPagination}
        showSorterTooltip={showSorterTooltip}
        rowClassName={mergedRowClassName}
        {...restProps}
      />
    </ConfigProvider>
  );
});

Table.displayName = 'Table';
Table.SELECTION_COLUMN = AntTable.SELECTION_COLUMN;
Table.EXPAND_COLUMN = AntTable.EXPAND_COLUMN;
Table.SELECTION_ALL = AntTable.SELECTION_ALL;
Table.SELECTION_INVERT = AntTable.SELECTION_INVERT;
Table.SELECTION_NONE = AntTable.SELECTION_NONE;
Table.Column = AntTable.Column;
Table.ColumnGroup = AntTable.ColumnGroup;
Table.Summary = AntTable.Summary;

export default Table;
