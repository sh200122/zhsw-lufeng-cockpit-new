/** 挂到 body 的导出弹窗专用 antd 6 暗色主题 */
export const darkExportTheme = {
    token: {
        colorText: 'rgba(255, 255, 255, 0.88)',
        colorTextHeading: '#ffffff',
        colorTextPlaceholder: 'rgba(255, 255, 255, 0.45)',
        colorBgContainer: 'rgba(0, 139, 237, 0.1)',
        colorBgElevated: 'rgb(51, 95, 135)',
        colorBorder: '#1464a6',
        colorPrimary: '#018aff',
        colorPrimaryHover: '#0dbafe',
        colorPrimaryActive: '#0070d9',
        colorIcon: '#ffffff',
        colorIconHover: '#ffffff',
    },
    components: {
        Modal: {
            contentBg: 'rgba(20, 37, 57, 0.95)',
            headerBg: 'transparent',
            footerBg: 'transparent',
            titleColor: '#ffffff',
            colorIcon: '#ffffff',
            colorIconHover: '#ffffff',
        },
        Form: {
            labelColor: '#ffffff',
        },
        Radio: {
            colorText: '#ffffff',
            colorBorder: '#1464a6',
            colorPrimary: '#018aff',
        },
        Input: {
            colorBgContainer: 'rgba(0, 139, 237, 0.1)',
            colorBorder: '#1464a6',
            colorText: '#ffffff',
            colorTextPlaceholder: 'rgba(255, 255, 255, 0.45)',
        },
        Button: {
            defaultBg: 'rgba(0, 139, 237, 0.1)',
            defaultBorderColor: '#1464a6',
            defaultColor: '#ffffff',
            colorPrimary: '#018aff',
            colorPrimaryHover: '#0dbafe',
            colorPrimaryActive: '#0070d9',
            primaryColor: '#ffffff',
            defaultShadow: 'none',
            primaryShadow: 'none',
            dangerShadow: 'none',
        },
        Table: {
            colorBgContainer: 'rgba(28, 94, 149, 1)',
            headerBg: 'rgba(28, 94, 149, 1)',
            headerColor: '#ffffff',
            rowHoverBg: 'rgba(30, 92, 147, 0.5)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            colorText: '#ffffff',
            colorTextHeading: '#ffffff',
            footerBg: 'transparent',
            footerColor: '#ffffff',
        },
        Pagination: {
            colorText: '#ffffff',
            colorTextDisabled: 'rgba(255, 255, 255, 0.35)',
            colorBgContainer: 'transparent',
            colorBorder: '#1464a6',
            itemActiveBg: 'transparent',
        },
        Select: {
            colorBgContainer: 'rgba(0, 139, 237, 0.1)',
            colorBorder: '#1464a6',
            colorText: '#ffffff',
            optionSelectedBg: '#2d575a',
            optionActiveBg: '#1c3436',
        },
    },
};

export const DARK_EXPORT_MODAL_CLASS = 'dark-export-modal';
