import antdZhCN from 'antd/locale/zh_CN';

export const appLocale = {
    ...antdZhCN,
    Pagination: {
        ...antdZhCN.Pagination,
        items_per_page: '/页',
    },
};

export const tableLocale = appLocale.Table;

export const paginationLocale = appLocale.Pagination;

export function withPaginationLocale(pagination = {}) {
    return {
        ...pagination,
        locale: paginationLocale,
    };
}
