const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .replace(
    /import \{[\s\S]*?\} from '\.\.\/UserProfileBasicInfor\/logic';/,
    `const USER_PROFILE_BASIC_INFOR_USER_IDS = ['00019845'];
function resolveWaterUserPhone(user) {
  if (!user || typeof user !== 'object') {
    return undefined;
  }
  const candidates = [
    user.phone,
    user.mobile,
    user.contactPhone,
    user.linkPhone,
    user.telephone,
    user.tel,
    user.userPhone,
    user.contactMobile,
    user.phoneNumber,
  ];
  const phone = candidates.find(
    (value) => value != null && String(value).trim() !== '',
  );
  return phone != null ? String(phone).trim() : undefined;
}`,
  )
  .concat(`
module.exports = {
  COCKPIT_SCREEN_CANVAS_SELECTOR,
  USER_WATER_BEHAVIOR_MODAL_TITLE,
  buildUserWaterBehaviorProfileContext,
  resolvePortalContainer,
};
`);
const tempPath = path.join(os.tmpdir(), `user-water-behavior-modal-logic-${Date.now()}.cjs`);
fs.writeFileSync(tempPath, transformed);
const logic = require(tempPath);
fs.unlinkSync(tempPath);

assert.equal(logic.USER_WATER_BEHAVIOR_MODAL_TITLE, '用户画像');
assert.equal(logic.COCKPIT_SCREEN_CANVAS_SELECTOR, '.cockpit-screen-canvas');

assert.equal(logic.resolvePortalContainer(null), null);
assert.equal(logic.resolvePortalContainer(undefined), null);

const canvas = { id: 'canvas' };
const body = { id: 'body' };
const documentWithCanvas = {
  body,
  querySelector(selector) {
    if (selector === logic.COCKPIT_SCREEN_CANVAS_SELECTOR) {
      return canvas;
    }
    return null;
  },
};

assert.equal(logic.resolvePortalContainer(documentWithCanvas), canvas);

const documentWithoutCanvas = {
  body,
  querySelector() {
    return null;
  },
};

assert.equal(logic.resolvePortalContainer(documentWithoutCanvas), body);

assert.deepEqual(
  logic.buildUserWaterBehaviorProfileContext({
    user: {
      id: 'u-1',
      code: '00019845',
      phone: '13800000000',
    },
  }),
  {
    userId: 'u-1',
    phone: '13800000000',
    waterUserCode: '00019845',
  },
);

assert.deepEqual(
  logic.buildUserWaterBehaviorProfileContext({}, { fallbackUserId: 'fallback-id' }),
  {
    userId: 'fallback-id',
    phone: undefined,
    waterUserCode: 'fallback-id',
  },
);

assert.deepEqual(
  logic.buildUserWaterBehaviorProfileContext({}, { waterUserCode: '00019845' }),
  {
    userId: '00019845',
    phone: undefined,
    waterUserCode: '00019845',
  },
);

console.log('UserWaterBehaviorModal logic tests passed');
