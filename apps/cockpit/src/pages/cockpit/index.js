import React, { useEffect, useMemo, useState } from 'react';
import { Outlet, history, useLocation } from 'umi';
import { Header } from '@vtx/co';
import { BottomNavButton, Menu } from '@vtx/ui';
import { getUrlParam } from '@vtx/utils';
import http from '@/utils/request';
import { useSetState } from 'ahooks';
import styles from './index.less';

const systemBaseUrl = `${window.location.origin}/layout/#/?systemCode=`;
const systemOptions = [
  { label: '供水综合管理平台', value: '供水综合管理平台' },
  // { label: '智慧管控综合大屏', value: '智慧管控综合大屏' },
  { label: '综合调度系统', value: '综合调度系统', systemCode: 'ZHDDGLXT' },
  { label: '青羊山水厂生产管理系统', value: '青羊山水厂生产管理系统', systemCode: 'SZGLXT' },
  { label: '水质检测管理系统', value: '水质检测管理系统', systemCode: 'SZJCGLXT' },
  { label: '设备全生命周期管理系统', value: '设备全生命周期管理系统', systemCode: 'SBQSMZQGLXT' },
  { label: '青羊山水厂PAC智能加药管理系统', value: '青羊山水厂PAC智能加药管理系统', systemCode: 'PACZNJYGLXT' },
  { label: '管网地理信息系统', value: '管网地理信息系统', systemCode: 'GWDLXXXT' },
  { label: '管网巡检养护系统', value: '管网巡检养护系统', systemCode: 'GWXJYHXT' },
  { label: 'DMA分区漏损管理系统', value: 'DMA分区漏损管理系统', systemCode: 'DMAFQLSGLXT' },
  { label: '采购管理系统', value: '采购管理系统', systemCode: 'CGGLXT' },
  { label: '工单处置全流程管理系统', value: '工单处置全流程管理系统', systemCode: 'GDCZQLCGLXT' },
  { label: '物资出入库管理系统', value: '物资出入库管理系统', systemCode: 'WZCRKGLXT' },
  { label: '工程管理系统', value: '工程管理系统', systemCode: 'GCGLXT' },
  {
    label: '智慧营销管理系统',
    value: '智慧营销管理系统',
    url: 'https://yx.gspt.lfgps.cn/#/home/index',
  },
  {
    label: '智慧客服管理系统',
    value: '智慧客服管理系统',
    url: 'https://kf.gspt.lfgps.cn/#/home/index',
  },
];
const renderedSystemOptions = systemOptions.map((item) => ({
  ...item,
  disabled: !item.url && !item.systemCode,
}));
const defaultSystemValue = '供水综合管理平台';
const systemMenuItems = renderedSystemOptions.map((item) => ({
  key: item.value,
  label: item.label,
  ...item,
}));

const FALLBACK_MENU_LIST = [
  {
    key: 'dataAssetCockpit',
    label: '数据总览',
    attributes: { url: '/cockpit/dataAssetCockpit' },
  },
  {
    key: 'waterSupplyDispatch',
    label: '供水调度',
    attributes: { url: '/cockpit/waterSupplyDispatch' },
  },
  {
    key: 'precisionMarketing',
    label: '精准营销',
    attributes: { url: '/cockpit/precisionMarketing' },
  },
  {
    key: 'efficientMarketing',
    label: '高效经营',
    attributes: { url: '/cockpit/efficientMarketing' },
  },
  {
    key: 'serviceQuality',
    label: '服务提质',
    attributes: { url: '/cockpit/serviceQuality' },
  },
];

function navigateToMenuItem(item) {
  const url = item?.attributes?.url;
  if (!url) {
    return;
  }
  if (/^https?:\/\//i.test(url)) {
    window.location.href = url;
    return;
  }
  const path = url.split('#').pop()?.split('?')[0] || url;
  history.push(path.startsWith('/') ? path : `/${path}`);
}

function normalizeMenuPath(url = '') {
  return url.split('#').pop()?.split('?')[0] || url;
}

function matchMenuKeyByPath(menuList, path) {
  if (!path || !menuList?.length) {
    return '';
  }

  let matched = '';

  const walk = (items) => {
    items.forEach((item) => {
      const menuPath = normalizeMenuPath(item.attributes?.url);
      if (
        menuPath &&
        (path === menuPath ||
          path.endsWith(menuPath) ||
          menuPath.endsWith(path) ||
          path.indexOf(menuPath) > -1 ||
          menuPath.indexOf(path) > -1)
      ) {
        matched = item.key;
      }
      if (item.children?.length) {
        walk(item.children);
      }
    });
  };

  walk(menuList);
  return matched;
}

function resolveActiveKey(menuList, path, clickedKey) {
  const routeKey =
    matchMenuKeyByPath(menuList, path) ||
    matchMenuKeyByPath(FALLBACK_MENU_LIST, path);

  return routeKey || clickedKey || menuList[0]?.key || '';
}

export default function CockpitLayout() {
  const { groupCode = 'BIHW', hiddenNav = 'true' } = getUrlParam();
  const location = useLocation();
  const pathname = location.pathname || '';
  const [hideBottomNav, setHideBottomNav] = useState(false);
  const [state, setState] = useSetState({
    menuList: [],
    currentKey: '',
  });

  const outletContext = useMemo(
    () => ({
      setHideBottomNav,
    }),
    [setHideBottomNav],
  );

  useEffect(() => {
    http.get('/cloud/sjzt-reborn/api/v101/navigationConfiguration/tree', {
      body: {
        groupCode,
      },
    }).then((res) => {
      if (res?.result === 0) {
        const data =
          res.data?.children
            ?.filter((item) => !item.attributes?.hidden)
            ?.map((ele) => ({
              ...ele,
              label: ele.name,
            })) || [];
        setState({
          menuList: data,
        });
      }
    });
  }, [groupCode, setState]);

  const menuList =
    state.menuList.length > 0 ? state.menuList : FALLBACK_MENU_LIST;
  const activeKey = useMemo(
    () => resolveActiveKey(menuList, pathname, state.currentKey),
    [menuList, pathname, state.currentKey],
  );

  const onSystemChange = (value) => {
    const option = renderedSystemOptions.find((item) => item.value === value);
    if (!option || option.disabled) {
      return;
    }
    const targetUrl =
      option.url ||
      (option.systemCode
        ? `${systemBaseUrl}${encodeURIComponent(option.systemCode)}`
        : '');
    if (targetUrl) {
      window.location.href = targetUrl;
    }
  };

  return (
    <div className={styles.page}>
      <Header className={styles.header} />
      <Menu
        className={styles.systemMenu}
        items={systemMenuItems}
        defaultValue={defaultSystemValue}
        width={232}
        height={54}
        onChange={onSystemChange}
      />
      <div className={styles.content}>
        <Outlet context={outletContext} />
      </div>
      <div className={styles.footerBg} aria-hidden />
      {hiddenNav === 'true' && menuList.length > 0 && !hideBottomNav ? (
        <div className={styles.bottomNav}>
          {menuList.map((item) => (
            <BottomNavButton
              key={item.key}
              label={item.label}
              active={item.key === activeKey}
              onClick={() => {
                setState({ currentKey: item.key });
                navigateToMenuItem(item);
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
