import { useEffect, useState } from 'react';
import { ConfigProvider } from 'antd';
import { Outlet } from 'umi';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import isMoment from 'dayjs/plugin/isMoment';
import localeData from 'dayjs/plugin/localeData';
import weekday from 'dayjs/plugin/weekday';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import weekYear from 'dayjs/plugin/weekYear';
import { LocationInsightApp } from '@vtx/bi-sdk';
import { appLocale } from '@/constants/antdLocale';
import { baseSize } from '@/utils/rem';
import {
  DESIGN_WIDTH,
  DESIGN_HEIGHT,
  getScreenScale,
  isWindowSizeChange,
} from '@/constants/screen';
import './layouts.less';

dayjs.locale('zh-cn');
dayjs.extend(localeData);
dayjs.extend(weekday);
dayjs.extend(isMoment);
dayjs.extend(weekOfYear);
dayjs.extend(weekYear);
dayjs.extend(advancedFormat);

export default function Layout() {
  const [scale, setScale] = useState(() => getScreenScale());

  useEffect(() => {
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;
    let outerWidth = window.outerWidth;
    let outerHeight = window.outerHeight;

    const updateScale = () => {
      if (isWindowSizeChange(outerWidth, outerHeight)) {
        viewportWidth = window.innerWidth;
        viewportHeight = window.innerHeight;
        outerWidth = window.outerWidth;
        outerHeight = window.outerHeight;
      }
      setScale(getScreenScale(viewportWidth, viewportHeight));
    };

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <ConfigProvider locale={appLocale}>
      <LocationInsightApp
      style={{
        width: '100%',
        height: '100%',
      }}
      initialGlobalState={{
        baseSize,
        designWidth: DESIGN_WIDTH,
        designHeight: DESIGN_HEIGHT,
        targetWidth: DESIGN_WIDTH,
        targetHeight: DESIGN_HEIGHT,
      }}
    >
      <div className="cockpit-screen-shell">
        <div
          className="cockpit-screen-canvas"
          style={{
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          <Outlet />
        </div>
      </div>
    </LocationInsightApp>
    </ConfigProvider>
  );
}
