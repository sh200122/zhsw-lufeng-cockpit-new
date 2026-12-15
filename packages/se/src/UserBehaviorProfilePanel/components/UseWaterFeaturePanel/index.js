import React from 'react';
import UserWaterFeature from '../../../UserWaterFeature';

export default function UseWaterFeaturePanel(props) {
  const { data, userId } = props;

  return <UserWaterFeature model={data} userId={userId} />;
}
