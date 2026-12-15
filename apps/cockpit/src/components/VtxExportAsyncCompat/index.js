/**
 * antd 6 使用 open，@vtx/components@3.x 的 VtxExportAsync 仍传 visible，弹窗无法打开。
 */
import React, { useEffect, useRef } from 'react';
import { ExportOutlined } from '@ant-design/icons';
import { useSetState } from 'ahooks';
import { Button, ConfigProvider, Form, Input, Modal, Radio, message } from 'antd';
import dayjs from 'dayjs';
import { darkExportTheme, DARK_EXPORT_MODAL_CLASS } from '@/constants/darkExportTheme';
import { appLocale } from '@/constants/antdLocale';
import getToken from '@vtx/components/lib/_util/getToken';
import { downloadFile } from '@vtx/utils';
import ColumnsSelect from '@vtx/components/lib/vtx-export-async/ColumnsSelect';
import { getData, postData } from '@vtx/components/lib/vtx-export-async/util';

const DEFAULT_TEXT = {
    btnText: '导出',
    modalTitleText: '导出',
    btnOperaCancelText: '取消',
    btnOperaConfirmText: '导出',
    optionAllText: '全部',
    optionRowsText: '选中行',
    optionPageText: '当前页',
    contentTableText: '列表字段',
    contentAllText: '全部字段',
    messageNoDataText: '当前无数据',
    messageRowsNoDataText: '当前无选中数据',
    messagePageNoDataText: '当前页无数据',
    fieldContentText: '导出内容',
    fieldTypeText: '导出范围',
    fieldFileNameText: '文件名',
    placeholderFileName: '请输入',
    fileMiddleText: '导出文件',
    requireFieldMsgText: '不能为空',
};

export { DARK_EXPORT_MODAL_CLASS } from '@/constants/darkExportTheme';

const NESTED_MODAL_Z_INDEX = 10100;

function downloadExportFile({ downFileUrl, fileId, downloadInNewTab }) {
    if (downloadInNewTab) {
        window.open(`${downFileUrl}?id=${fileId}&token=${getToken()}`, '_blank');
        return;
    }
    downloadFile(downFileUrl, { data: { id: fileId } }, 'blob');
}

function waitForExportFinish({ checkResultUrl, fileId, refreshTime, cancelledRef }) {
    return new Promise((resolve, reject) => {
        const poll = () => {
            if (cancelledRef.current) {
                return;
            }
            getData(checkResultUrl, { id: fileId })
                .then(res => {
                    if (cancelledRef.current) {
                        return;
                    }
                    if (res?.result === 0 && res?.data?.finish) {
                        resolve(res.data);
                        return;
                    }
                    if (res?.result !== 0) {
                        reject(new Error(res?.msg || '导出失败'));
                        return;
                    }
                    setTimeout(poll, refreshTime * 1000);
                })
                .catch(reject);
        };
        poll();
    });
}

function buildColumnJson(values, { enableCustomSelect, allColumns, columns }) {
    if (enableCustomSelect) {
        return JSON.stringify(
            allColumns
                .filter(item => item.key !== 'action' && values.content.includes(item.key))
                .map(item => ({
                    ...item,
                    title: item.title,
                    field: item.key,
                })),
        );
    }
    const source = values.content === 'all' ? allColumns : columns;
    return JSON.stringify(
        source
            .filter(item => item.key !== 'action')
            .map(item => ({
                ...item,
                title: item.title,
                field: item.key,
            })),
    );
}

export default function VtxExportAsyncCompat(props) {
    const {
        uniqueKey,
        title = '',
        style = {},
        selectedRowKeys = [],
        tableData = [],
        columns = [],
        allColumns = [],
        params = {},
        getExportParams,
        requestExportUrl,
        checkResultUrl,
        downFileUrl,
        customEnumText = {},
        allContentButton = true,
        rowButton = true,
        pageButton = true,
        allButton = true,
        timestamp = '',
        refreshTime = 3,
        downloadInNewTab = false,
        enableCustomSelect = false,
        children,
    } = props;

    const TextEnum = { ...DEFAULT_TEXT, ...customEnumText };
    const [form] = Form.useForm();
    const cancelledRef = useRef(false);
    const [state, setState] = useSetState({
        visible: false,
        loading: false,
        timestamp: '',
    });

    useEffect(() => {
        if (state.visible) {
            setState({ timestamp: dayjs().format('YYYYMMDDHHmmss') });
        }
    }, [state.visible, setState]);

    useEffect(() => {
        cancelledRef.current = false;
        return () => {
            cancelledRef.current = true;
        };
    }, []);

    const options = [
        { title: TextEnum.optionAllText, key: 'all', show: allButton },
        { title: TextEnum.optionRowsText, key: 'rows', show: rowButton },
        { title: TextEnum.optionPageText, key: 'page', show: pageButton },
    ];
    const contents = [
        { title: TextEnum.contentTableText, key: 'table', show: true },
        { title: TextEnum.contentAllText, key: 'all', show: allContentButton },
    ];

    const close = () => {
        cancelledRef.current = true;
        form.resetFields();
        setState({
            visible: false,
            loading: false,
        });
    };

    const submit = () => {
        form.validateFields().then(values => {
            let ids = [];
            let downloadAll = false;
            let flag = true;
            const columnJson = buildColumnJson(values, {
                enableCustomSelect,
                allColumns,
                columns,
            });

            switch (values.type) {
                case 'all':
                    if (tableData.length === 0) {
                        flag = false;
                        message.warn(TextEnum.messageNoDataText);
                    } else {
                        downloadAll = true;
                    }
                    break;
                case 'rows':
                    if (selectedRowKeys.length === 0) {
                        flag = false;
                        message.warn(TextEnum.messageRowsNoDataText);
                    } else {
                        ids = selectedRowKeys;
                    }
                    break;
                case 'page':
                    if (tableData.length === 0) {
                        flag = false;
                        message.warn(TextEnum.messagePageNoDataText);
                    } else {
                        ids = tableData.map(item => item.id);
                    }
                    break;
                default:
                    break;
            }

            if (!flag || !requestExportUrl) {
                return;
            }

            cancelledRef.current = false;
            setState({ loading: true });
            message.loading({ content: '正在导出...', key: 'water-usage-export', duration: 0 });

            postData(requestExportUrl, {
                downloadAll,
                columnJson,
                ids: ids.join(','),
                fileName: values.fileName,
                uniqueKey,
                ...(typeof getExportParams === 'function'
                    ? getExportParams(values.type)
                    : params),
            })
                .then(async res => {
                    if (res?.result != 0) {
                        throw new Error(res?.msg || '导出失败');
                    }

                    const fileId = res.data;
                    if (checkResultUrl && fileId) {
                        await waitForExportFinish({
                            checkResultUrl,
                            fileId,
                            refreshTime,
                            cancelledRef,
                        });
                    }

                    if (cancelledRef.current) {
                        return;
                    }

                    if (downFileUrl && fileId) {
                        downloadExportFile({ downFileUrl, fileId, downloadInNewTab });
                    }

                    message.success('导出成功');
                    close();
                })
                .catch(err => {
                    if (!cancelledRef.current) {
                        message.error(err?.message || '导出失败');
                    }
                })
                .finally(() => {
                    message.destroy('water-usage-export');
                    if (!cancelledRef.current) {
                        setState({ loading: false });
                    }
                });
        });
    };

    const fileTimestamp = timestamp || state.timestamp;

    return (
        <ConfigProvider theme={darkExportTheme} locale={appLocale}>
            <div className="vtx-export-async" style={style}>
            {children ? (
                <div onClick={() => setState({ visible: true })}>{children}</div>
            ) : (
                <Button
                    icon={<ExportOutlined />}
                    onClick={() => setState({ visible: true })}
                >
                    {TextEnum.btnText}
                </Button>
            )}
            <Modal
                title={
                    title
                        ? `${title} > ${TextEnum.modalTitleText}`
                        : TextEnum.modalTitleText
                }
                open={state.visible}
                zIndex={NESTED_MODAL_Z_INDEX}
                rootClassName={DARK_EXPORT_MODAL_CLASS}
                maskClosable={false}
                onCancel={close}
                footer={[
                    <Button onClick={close} key="cancel">
                        {TextEnum.btnOperaCancelText}
                    </Button>,
                    <Button key="confirm" type="primary" loading={state.loading} onClick={submit}>
                        {TextEnum.btnOperaConfirmText}
                    </Button>,
                ]}
            >
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{
                        content: enableCustomSelect
                            ? columns.map(v => v.key)
                            : 'table',
                        type: allButton ? 'all' : rowButton ? 'rows' : 'page',
                        fileName: `${title}${TextEnum.fileMiddleText}${fileTimestamp}`,
                    }}
                >
                    <Form.Item
                        label={TextEnum.fieldFileNameText}
                        name="fileName"
                        rules={[{ required: true, message: TextEnum.requireFieldMsgText }]}
                    >
                        <Input placeholder={TextEnum.placeholderFileName} />
                    </Form.Item>
                    <Form.Item
                        label={TextEnum.fieldTypeText}
                        name="type"
                        rules={[{ required: true, message: TextEnum.requireFieldMsgText }]}
                    >
                        <Radio.Group>
                            {options.map(
                                item =>
                                    item.show && (
                                        <Radio key={item.key} value={item.key}>
                                            {item.title}
                                        </Radio>
                                    ),
                            )}
                        </Radio.Group>
                    </Form.Item>
                    <Form.Item
                        label={TextEnum.fieldContentText}
                        name="content"
                        rules={[{ required: true, message: TextEnum.requireFieldMsgText }]}
                    >
                        {enableCustomSelect ? (
                            <ColumnsSelect columns={allColumns} TextEnum={TextEnum} />
                        ) : (
                            <Radio.Group>
                                {contents.map(
                                    item =>
                                        item.show && (
                                            <Radio key={item.key} value={item.key}>
                                                {item.title}
                                            </Radio>
                                        ),
                                )}
                            </Radio.Group>
                        )}
                    </Form.Item>
                </Form>
            </Modal>
            </div>
        </ConfigProvider>
    );
}