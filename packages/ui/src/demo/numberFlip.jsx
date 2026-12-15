import { NumberFlip } from '@vtx/ui';

export default function (props) {
  return (
    <NumberFlip
      value={100.001}
      style={{
        'font-family': 'Barlow',
        'font-weight': 'bold',
        'font-size': '24px',
        color: '#89C96A',
        background: 'linear-gradient(0deg, #0DE66E 0.29296875%, #FFFFFF 100%)',
        '-webkit-background-clip': 'text',
        '-webkit-text-fill-color': 'transparent',
      }}
    />
  );
}
