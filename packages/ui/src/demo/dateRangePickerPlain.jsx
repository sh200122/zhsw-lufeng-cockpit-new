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
        variant="plain"
        picker="date"
        value={value}
        width={260}
        onChange={(dates, dayjsValues) => {
          if (dayjsValues) {
            setValue(dayjsValues);
          }
        }}
      />
      <DateRangePicker
        variant="plain"
        picker="month"
        value={value2}
        width={210}
        onChange={(dates, dayjsValues) => {
          if (dayjsValues) {
            setValue2(dayjsValues);
          }
        }}
      />
      <DateRangePicker
        variant="plain"
        picker="year"
        value={value3}
        width={150}
        onChange={(dates, dayjsValues) => {
          if (dayjsValues) {
            setValue3(dayjsValues);
          }
        }}
      />
    </div>
  );
}
