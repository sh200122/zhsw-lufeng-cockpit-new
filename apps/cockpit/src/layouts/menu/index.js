import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import SettingOutlined from '@ant-design/icons/SettingOutlined';
import MenuFoldOutlined from '@ant-design/icons/MenuFoldOutlined';
import MenuUnfoldOutlined from '@ant-design/icons/MenuUnfoldOutlined';
import { stringifyQuerystring } from '@vtx/utils';
import {useAppData, Link, Outlet, useLocation} from 'umi'

import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import isMoment from 'dayjs/plugin/isMoment';
import localeData from 'dayjs/plugin/localeData';
import weekday from 'dayjs/plugin/weekday';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import weekYear from 'dayjs/plugin/weekYear';
dayjs.locale('zh-cn');
dayjs.extend(localeData);
dayjs.extend(weekday);
dayjs.extend(isMoment);
dayjs.extend(weekOfYear);
dayjs.extend(weekYear);
dayjs.extend(advancedFormat);

import styles from './index.less';
const { Header, Sider, Content } = Layout;
const Management = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation()
    const appData = useAppData()
    const routes = appData.routes;
    const routeList = Object.values(routes).filter(item => item.parentId === '1' && item.path)
    return (
            <Layout className={styles.layout}>
                <Sider trigger={null} collapsible collapsed={collapsed}>
                    <div className={styles.logo} />
                    <Menu
                        theme="dark"
                        mode="inline"
                        className={styles.menu}
                        selectedKeys={[location.pathname]}
                    >
                        {routeList.map(item => {
                            return (
                                <Menu.Item key={item.path}>
                                    <Link
                                        key={item.path}
                                        to={`${item.path}?${stringifyQuerystring()}`}
                                    >
                                        <SettingOutlined />
                                        <span>{item.title}</span>
                                    </Link>
                                </Menu.Item>
                            );
                        })}
                    </Menu>
                </Sider>
                <Layout>
                    <Header style={{ background: '#fff', padding: 0 }}>
                        {collapsed ? (
                            <MenuUnfoldOutlined
                                className={styles.trigger}
                                onClick={() => setCollapsed(oldValue => !oldValue)}
                            />
                        ) : (
                            <MenuFoldOutlined
                                className={styles.trigger}
                                onClick={() => setCollapsed(oldValue => !oldValue)}
                            />
                        )}
                    </Header>
                    <Content
                        style={{
                            margin: '16px 16px',
                            background: '#fff',
                            minHeight: 280,
                        }}
                    >
                        <Outlet/>
                    </Content>
                </Layout>
            </Layout>
    );
};

export default Management;
