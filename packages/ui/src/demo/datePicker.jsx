import { useState } from 'react';
import dayjs from 'dayjs';
import { DatePicker } from '@vtx/ui';

export default function () {
  const [value, setValue] = useState(() => dayjs().startOf('year'));
  const [picker, setPicker] = useState('year');

  return (
    <div
      style={{
        padding: 16,
        background: '#06162d',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <DatePicker
        value={value}
        onChange={(date, dayjsValue) => setValue(dayjsValue)}
        onPickerChange={setPicker}
      />
      <DatePicker
        picker={picker}
        value={value}
        onChange={(date, dayjsValue) => setValue(dayjsValue)}
      />
      <DatePicker
        value={value}
        variant="plain"
        onChange={(date, dayjsValue) => setValue(dayjsValue)}
        onPickerChange={setPicker}
      />
      {/* <DatePicker
        picker={picker}
        variant="plain"
        value={value}
        onChange={(date, dayjsValue) => setValue(dayjsValue)}
      /> */}
    </div>
  );
}
