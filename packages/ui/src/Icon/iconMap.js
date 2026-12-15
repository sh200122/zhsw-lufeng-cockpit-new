const iconMap = {};

const req = require.context('./assets', false, /\.(png|jpe?g|svg|gif|webp)$/i);
req.keys().forEach((key) => {
  const name = key.replace(/^\.\//, '').replace(/\.[^.]+$/, '');
  iconMap[name] = req(key);
});

export function registerIcons(icons) {
  Object.assign(iconMap, icons);
}

export default iconMap;
