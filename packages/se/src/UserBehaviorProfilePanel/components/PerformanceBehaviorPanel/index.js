import React from 'react';
import UserPerformanceBehavior from '../../../UserPerformanceBehavior';

export default function PerformanceBehaviorPanel(props) {
  const { data, userId } = props;

  return <UserPerformanceBehavior model={data} userId={userId} />;
}
