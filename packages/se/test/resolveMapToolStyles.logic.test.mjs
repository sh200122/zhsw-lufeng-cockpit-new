import assert from 'node:assert/strict';
import {
  resolveLayerControlStyle,
  resolveLayerSearchStyle,
  resolveLegendStyle,
} from '../src/Map/resolveMapToolStyles.js';

const toolsConfig = {
  layerControl: { style: { left: 20, bottom: 18 } },
  legend: { style: { right: 24, bottom: 18 } },
};

const layerControlResult = resolveLayerControlStyle({
  toolsConfig,
  layerControl: { style: { top: 36 } },
  layerControlStyle: { left: 48 },
});

assert.equal(layerControlResult.style.position, 'absolute');
assert.equal(layerControlResult.style.top, 36);
assert.equal(layerControlResult.style.left, 48);
assert.equal(layerControlResult.style.bottom, 18);
assert.equal(layerControlResult.layerControlProps.style, undefined);

const containerResult = resolveLayerControlStyle({
  toolsConfig,
  layerControlContainer: {},
  layerControlStyle: { left: 12 },
});

assert.equal(containerResult.style.pointerEvents, 'auto');
assert.equal(containerResult.style.left, 12);

const searchResult = resolveLayerSearchStyle({
  layerSearchStyle: { top: 80 },
});

assert.equal(searchResult.useSeparateMount, true);
assert.equal(searchResult.style.top, 80);

const stackedSearchResult = resolveLayerSearchStyle({});
assert.equal(stackedSearchResult.useSeparateMount, false);

const legendResult = resolveLegendStyle({
  toolsConfig,
  legendStyle: { left: 60 },
  legendContainer: {},
});

assert.equal(legendResult.pointerEvents, 'auto');
assert.equal(legendResult.left, 60);
assert.equal(legendResult.right, 24);
assert.equal(legendResult.bottom, 18);

console.log('resolveMapToolStyles.logic.test.mjs passed');
