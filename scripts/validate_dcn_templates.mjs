#!/usr/bin/env node
// Strict schema & design validator for Daily CS Nades `.fcgt` templates against
// FilmCraft f34bf13 (`crates/project/src/{gtemplate,graphic,effect,keyframe,graphic_design}.rs`).
'use strict';

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE_DIR = path.join(ROOT, 'assets', 'templates', 'daily-cs-nades');
const GRAPHIC_RS = fs.readFileSync(path.join(ROOT, 'crates', 'project', 'src', 'graphic.rs'), 'utf8');
const GTEMPLATE_RS = fs.readFileSync(path.join(ROOT, 'crates', 'project', 'src', 'gtemplate.rs'), 'utf8');

const TICKS_PER_SECOND = 254_016_000_000;
const EXPECTED_DURATION_TICKS = 4 * TICKS_PER_SECOND; // 4.000 s = 240 frames @ 60 fps
const BUNDLED_INTER_STYLES = new Set(['Regular', 'Medium', 'SemiBold', 'Bold', 'Italic']);

// Extract declared parameter names and types directly from crates/project/src/graphic.rs.
function parseGraphicParamSchema(src) {
  const fnBody = (name) => {
    const start = src.indexOf(`fn ${name}(`);
    assert.ok(start !== -1, `missing fn ${name} in graphic.rs`);
    let depth = 0;
    let bodyStart = -1;
    for (let i = start; i < src.length; i++) {
      if (src[i] === '{') {
        if (depth === 0) bodyStart = i;
        depth++;
      } else if (src[i] === '}') {
        depth--;
        if (depth === 0) return src.slice(bodyStart, i + 1);
      }
    }
    throw new Error(`unterminated fn ${name}`);
  };

  const extractParams = (block) => {
    const map = new Map();
    const patterns = [
      [/\bfl\(\s*"([^"]+)"/g, 'Float'],
      [/\bbo\(\s*"([^"]+)"/g, 'Bool'],
      [/\bco\(\s*"([^"]+)"/g, 'Color'],
      [/\bchc\(\s*"([^"]+)"/g, 'Choice'],
      [/\btx\(\s*"([^"]+)"/g, 'Text'],
      [/\bp\(\s*"([^"]+)"[^;]*?ParamValue::(Float|Vec2|Color|Bool|Choice|Text|Curve)/g, '$2'],
    ];
    for (const [re, kind] of patterns) {
      for (const m of block.matchAll(re)) {
        map.set(m[1], kind === '$2' ? m[2] : kind);
      }
    }
    return map;
  };

  const common = new Map([...extractParams(fnBody('appearance')), ...extractParams(fnBody('transform'))]);
  const layerDefs = fnBody('layer_defs');
  const shapeSplit = layerDefs.indexOf('SHAPE_LAYER');
  assert.ok(shapeSplit !== -1, 'missing SHAPE_LAYER in layer_defs');
  const textParams = new Map([...common, ...extractParams(layerDefs.slice(0, shapeSplit))]);
  const shapeParams = new Map([...common, ...extractParams(layerDefs.slice(shapeSplit))]);
  return { graphic_text: textParams, graphic_shape: shapeParams };
}

function assertParamValue(variant, value, ctx) {
  assert.equal(typeof value, 'object', `${ctx}: Param must be object`);
  assert.ok(value !== null && 'value' in value, `${ctx}: Param missing value`);
  const allowedParamKeys = new Set(['value', 'keyframes']);
  for (const k of Object.keys(value)) {
    assert.ok(allowedParamKeys.has(k), `${ctx}: unknown Param key ${k}`);
  }
  const pv = value.value;
  assert.equal(typeof pv, 'object', `${ctx}: ParamValue must be object`);
  const variants = Object.keys(pv);
  assert.deepEqual(variants, [variant], `${ctx}: expected ParamValue::${variant}, got ${JSON.stringify(variants)}`);
  const inner = pv[variant];
  switch (variant) {
    case 'Float':
      assert.ok(typeof inner === 'number' && Number.isFinite(inner), `${ctx}: Float must be finite number`);
      break;
    case 'Vec2':
      assert.ok(
        inner && typeof inner.x === 'number' && Number.isFinite(inner.x) && typeof inner.y === 'number' && Number.isFinite(inner.y),
        `${ctx}: Vec2 must have finite x, y`,
      );
      break;
    case 'Color':
      assert.ok(
        Array.isArray(inner) && inner.length === 4 && inner.every((n) => typeof n === 'number' && n >= 0 && n <= 1),
        `${ctx}: Color must be [f32; 4] in 0..=1`,
      );
      break;
    case 'Bool':
      assert.equal(typeof inner, 'boolean', `${ctx}: Bool must be boolean`);
      break;
    case 'Choice':
      assert.ok(Number.isInteger(inner) && inner >= 0, `${ctx}: Choice must be non-negative u32`);
      break;
    case 'Text':
      assert.equal(typeof inner, 'string', `${ctx}: Text must be string`);
      break;
    case 'Curve':
      assert.ok(Array.isArray(inner), `${ctx}: Curve must be array`);
      break;
    default:
      assert.fail(`${ctx}: unexpected variant ${variant}`);
  }
}

const schema = parseGraphicParamSchema(GRAPHIC_RS);
assert.ok(GTEMPLATE_RS.includes('pub const TEMPLATE_FORMAT: &str = "filmcraft.graphicsTemplate";'));
assert.ok(GTEMPLATE_RS.includes('pub const TEMPLATE_VERSION: u32 = 1;'));
assert.equal(schema.graphic_text.size, 53, 'graphic_text parameter count');
assert.equal(schema.graphic_shape.size, 40, 'graphic_shape parameter count');

const ALLOWED_TOP_KEYS = new Set([
  'format',
  'version',
  'id',
  'name',
  'category',
  'description',
  'author',
  'license',
  'tags',
  'canvas',
  'duration',
  'layers',
  'graphic',
  'controls',
  'resources',
]);
const ALLOWED_LAYER_KEYS = new Set(['effect', 'enabled', 'params', 'masks', 'post_fader', 'essential', 'layer', 'analysis']);
const ALLOWED_GRAPHIC_KEYS = new Set(['roll', 'intro', 'outro', 'designIn', 'designDuration', 'template']);
const ALLOWED_CONTROL_KEYS = new Set(['id', 'name', 'kind', 'layer', 'param', 'min', 'max']);

function validateTemplate(file, expectedCanvas, checkShortBand) {
  const fullPath = path.join(TEMPLATE_DIR, file);
  const raw = fs.readFileSync(fullPath);
  assert.ok(!(raw[0] === 0x50 && raw[1] === 0x4b), `${file}: must not be a ZIP/.mogrt`);
  assert.ok(!raw.includes(0x0d), `${file}: must use LF line endings (* -text)`);

  const doc = JSON.parse(raw.toString('utf8'));
  for (const k of Object.keys(doc)) {
    assert.ok(ALLOWED_TOP_KEYS.has(k), `${file}: unknown top-level field ${k}`);
  }
  assert.equal(doc.format, 'filmcraft.graphicsTemplate', `${file}: format`);
  assert.equal(doc.version, 1, `${file}: version`);
  assert.ok(typeof doc.name === 'string' && doc.name.trim().length > 0, `${file}: name`);
  assert.deepEqual(doc.canvas, expectedCanvas, `${file}: canvas`);
  assert.equal(doc.duration, EXPECTED_DURATION_TICKS, `${file}: duration must be exact 4.000 s (1016064000000 ticks)`);
  assert.equal(doc.duration / (TICKS_PER_SECOND / 60), 240, `${file}: exact 240 frames @ 60 fps`);

  // Trap T-58: zero embedded fonts.
  if (doc.resources !== undefined) {
    assert.deepEqual(doc.resources.fonts ?? [], [], `${file}: must have zero embedded fonts`);
  }

  // GraphicMeta.
  for (const k of Object.keys(doc.graphic)) {
    assert.ok(ALLOWED_GRAPHIC_KEYS.has(k), `${file}: unknown GraphicMeta key ${k}`);
  }
  assert.equal(doc.graphic.intro, 0);
  assert.equal(doc.graphic.outro, 0);
  assert.equal(doc.graphic.designIn, 0);
  assert.equal(doc.graphic.designDuration, 0);

  // Layers.
  assert.ok(Array.isArray(doc.layers) && doc.layers.length > 0, `${file}: layers non-empty`);
  const byUid = new Map();
  let hasStrikeOrange = false;

  for (const [i, layer] of doc.layers.entries()) {
    for (const k of Object.keys(layer)) {
      assert.ok(ALLOWED_LAYER_KEYS.has(k), `${file}: layer[${i}] unknown key ${k}`);
    }
    assert.ok(layer.effect === 'graphic_text' || layer.effect === 'graphic_shape', `${file}: layer[${i}] invalid effect ${layer.effect}`);
    assert.equal(layer.enabled, true, `${file}: layer[${i}] enabled`);
    const uid = layer.layer?.uid;
    assert.ok(Number.isInteger(uid) && uid > 0, `${file}: layer[${i}] missing positive uid`);
    assert.ok(!byUid.has(uid), `${file}: duplicate uid ${uid}`);
    byUid.set(uid, layer);

    const expectedParams = schema[layer.effect];
    const actualKeys = Object.keys(layer.params);
    assert.deepEqual(actualKeys, [...actualKeys].sort(), `${file}: layer[${i}] params must be sorted like BTreeMap`);
    assert.deepEqual(actualKeys, [...expectedParams.keys()].sort(), `${file}: layer[${i}] exact parameter set mismatch`);
    for (const [pk, variant] of expectedParams.entries()) {
      assertParamValue(variant, layer.params[pk], `${file}:layer[${i}](${layer.effect}).${pk}`);
    }

    if (layer.effect === 'graphic_text') {
      assert.equal(layer.params.font.value.Text, 'Inter', `${file}: layer[${i}] must use built-in Inter font`);
      const style = layer.params.font_style.value.Text;
      assert.ok(BUNDLED_INTER_STYLES.has(style), `${file}: layer[${i}] style ${style} must be bundled Inter style`);
      assert.equal(layer.layer.runs, undefined, `${file}: layer[${i}] unexpected style runs`);
    } else {
      const [r, g, b] = layer.params.fill_color.value.Color;
      if (Math.round(r * 255) === 0xf9 && Math.round(g * 255) === 0x73 && Math.round(b * 255) === 0x16) {
        hasStrikeOrange = true;
      }
    }

    if (checkShortBand) {
      const y = layer.params.position.value.Vec2.y;
      if (layer.effect === 'graphic_shape') {
        const h = layer.params.size.value.Vec2.y;
        const top = y - h / 2;
        const bottom = y + h / 2;
        assert.ok(top >= 1300 && bottom <= 1500, `${file}: shape ${layer.params.name.value.Text} y=${top}..${bottom} outside 1300..1500`);
      } else {
        const sz = layer.params.size.value.Float;
        const top = y - sz;
        const bottom = y + sz * 0.3;
        assert.ok(top >= 1300 && bottom <= 1500, `${file}: text ${layer.params.name.value.Text} y=${top}..${bottom} outside 1300..1500`);
      }
    }
  }

  assert.ok(hasStrikeOrange, `${file}: missing #f97316 Strike orange accent bar`);

  // Controls: exact 4 parameter bindings Callout, Player, Team, Throw.
  assert.equal(doc.controls.length, 4, `${file}: expected exact 4 controls`);
  const controlNames = doc.controls.map((c) => c.name);
  assert.deepEqual(controlNames, ['Callout', 'Player', 'Team', 'Throw'], `${file}: control names`);
  const seenIds = new Set();
  const seenLayers = new Set();
  for (const c of doc.controls) {
    for (const k of Object.keys(c)) {
      assert.ok(ALLOWED_CONTROL_KEYS.has(k), `${file}: unknown control key ${k}`);
    }
    assert.match(c.id, /^[a-z0-9_-]+$/, `${file}: control id ${c.id}`);
    assert.ok(!seenIds.has(c.id), `${file}: duplicate control id ${c.id}`);
    seenIds.add(c.id);
    assert.equal(c.kind, 'text', `${file}: control ${c.name} kind`);
    assert.equal(c.param, 'text', `${file}: control ${c.name} param`);
    const target = byUid.get(c.layer);
    assert.ok(target, `${file}: control ${c.name} targets missing layer ${c.layer}`);
    assert.equal(target.effect, 'graphic_text', `${file}: control ${c.name} must target graphic_text`);
    assert.ok('text' in target.params, `${file}: control ${c.name} target missing param text`);
    assert.ok(!seenLayers.has(c.layer), `${file}: duplicate control target layer ${c.layer}`);
    seenLayers.add(c.layer);
  }

  console.log(`PASS ${file}: canvas=${expectedCanvas.join('x')}, duration=4.000s (240f@60fps), layers=${doc.layers.length}, controls=[${controlNames.join(', ')}], font=Inter-only, embeddedFonts=0`);
}

validateTemplate('dcn-lower-third.fcgt', [1920, 1080], false);
validateTemplate('dcn-short-title.fcgt', [1080, 1920], true);
