import React from 'react';
import ModalWrap from '@/components/ModalWrap';
import DispatchOrder from './DispatchOrder';

const ModalContent = {
  dispatchOrder: DispatchOrder,
};

export default function CockpitModal(props) {
  const { title, modalType, width, onCancel, ...otherProps } = props;
  const Component = ModalContent[modalType];

  if (!Component) {
    return null;
  }

  return (
    <ModalWrap
      visible
      title={title}
      width={width || 1180}
      height={580}
      onClose={onCancel}
      {...otherProps}
    >
      <Component {...props} />
    </ModalWrap>
  );
}
