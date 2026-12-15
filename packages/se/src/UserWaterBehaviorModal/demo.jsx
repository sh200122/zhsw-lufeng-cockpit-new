import React, { useState } from 'react';
import { UserWaterBehaviorModal } from '@vtx/se';

export default function Demo() {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="cockpit-screen-canvas"
      style={{
        position: 'relative',
        minHeight: 820,
        background: '#06162d',
        padding: 24,
      }}
    >
      <button type="button" onClick={() => setVisible(true)}>
        打开用户画像弹窗
      </button>
      <UserWaterBehaviorModal
        visible={visible}
        userId="00019845"
        waterUserCode="00019845"
        onClose={() => setVisible(false)}
      />
    </div>
  );
}
