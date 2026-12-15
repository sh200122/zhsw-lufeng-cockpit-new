import { useState } from 'react';
import dayjs from 'dayjs';
import { DateRangePicker } from '@vtx/ui';

export default function () {
  const [value, setValue] = useState(() => [
    dayjs('2026-06-01'),
    dayjs('2026-07-12'),
  ]);

  const [value2, setValue2] = useState(() => [
    dayjs('2026-06-01'),
    dayjs('2026-07-01'),
  ]);

  const [value3, setValue3] = useState(() => [
    dayjs('2024-01-01'),
    dayjs('2026-01-01'),
  ]);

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
      <DateRangePicker
        value={value}
        width={220}
        onChange={(dates, dayjsValues) => {
          if (dayjsValues) {
            setValue(dayjsValues);
          }
        }}
      />
      <DateRangePicker
        value={value2}
        picker="month"
        maxMonths={12}
        width={170}
        onChange={(dates, dayjsValues) => {
          if (dayjsValues) {
            setValue2(dayjsValues);
          }
        }}
      />
      <DateRangePicker
        value={value3}
        picker="year"
        width={130}
        onChange={(dates, dayjsValues) => {
          if (dayjsValues) {
            setValue3(dayjsValues);
          }
        }}
      />
    </div>
  );
}
