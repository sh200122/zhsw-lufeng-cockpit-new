import React, { useEffect, useMemo, useState } from 'react';
import { MarketingContainer } from '@vtx/co';
import { Text } from '@vtx/ui';
import { fetchUserProfileBasicInforData } from '../service/service';
import {
  buildUserProfileBasicInforColumns,
  buildUserProfileBasicInforData,
  DEFAULT_USER_PROFILE_BASIC_INFOR_DATA,
  resolveUserProfileBasicInforSource,
  USER_PROFILE_BASIC_INFOR_TITLE,
} from './logic';
import './index.less';

const prefix = 'se-user-profile-basic-infor';

function FieldItem({ item }) {
  return (
    <div className={`${prefix}-field`}>
      <Text text={item.label} className={`${prefix}-field-label`} />
      <Text text="：" className={`${prefix}-field-colon`} />
      <Text
        text={item.value}
        className={`${prefix}-field-value${item.ellipsis ? ` ${prefix}-field-value-ellipsis` : ''}`}
        title={typeof item.value === 'string' ? item.value : undefined}
      />
    </div>
  );
}

export default function UserProfileBasicInfor(props) {
  const { data, title = USER_PROFILE_BASIC_INFOR_TITLE, className = '' } = props;
  const [remoteData, setRemoteData] = useState(DEFAULT_USER_PROFILE_BASIC_INFOR_DATA);

  useEffect(() => {
    if (data) {
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      const response = await fetchUserProfileBasicInforData();

      if (cancelled) {
        return;
      }

      const source = resolveUserProfileBasicInforSource(response);
      setRemoteData(buildUserProfileBasicInforData(source));
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [data]);

  const columns = useMemo(
    () => buildUserProfileBasicInforColumns(data || remoteData),
    [data, remoteData],
  );

  return (
    <MarketingContainer
      title={title}
      width={692}
      height={274}
      className={`${prefix}${className ? ` ${className}` : ''}`}
      bodyClassName={`${prefix}-body`}
    >
      <div className={`${prefix}-columns`}>
        {columns.map((column, columnIndex) => (
          <div key={`column-${columnIndex}`} className={`${prefix}-column`}>
            {column.map((item) => (
              <FieldItem key={item.key} item={item} />
            ))}
          </div>
        ))}
      </div>
    </MarketingContainer>
  );
}
