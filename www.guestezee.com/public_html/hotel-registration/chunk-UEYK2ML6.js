import {
  PaymentDetailsService
} from "./chunk-ZFCR5HGX.js";
import {
  BookingsService
} from "./chunk-5IDI5PWY.js";
import {
  ProfileService
} from "./chunk-YDAI2WXK.js";
import {
  ServiceDetailService
} from "./chunk-3KD4GMJ2.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-O7D6NJJE.js";
import {
  AlertsComponent
} from "./chunk-2HTMAS4Y.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  TaskManagementService
} from "./chunk-FHF2VVDQ.js";
import {
  HotelListService
} from "./chunk-UOBIZS2T.js";
import {
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  CommonModule,
  DatePipe,
  DecimalPipe,
  ElementRef,
  HttpClient,
  HttpHeaders,
  NgClass,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  catchError,
  forkJoin,
  map,
  of,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// node_modules/@kurkle/color/dist/color.esm.js
function round(v) {
  return v + 0.5 | 0;
}
var lim = (v, l, h) => Math.max(Math.min(v, h), l);
function p2b(v) {
  return lim(round(v * 2.55), 0, 255);
}
function n2b(v) {
  return lim(round(v * 255), 0, 255);
}
function b2n(v) {
  return lim(round(v / 2.55) / 100, 0, 1);
}
function n2p(v) {
  return lim(round(v * 100), 0, 100);
}
var map$1 = {
  0: 0,
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  A: 10,
  B: 11,
  C: 12,
  D: 13,
  E: 14,
  F: 15,
  a: 10,
  b: 11,
  c: 12,
  d: 13,
  e: 14,
  f: 15
};
var hex = [..."0123456789ABCDEF"];
var h1 = (b) => hex[b & 15];
var h2 = (b) => hex[(b & 240) >> 4] + hex[b & 15];
var eq = (b) => (b & 240) >> 4 === (b & 15);
var isShort = (v) => eq(v.r) && eq(v.g) && eq(v.b) && eq(v.a);
function hexParse(str) {
  var len = str.length;
  var ret;
  if (str[0] === "#") {
    if (len === 4 || len === 5) {
      ret = {
        r: 255 & map$1[str[1]] * 17,
        g: 255 & map$1[str[2]] * 17,
        b: 255 & map$1[str[3]] * 17,
        a: len === 5 ? map$1[str[4]] * 17 : 255
      };
    } else if (len === 7 || len === 9) {
      ret = {
        r: map$1[str[1]] << 4 | map$1[str[2]],
        g: map$1[str[3]] << 4 | map$1[str[4]],
        b: map$1[str[5]] << 4 | map$1[str[6]],
        a: len === 9 ? map$1[str[7]] << 4 | map$1[str[8]] : 255
      };
    }
  }
  return ret;
}
var alpha = (a, f) => a < 255 ? f(a) : "";
function hexString(v) {
  var f = isShort(v) ? h1 : h2;
  return v ? "#" + f(v.r) + f(v.g) + f(v.b) + alpha(v.a, f) : void 0;
}
var HUE_RE = /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function hsl2rgbn(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = (n, k = (n + h / 30) % 12) => l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  return [f(0), f(8), f(4)];
}
function hsv2rgbn(h, s, v) {
  const f = (n, k = (n + h / 60) % 6) => v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
  return [f(5), f(3), f(1)];
}
function hwb2rgbn(h, w, b) {
  const rgb = hsl2rgbn(h, 1, 0.5);
  let i;
  if (w + b > 1) {
    i = 1 / (w + b);
    w *= i;
    b *= i;
  }
  for (i = 0; i < 3; i++) {
    rgb[i] *= 1 - w - b;
    rgb[i] += w;
  }
  return rgb;
}
function hueValue(r, g, b, d, max) {
  if (r === max) {
    return (g - b) / d + (g < b ? 6 : 0);
  }
  if (g === max) {
    return (b - r) / d + 2;
  }
  return (r - g) / d + 4;
}
function rgb2hsl(v) {
  const range = 255;
  const r = v.r / range;
  const g = v.g / range;
  const b = v.b / range;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h, s, d;
  if (max !== min) {
    d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = hueValue(r, g, b, d, max);
    h = h * 60 + 0.5;
  }
  return [h | 0, s || 0, l];
}
function calln(f, a, b, c) {
  return (Array.isArray(a) ? f(a[0], a[1], a[2]) : f(a, b, c)).map(n2b);
}
function hsl2rgb(h, s, l) {
  return calln(hsl2rgbn, h, s, l);
}
function hwb2rgb(h, w, b) {
  return calln(hwb2rgbn, h, w, b);
}
function hsv2rgb(h, s, v) {
  return calln(hsv2rgbn, h, s, v);
}
function hue(h) {
  return (h % 360 + 360) % 360;
}
function hueParse(str) {
  const m = HUE_RE.exec(str);
  let a = 255;
  let v;
  if (!m) {
    return;
  }
  if (m[5] !== v) {
    a = m[6] ? p2b(+m[5]) : n2b(+m[5]);
  }
  const h = hue(+m[2]);
  const p1 = +m[3] / 100;
  const p2 = +m[4] / 100;
  if (m[1] === "hwb") {
    v = hwb2rgb(h, p1, p2);
  } else if (m[1] === "hsv") {
    v = hsv2rgb(h, p1, p2);
  } else {
    v = hsl2rgb(h, p1, p2);
  }
  return {
    r: v[0],
    g: v[1],
    b: v[2],
    a
  };
}
function rotate(v, deg) {
  var h = rgb2hsl(v);
  h[0] = hue(h[0] + deg);
  h = hsl2rgb(h);
  v.r = h[0];
  v.g = h[1];
  v.b = h[2];
}
function hslString(v) {
  if (!v) {
    return;
  }
  const a = rgb2hsl(v);
  const h = a[0];
  const s = n2p(a[1]);
  const l = n2p(a[2]);
  return v.a < 255 ? `hsla(${h}, ${s}%, ${l}%, ${b2n(v.a)})` : `hsl(${h}, ${s}%, ${l}%)`;
}
var map2 = {
  x: "dark",
  Z: "light",
  Y: "re",
  X: "blu",
  W: "gr",
  V: "medium",
  U: "slate",
  A: "ee",
  T: "ol",
  S: "or",
  B: "ra",
  C: "lateg",
  D: "ights",
  R: "in",
  Q: "turquois",
  E: "hi",
  P: "ro",
  O: "al",
  N: "le",
  M: "de",
  L: "yello",
  F: "en",
  K: "ch",
  G: "arks",
  H: "ea",
  I: "ightg",
  J: "wh"
};
var names$1 = {
  OiceXe: "f0f8ff",
  antiquewEte: "faebd7",
  aqua: "ffff",
  aquamarRe: "7fffd4",
  azuY: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "0",
  blanKedOmond: "ffebcd",
  Xe: "ff",
  XeviTet: "8a2be2",
  bPwn: "a52a2a",
  burlywood: "deb887",
  caMtXe: "5f9ea0",
  KartYuse: "7fff00",
  KocTate: "d2691e",
  cSO: "ff7f50",
  cSnflowerXe: "6495ed",
  cSnsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "ffff",
  xXe: "8b",
  xcyan: "8b8b",
  xgTMnPd: "b8860b",
  xWay: "a9a9a9",
  xgYF: "6400",
  xgYy: "a9a9a9",
  xkhaki: "bdb76b",
  xmagFta: "8b008b",
  xTivegYF: "556b2f",
  xSange: "ff8c00",
  xScEd: "9932cc",
  xYd: "8b0000",
  xsOmon: "e9967a",
  xsHgYF: "8fbc8f",
  xUXe: "483d8b",
  xUWay: "2f4f4f",
  xUgYy: "2f4f4f",
  xQe: "ced1",
  xviTet: "9400d3",
  dAppRk: "ff1493",
  dApskyXe: "bfff",
  dimWay: "696969",
  dimgYy: "696969",
  dodgerXe: "1e90ff",
  fiYbrick: "b22222",
  flSOwEte: "fffaf0",
  foYstWAn: "228b22",
  fuKsia: "ff00ff",
  gaRsbSo: "dcdcdc",
  ghostwEte: "f8f8ff",
  gTd: "ffd700",
  gTMnPd: "daa520",
  Way: "808080",
  gYF: "8000",
  gYFLw: "adff2f",
  gYy: "808080",
  honeyMw: "f0fff0",
  hotpRk: "ff69b4",
  RdianYd: "cd5c5c",
  Rdigo: "4b0082",
  ivSy: "fffff0",
  khaki: "f0e68c",
  lavFMr: "e6e6fa",
  lavFMrXsh: "fff0f5",
  lawngYF: "7cfc00",
  NmoncEffon: "fffacd",
  ZXe: "add8e6",
  ZcSO: "f08080",
  Zcyan: "e0ffff",
  ZgTMnPdLw: "fafad2",
  ZWay: "d3d3d3",
  ZgYF: "90ee90",
  ZgYy: "d3d3d3",
  ZpRk: "ffb6c1",
  ZsOmon: "ffa07a",
  ZsHgYF: "20b2aa",
  ZskyXe: "87cefa",
  ZUWay: "778899",
  ZUgYy: "778899",
  ZstAlXe: "b0c4de",
  ZLw: "ffffe0",
  lime: "ff00",
  limegYF: "32cd32",
  lRF: "faf0e6",
  magFta: "ff00ff",
  maPon: "800000",
  VaquamarRe: "66cdaa",
  VXe: "cd",
  VScEd: "ba55d3",
  VpurpN: "9370db",
  VsHgYF: "3cb371",
  VUXe: "7b68ee",
  VsprRggYF: "fa9a",
  VQe: "48d1cc",
  VviTetYd: "c71585",
  midnightXe: "191970",
  mRtcYam: "f5fffa",
  mistyPse: "ffe4e1",
  moccasR: "ffe4b5",
  navajowEte: "ffdead",
  navy: "80",
  Tdlace: "fdf5e6",
  Tive: "808000",
  TivedBb: "6b8e23",
  Sange: "ffa500",
  SangeYd: "ff4500",
  ScEd: "da70d6",
  pOegTMnPd: "eee8aa",
  pOegYF: "98fb98",
  pOeQe: "afeeee",
  pOeviTetYd: "db7093",
  papayawEp: "ffefd5",
  pHKpuff: "ffdab9",
  peru: "cd853f",
  pRk: "ffc0cb",
  plum: "dda0dd",
  powMrXe: "b0e0e6",
  purpN: "800080",
  YbeccapurpN: "663399",
  Yd: "ff0000",
  Psybrown: "bc8f8f",
  PyOXe: "4169e1",
  saddNbPwn: "8b4513",
  sOmon: "fa8072",
  sandybPwn: "f4a460",
  sHgYF: "2e8b57",
  sHshell: "fff5ee",
  siFna: "a0522d",
  silver: "c0c0c0",
  skyXe: "87ceeb",
  UXe: "6a5acd",
  UWay: "708090",
  UgYy: "708090",
  snow: "fffafa",
  sprRggYF: "ff7f",
  stAlXe: "4682b4",
  tan: "d2b48c",
  teO: "8080",
  tEstN: "d8bfd8",
  tomato: "ff6347",
  Qe: "40e0d0",
  viTet: "ee82ee",
  JHt: "f5deb3",
  wEte: "ffffff",
  wEtesmoke: "f5f5f5",
  Lw: "ffff00",
  LwgYF: "9acd32"
};
function unpack() {
  const unpacked = {};
  const keys = Object.keys(names$1);
  const tkeys = Object.keys(map2);
  let i, j, k, ok, nk;
  for (i = 0; i < keys.length; i++) {
    ok = nk = keys[i];
    for (j = 0; j < tkeys.length; j++) {
      k = tkeys[j];
      nk = nk.replace(k, map2[k]);
    }
    k = parseInt(names$1[ok], 16);
    unpacked[nk] = [k >> 16 & 255, k >> 8 & 255, k & 255];
  }
  return unpacked;
}
var names;
function nameParse(str) {
  if (!names) {
    names = unpack();
    names.transparent = [0, 0, 0, 0];
  }
  const a = names[str.toLowerCase()];
  return a && {
    r: a[0],
    g: a[1],
    b: a[2],
    a: a.length === 4 ? a[3] : 255
  };
}
var RGB_RE = /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function rgbParse(str) {
  const m = RGB_RE.exec(str);
  let a = 255;
  let r, g, b;
  if (!m) {
    return;
  }
  if (m[7] !== r) {
    const v = +m[7];
    a = m[8] ? p2b(v) : lim(v * 255, 0, 255);
  }
  r = +m[1];
  g = +m[3];
  b = +m[5];
  r = 255 & (m[2] ? p2b(r) : lim(r, 0, 255));
  g = 255 & (m[4] ? p2b(g) : lim(g, 0, 255));
  b = 255 & (m[6] ? p2b(b) : lim(b, 0, 255));
  return {
    r,
    g,
    b,
    a
  };
}
function rgbString(v) {
  return v && (v.a < 255 ? `rgba(${v.r}, ${v.g}, ${v.b}, ${b2n(v.a)})` : `rgb(${v.r}, ${v.g}, ${v.b})`);
}
var to = (v) => v <= 31308e-7 ? v * 12.92 : Math.pow(v, 1 / 2.4) * 1.055 - 0.055;
var from = (v) => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
function interpolate(rgb1, rgb2, t) {
  const r = from(b2n(rgb1.r));
  const g = from(b2n(rgb1.g));
  const b = from(b2n(rgb1.b));
  return {
    r: n2b(to(r + t * (from(b2n(rgb2.r)) - r))),
    g: n2b(to(g + t * (from(b2n(rgb2.g)) - g))),
    b: n2b(to(b + t * (from(b2n(rgb2.b)) - b))),
    a: rgb1.a + t * (rgb2.a - rgb1.a)
  };
}
function modHSL(v, i, ratio) {
  if (v) {
    let tmp = rgb2hsl(v);
    tmp[i] = Math.max(0, Math.min(tmp[i] + tmp[i] * ratio, i === 0 ? 360 : 1));
    tmp = hsl2rgb(tmp);
    v.r = tmp[0];
    v.g = tmp[1];
    v.b = tmp[2];
  }
}
function clone(v, proto) {
  return v ? Object.assign(proto || {}, v) : v;
}
function fromObject(input) {
  var v = {
    r: 0,
    g: 0,
    b: 0,
    a: 255
  };
  if (Array.isArray(input)) {
    if (input.length >= 3) {
      v = {
        r: input[0],
        g: input[1],
        b: input[2],
        a: 255
      };
      if (input.length > 3) {
        v.a = n2b(input[3]);
      }
    }
  } else {
    v = clone(input, {
      r: 0,
      g: 0,
      b: 0,
      a: 1
    });
    v.a = n2b(v.a);
  }
  return v;
}
function functionParse(str) {
  if (str.charAt(0) === "r") {
    return rgbParse(str);
  }
  return hueParse(str);
}
var Color = class _Color {
  constructor(input) {
    if (input instanceof _Color) {
      return input;
    }
    const type = typeof input;
    let v;
    if (type === "object") {
      v = fromObject(input);
    } else if (type === "string") {
      v = hexParse(input) || nameParse(input) || functionParse(input);
    }
    this._rgb = v;
    this._valid = !!v;
  }
  get valid() {
    return this._valid;
  }
  get rgb() {
    var v = clone(this._rgb);
    if (v) {
      v.a = b2n(v.a);
    }
    return v;
  }
  set rgb(obj) {
    this._rgb = fromObject(obj);
  }
  rgbString() {
    return this._valid ? rgbString(this._rgb) : void 0;
  }
  hexString() {
    return this._valid ? hexString(this._rgb) : void 0;
  }
  hslString() {
    return this._valid ? hslString(this._rgb) : void 0;
  }
  mix(color2, weight) {
    if (color2) {
      const c1 = this.rgb;
      const c2 = color2.rgb;
      let w2;
      const p = weight === w2 ? 0.5 : weight;
      const w = 2 * p - 1;
      const a = c1.a - c2.a;
      const w1 = ((w * a === -1 ? w : (w + a) / (1 + w * a)) + 1) / 2;
      w2 = 1 - w1;
      c1.r = 255 & w1 * c1.r + w2 * c2.r + 0.5;
      c1.g = 255 & w1 * c1.g + w2 * c2.g + 0.5;
      c1.b = 255 & w1 * c1.b + w2 * c2.b + 0.5;
      c1.a = p * c1.a + (1 - p) * c2.a;
      this.rgb = c1;
    }
    return this;
  }
  interpolate(color2, t) {
    if (color2) {
      this._rgb = interpolate(this._rgb, color2._rgb, t);
    }
    return this;
  }
  clone() {
    return new _Color(this.rgb);
  }
  alpha(a) {
    this._rgb.a = n2b(a);
    return this;
  }
  clearer(ratio) {
    const rgb = this._rgb;
    rgb.a *= 1 - ratio;
    return this;
  }
  greyscale() {
    const rgb = this._rgb;
    const val = round(rgb.r * 0.3 + rgb.g * 0.59 + rgb.b * 0.11);
    rgb.r = rgb.g = rgb.b = val;
    return this;
  }
  opaquer(ratio) {
    const rgb = this._rgb;
    rgb.a *= 1 + ratio;
    return this;
  }
  negate() {
    const v = this._rgb;
    v.r = 255 - v.r;
    v.g = 255 - v.g;
    v.b = 255 - v.b;
    return this;
  }
  lighten(ratio) {
    modHSL(this._rgb, 2, ratio);
    return this;
  }
  darken(ratio) {
    modHSL(this._rgb, 2, -ratio);
    return this;
  }
  saturate(ratio) {
    modHSL(this._rgb, 1, ratio);
    return this;
  }
  desaturate(ratio) {
    modHSL(this._rgb, 1, -ratio);
    return this;
  }
  rotate(deg) {
    rotate(this._rgb, deg);
    return this;
  }
};

// node_modules/chart.js/dist/chunks/helpers.dataset.js
function noop() {
}
var uid = /* @__PURE__ */ (() => {
  let id = 0;
  return () => id++;
})();
function isNullOrUndef(value) {
  return value === null || value === void 0;
}
function isArray(value) {
  if (Array.isArray && Array.isArray(value)) {
    return true;
  }
  const type = Object.prototype.toString.call(value);
  if (type.slice(0, 7) === "[object" && type.slice(-6) === "Array]") {
    return true;
  }
  return false;
}
function isObject(value) {
  return value !== null && Object.prototype.toString.call(value) === "[object Object]";
}
function isNumberFinite(value) {
  return (typeof value === "number" || value instanceof Number) && isFinite(+value);
}
function finiteOrDefault(value, defaultValue) {
  return isNumberFinite(value) ? value : defaultValue;
}
function valueOrDefault(value, defaultValue) {
  return typeof value === "undefined" ? defaultValue : value;
}
var toPercentage = (value, dimension) => typeof value === "string" && value.endsWith("%") ? parseFloat(value) / 100 : +value / dimension;
var toDimension = (value, dimension) => typeof value === "string" && value.endsWith("%") ? parseFloat(value) / 100 * dimension : +value;
function callback(fn, args, thisArg) {
  if (fn && typeof fn.call === "function") {
    return fn.apply(thisArg, args);
  }
}
function each(loopable, fn, thisArg, reverse) {
  let i, len, keys;
  if (isArray(loopable)) {
    len = loopable.length;
    if (reverse) {
      for (i = len - 1; i >= 0; i--) {
        fn.call(thisArg, loopable[i], i);
      }
    } else {
      for (i = 0; i < len; i++) {
        fn.call(thisArg, loopable[i], i);
      }
    }
  } else if (isObject(loopable)) {
    keys = Object.keys(loopable);
    len = keys.length;
    for (i = 0; i < len; i++) {
      fn.call(thisArg, loopable[keys[i]], keys[i]);
    }
  }
}
function _elementsEqual(a0, a1) {
  let i, ilen, v0, v1;
  if (!a0 || !a1 || a0.length !== a1.length) {
    return false;
  }
  for (i = 0, ilen = a0.length; i < ilen; ++i) {
    v0 = a0[i];
    v1 = a1[i];
    if (v0.datasetIndex !== v1.datasetIndex || v0.index !== v1.index) {
      return false;
    }
  }
  return true;
}
function clone2(source) {
  if (isArray(source)) {
    return source.map(clone2);
  }
  if (isObject(source)) {
    const target = /* @__PURE__ */ Object.create(null);
    const keys = Object.keys(source);
    const klen = keys.length;
    let k = 0;
    for (; k < klen; ++k) {
      target[keys[k]] = clone2(source[keys[k]]);
    }
    return target;
  }
  return source;
}
function isValidKey(key) {
  return ["__proto__", "prototype", "constructor"].indexOf(key) === -1;
}
function _merger(key, target, source, options) {
  if (!isValidKey(key)) {
    return;
  }
  const tval = target[key];
  const sval = source[key];
  if (isObject(tval) && isObject(sval)) {
    merge(tval, sval, options);
  } else {
    target[key] = clone2(sval);
  }
}
function merge(target, source, options) {
  const sources = isArray(source) ? source : [source];
  const ilen = sources.length;
  if (!isObject(target)) {
    return target;
  }
  options = options || {};
  const merger = options.merger || _merger;
  let current;
  for (let i = 0; i < ilen; ++i) {
    current = sources[i];
    if (!isObject(current)) {
      continue;
    }
    const keys = Object.keys(current);
    for (let k = 0, klen = keys.length; k < klen; ++k) {
      merger(keys[k], target, current, options);
    }
  }
  return target;
}
function mergeIf(target, source) {
  return merge(target, source, {
    merger: _mergerIf
  });
}
function _mergerIf(key, target, source) {
  if (!isValidKey(key)) {
    return;
  }
  const tval = target[key];
  const sval = source[key];
  if (isObject(tval) && isObject(sval)) {
    mergeIf(tval, sval);
  } else if (!Object.prototype.hasOwnProperty.call(target, key)) {
    target[key] = clone2(sval);
  }
}
var keyResolvers = {
  // Chart.helpers.core resolveObjectKey should resolve empty key to root object
  "": (v) => v,
  // default resolvers
  x: (o) => o.x,
  y: (o) => o.y
};
function _splitKey(key) {
  const parts = key.split(".");
  const keys = [];
  let tmp = "";
  for (const part of parts) {
    tmp += part;
    if (tmp.endsWith("\\")) {
      tmp = tmp.slice(0, -1) + ".";
    } else {
      keys.push(tmp);
      tmp = "";
    }
  }
  return keys;
}
function _getKeyResolver(key) {
  const keys = _splitKey(key);
  return (obj) => {
    for (const k of keys) {
      if (k === "") {
        break;
      }
      obj = obj && obj[k];
    }
    return obj;
  };
}
function resolveObjectKey(obj, key) {
  const resolver = keyResolvers[key] || (keyResolvers[key] = _getKeyResolver(key));
  return resolver(obj);
}
function _capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
var defined = (value) => typeof value !== "undefined";
var isFunction = (value) => typeof value === "function";
var setsEqual = (a, b) => {
  if (a.size !== b.size) {
    return false;
  }
  for (const item of a) {
    if (!b.has(item)) {
      return false;
    }
  }
  return true;
};
function _isClickEvent(e) {
  return e.type === "mouseup" || e.type === "click" || e.type === "contextmenu";
}
var PI = Math.PI;
var TAU = 2 * PI;
var PITAU = TAU + PI;
var INFINITY = Number.POSITIVE_INFINITY;
var RAD_PER_DEG = PI / 180;
var HALF_PI = PI / 2;
var QUARTER_PI = PI / 4;
var TWO_THIRDS_PI = PI * 2 / 3;
var log10 = Math.log10;
var sign = Math.sign;
function almostEquals(x, y, epsilon) {
  return Math.abs(x - y) < epsilon;
}
function niceNum(range) {
  const roundedRange = Math.round(range);
  range = almostEquals(range, roundedRange, range / 1e3) ? roundedRange : range;
  const niceRange = Math.pow(10, Math.floor(log10(range)));
  const fraction = range / niceRange;
  const niceFraction = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return niceFraction * niceRange;
}
function _factorize(value) {
  const result = [];
  const sqrt = Math.sqrt(value);
  let i;
  for (i = 1; i < sqrt; i++) {
    if (value % i === 0) {
      result.push(i);
      result.push(value / i);
    }
  }
  if (sqrt === (sqrt | 0)) {
    result.push(sqrt);
  }
  result.sort((a, b) => a - b).pop();
  return result;
}
function isNonPrimitive(n) {
  return typeof n === "symbol" || typeof n === "object" && n !== null && !(Symbol.toPrimitive in n || "toString" in n || "valueOf" in n);
}
function isNumber(n) {
  return !isNonPrimitive(n) && !isNaN(parseFloat(n)) && isFinite(n);
}
function almostWhole(x, epsilon) {
  const rounded = Math.round(x);
  return rounded - epsilon <= x && rounded + epsilon >= x;
}
function _setMinAndMaxByKey(array, target, property) {
  let i, ilen, value;
  for (i = 0, ilen = array.length; i < ilen; i++) {
    value = array[i][property];
    if (!isNaN(value)) {
      target.min = Math.min(target.min, value);
      target.max = Math.max(target.max, value);
    }
  }
}
function toRadians(degrees) {
  return degrees * (PI / 180);
}
function toDegrees(radians) {
  return radians * (180 / PI);
}
function _decimalPlaces(x) {
  if (!isNumberFinite(x)) {
    return;
  }
  let e = 1;
  let p = 0;
  while (Math.round(x * e) / e !== x) {
    e *= 10;
    p++;
  }
  return p;
}
function getAngleFromPoint(centrePoint, anglePoint) {
  const distanceFromXCenter = anglePoint.x - centrePoint.x;
  const distanceFromYCenter = anglePoint.y - centrePoint.y;
  const radialDistanceFromCenter = Math.sqrt(distanceFromXCenter * distanceFromXCenter + distanceFromYCenter * distanceFromYCenter);
  let angle = Math.atan2(distanceFromYCenter, distanceFromXCenter);
  if (angle < -0.5 * PI) {
    angle += TAU;
  }
  return {
    angle,
    distance: radialDistanceFromCenter
  };
}
function distanceBetweenPoints(pt1, pt2) {
  return Math.sqrt(Math.pow(pt2.x - pt1.x, 2) + Math.pow(pt2.y - pt1.y, 2));
}
function _angleDiff(a, b) {
  return (a - b + PITAU) % TAU - PI;
}
function _normalizeAngle(a) {
  return (a % TAU + TAU) % TAU;
}
function _angleBetween(angle, start, end, sameAngleIsFullCircle) {
  const a = _normalizeAngle(angle);
  const s = _normalizeAngle(start);
  const e = _normalizeAngle(end);
  const angleToStart = _normalizeAngle(s - a);
  const angleToEnd = _normalizeAngle(e - a);
  const startToAngle = _normalizeAngle(a - s);
  const endToAngle = _normalizeAngle(a - e);
  return a === s || a === e || sameAngleIsFullCircle && s === e || angleToStart > angleToEnd && startToAngle < endToAngle;
}
function _limitValue(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function _int16Range(value) {
  return _limitValue(value, -32768, 32767);
}
function _isBetween(value, start, end, epsilon = 1e-6) {
  return value >= Math.min(start, end) - epsilon && value <= Math.max(start, end) + epsilon;
}
function _lookup(table, value, cmp) {
  cmp = cmp || ((index2) => table[index2] < value);
  let hi = table.length - 1;
  let lo = 0;
  let mid;
  while (hi - lo > 1) {
    mid = lo + hi >> 1;
    if (cmp(mid)) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return {
    lo,
    hi
  };
}
var _lookupByKey = (table, key, value, last) => _lookup(table, value, last ? (index2) => {
  const ti = table[index2][key];
  return ti < value || ti === value && table[index2 + 1][key] === value;
} : (index2) => table[index2][key] < value);
var _rlookupByKey = (table, key, value) => _lookup(table, value, (index2) => table[index2][key] >= value);
function _filterBetween(values, min, max) {
  let start = 0;
  let end = values.length;
  while (start < end && values[start] < min) {
    start++;
  }
  while (end > start && values[end - 1] > max) {
    end--;
  }
  return start > 0 || end < values.length ? values.slice(start, end) : values;
}
var arrayEvents = ["push", "pop", "shift", "splice", "unshift"];
function listenArrayEvents(array, listener) {
  if (array._chartjs) {
    array._chartjs.listeners.push(listener);
    return;
  }
  Object.defineProperty(array, "_chartjs", {
    configurable: true,
    enumerable: false,
    value: {
      listeners: [listener]
    }
  });
  arrayEvents.forEach((key) => {
    const method = "_onData" + _capitalize(key);
    const base = array[key];
    Object.defineProperty(array, key, {
      configurable: true,
      enumerable: false,
      value(...args) {
        const res = base.apply(this, args);
        array._chartjs.listeners.forEach((object) => {
          if (typeof object[method] === "function") {
            object[method](...args);
          }
        });
        return res;
      }
    });
  });
}
function unlistenArrayEvents(array, listener) {
  const stub = array._chartjs;
  if (!stub) {
    return;
  }
  const listeners = stub.listeners;
  const index2 = listeners.indexOf(listener);
  if (index2 !== -1) {
    listeners.splice(index2, 1);
  }
  if (listeners.length > 0) {
    return;
  }
  arrayEvents.forEach((key) => {
    delete array[key];
  });
  delete array._chartjs;
}
function _arrayUnique(items) {
  const set2 = new Set(items);
  if (set2.size === items.length) {
    return items;
  }
  return Array.from(set2);
}
var requestAnimFrame = function() {
  if (typeof window === "undefined") {
    return function(callback2) {
      return callback2();
    };
  }
  return window.requestAnimationFrame;
}();
function throttled(fn, thisArg) {
  let argsToUse = [];
  let ticking = false;
  return function(...args) {
    argsToUse = args;
    if (!ticking) {
      ticking = true;
      requestAnimFrame.call(window, () => {
        ticking = false;
        fn.apply(thisArg, argsToUse);
      });
    }
  };
}
function debounce(fn, delay) {
  let timeout;
  return function(...args) {
    if (delay) {
      clearTimeout(timeout);
      timeout = setTimeout(fn, delay, args);
    } else {
      fn.apply(this, args);
    }
    return delay;
  };
}
var _toLeftRightCenter = (align) => align === "start" ? "left" : align === "end" ? "right" : "center";
var _alignStartEnd = (align, start, end) => align === "start" ? start : align === "end" ? end : (start + end) / 2;
var _textX = (align, left, right, rtl) => {
  const check = rtl ? "left" : "right";
  return align === check ? right : align === "center" ? (left + right) / 2 : left;
};
function _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled) {
  const pointCount = points.length;
  let start = 0;
  let count = pointCount;
  if (meta._sorted) {
    const {
      iScale,
      vScale,
      _parsed
    } = meta;
    const spanGaps = meta.dataset ? meta.dataset.options ? meta.dataset.options.spanGaps : null : null;
    const axis = iScale.axis;
    const {
      min,
      max,
      minDefined,
      maxDefined
    } = iScale.getUserBounds();
    if (minDefined) {
      start = Math.min(
        // @ts-expect-error Need to type _parsed
        _lookupByKey(_parsed, axis, min).lo,
        // @ts-expect-error Need to fix types on _lookupByKey
        animationsDisabled ? pointCount : _lookupByKey(points, axis, iScale.getPixelForValue(min)).lo
      );
      if (spanGaps) {
        const distanceToDefinedLo = _parsed.slice(0, start + 1).reverse().findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        start -= Math.max(0, distanceToDefinedLo);
      }
      start = _limitValue(start, 0, pointCount - 1);
    }
    if (maxDefined) {
      let end = Math.max(
        // @ts-expect-error Need to type _parsed
        _lookupByKey(_parsed, iScale.axis, max, true).hi + 1,
        // @ts-expect-error Need to fix types on _lookupByKey
        animationsDisabled ? 0 : _lookupByKey(points, axis, iScale.getPixelForValue(max), true).hi + 1
      );
      if (spanGaps) {
        const distanceToDefinedHi = _parsed.slice(end - 1).findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        end += Math.max(0, distanceToDefinedHi);
      }
      count = _limitValue(end, start, pointCount) - start;
    } else {
      count = pointCount - start;
    }
  }
  return {
    start,
    count
  };
}
function _scaleRangesChanged(meta) {
  const {
    xScale,
    yScale,
    _scaleRanges
  } = meta;
  const newRanges = {
    xmin: xScale.min,
    xmax: xScale.max,
    ymin: yScale.min,
    ymax: yScale.max
  };
  if (!_scaleRanges) {
    meta._scaleRanges = newRanges;
    return true;
  }
  const changed = _scaleRanges.xmin !== xScale.min || _scaleRanges.xmax !== xScale.max || _scaleRanges.ymin !== yScale.min || _scaleRanges.ymax !== yScale.max;
  Object.assign(_scaleRanges, newRanges);
  return changed;
}
var atEdge = (t) => t === 0 || t === 1;
var elasticIn = (t, s, p) => -(Math.pow(2, 10 * (t -= 1)) * Math.sin((t - s) * TAU / p));
var elasticOut = (t, s, p) => Math.pow(2, -10 * t) * Math.sin((t - s) * TAU / p) + 1;
var effects = {
  linear: (t) => t,
  easeInQuad: (t) => t * t,
  easeOutQuad: (t) => -t * (t - 2),
  easeInOutQuad: (t) => (t /= 0.5) < 1 ? 0.5 * t * t : -0.5 * (--t * (t - 2) - 1),
  easeInCubic: (t) => t * t * t,
  easeOutCubic: (t) => (t -= 1) * t * t + 1,
  easeInOutCubic: (t) => (t /= 0.5) < 1 ? 0.5 * t * t * t : 0.5 * ((t -= 2) * t * t + 2),
  easeInQuart: (t) => t * t * t * t,
  easeOutQuart: (t) => -((t -= 1) * t * t * t - 1),
  easeInOutQuart: (t) => (t /= 0.5) < 1 ? 0.5 * t * t * t * t : -0.5 * ((t -= 2) * t * t * t - 2),
  easeInQuint: (t) => t * t * t * t * t,
  easeOutQuint: (t) => (t -= 1) * t * t * t * t + 1,
  easeInOutQuint: (t) => (t /= 0.5) < 1 ? 0.5 * t * t * t * t * t : 0.5 * ((t -= 2) * t * t * t * t + 2),
  easeInSine: (t) => -Math.cos(t * HALF_PI) + 1,
  easeOutSine: (t) => Math.sin(t * HALF_PI),
  easeInOutSine: (t) => -0.5 * (Math.cos(PI * t) - 1),
  easeInExpo: (t) => t === 0 ? 0 : Math.pow(2, 10 * (t - 1)),
  easeOutExpo: (t) => t === 1 ? 1 : -Math.pow(2, -10 * t) + 1,
  easeInOutExpo: (t) => atEdge(t) ? t : t < 0.5 ? 0.5 * Math.pow(2, 10 * (t * 2 - 1)) : 0.5 * (-Math.pow(2, -10 * (t * 2 - 1)) + 2),
  easeInCirc: (t) => t >= 1 ? t : -(Math.sqrt(1 - t * t) - 1),
  easeOutCirc: (t) => Math.sqrt(1 - (t -= 1) * t),
  easeInOutCirc: (t) => (t /= 0.5) < 1 ? -0.5 * (Math.sqrt(1 - t * t) - 1) : 0.5 * (Math.sqrt(1 - (t -= 2) * t) + 1),
  easeInElastic: (t) => atEdge(t) ? t : elasticIn(t, 0.075, 0.3),
  easeOutElastic: (t) => atEdge(t) ? t : elasticOut(t, 0.075, 0.3),
  easeInOutElastic(t) {
    const s = 0.1125;
    const p = 0.45;
    return atEdge(t) ? t : t < 0.5 ? 0.5 * elasticIn(t * 2, s, p) : 0.5 + 0.5 * elasticOut(t * 2 - 1, s, p);
  },
  easeInBack(t) {
    const s = 1.70158;
    return t * t * ((s + 1) * t - s);
  },
  easeOutBack(t) {
    const s = 1.70158;
    return (t -= 1) * t * ((s + 1) * t + s) + 1;
  },
  easeInOutBack(t) {
    let s = 1.70158;
    if ((t /= 0.5) < 1) {
      return 0.5 * (t * t * (((s *= 1.525) + 1) * t - s));
    }
    return 0.5 * ((t -= 2) * t * (((s *= 1.525) + 1) * t + s) + 2);
  },
  easeInBounce: (t) => 1 - effects.easeOutBounce(1 - t),
  easeOutBounce(t) {
    const m = 7.5625;
    const d = 2.75;
    if (t < 1 / d) {
      return m * t * t;
    }
    if (t < 2 / d) {
      return m * (t -= 1.5 / d) * t + 0.75;
    }
    if (t < 2.5 / d) {
      return m * (t -= 2.25 / d) * t + 0.9375;
    }
    return m * (t -= 2.625 / d) * t + 0.984375;
  },
  easeInOutBounce: (t) => t < 0.5 ? effects.easeInBounce(t * 2) * 0.5 : effects.easeOutBounce(t * 2 - 1) * 0.5 + 0.5
};
function isPatternOrGradient(value) {
  if (value && typeof value === "object") {
    const type = value.toString();
    return type === "[object CanvasPattern]" || type === "[object CanvasGradient]";
  }
  return false;
}
function color(value) {
  return isPatternOrGradient(value) ? value : new Color(value);
}
function getHoverColor(value) {
  return isPatternOrGradient(value) ? value : new Color(value).saturate(0.5).darken(0.1).hexString();
}
var numbers = ["x", "y", "borderWidth", "radius", "tension"];
var colors = ["color", "borderColor", "backgroundColor"];
function applyAnimationsDefaults(defaults2) {
  defaults2.set("animation", {
    delay: void 0,
    duration: 1e3,
    easing: "easeOutQuart",
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0
  });
  defaults2.describe("animation", {
    _fallback: false,
    _indexable: false,
    _scriptable: (name) => name !== "onProgress" && name !== "onComplete" && name !== "fn"
  });
  defaults2.set("animations", {
    colors: {
      type: "color",
      properties: colors
    },
    numbers: {
      type: "number",
      properties: numbers
    }
  });
  defaults2.describe("animations", {
    _fallback: "animation"
  });
  defaults2.set("transitions", {
    active: {
      animation: {
        duration: 400
      }
    },
    resize: {
      animation: {
        duration: 0
      }
    },
    show: {
      animations: {
        colors: {
          from: "transparent"
        },
        visible: {
          type: "boolean",
          duration: 0
        }
      }
    },
    hide: {
      animations: {
        colors: {
          to: "transparent"
        },
        visible: {
          type: "boolean",
          easing: "linear",
          fn: (v) => v | 0
        }
      }
    }
  });
}
function applyLayoutsDefaults(defaults2) {
  defaults2.set("layout", {
    autoPadding: true,
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
}
var intlCache = /* @__PURE__ */ new Map();
function getNumberFormat(locale, options) {
  options = options || {};
  const cacheKey = locale + JSON.stringify(options);
  let formatter = intlCache.get(cacheKey);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    intlCache.set(cacheKey, formatter);
  }
  return formatter;
}
function formatNumber(num, locale, options) {
  return getNumberFormat(locale, options).format(num);
}
var formatters = {
  values(value) {
    return isArray(value) ? value : "" + value;
  },
  numeric(tickValue, index2, ticks) {
    if (tickValue === 0) {
      return "0";
    }
    const locale = this.chart.options.locale;
    let notation;
    let delta = tickValue;
    if (ticks.length > 1) {
      const maxTick = Math.max(Math.abs(ticks[0].value), Math.abs(ticks[ticks.length - 1].value));
      if (maxTick < 1e-4 || maxTick > 1e15) {
        notation = "scientific";
      }
      delta = calculateDelta(tickValue, ticks);
    }
    const logDelta = log10(Math.abs(delta));
    const numDecimal = isNaN(logDelta) ? 1 : Math.max(Math.min(-1 * Math.floor(logDelta), 20), 0);
    const options = {
      notation,
      minimumFractionDigits: numDecimal,
      maximumFractionDigits: numDecimal
    };
    Object.assign(options, this.options.ticks.format);
    return formatNumber(tickValue, locale, options);
  },
  logarithmic(tickValue, index2, ticks) {
    if (tickValue === 0) {
      return "0";
    }
    const remain = ticks[index2].significand || tickValue / Math.pow(10, Math.floor(log10(tickValue)));
    if ([1, 2, 3, 5, 10, 15].includes(remain) || index2 > 0.8 * ticks.length) {
      return formatters.numeric.call(this, tickValue, index2, ticks);
    }
    return "";
  }
};
function calculateDelta(tickValue, ticks) {
  let delta = ticks.length > 3 ? ticks[2].value - ticks[1].value : ticks[1].value - ticks[0].value;
  if (Math.abs(delta) >= 1 && tickValue !== Math.floor(tickValue)) {
    delta = tickValue - Math.floor(tickValue);
  }
  return delta;
}
var Ticks = {
  formatters
};
function applyScaleDefaults(defaults2) {
  defaults2.set("scale", {
    display: true,
    offset: false,
    reverse: false,
    beginAtZero: false,
    bounds: "ticks",
    clip: true,
    grace: 0,
    grid: {
      display: true,
      lineWidth: 1,
      drawOnChartArea: true,
      drawTicks: true,
      tickLength: 8,
      tickWidth: (_ctx, options) => options.lineWidth,
      tickColor: (_ctx, options) => options.color,
      offset: false
    },
    border: {
      display: true,
      dash: [],
      dashOffset: 0,
      width: 1
    },
    title: {
      display: false,
      text: "",
      padding: {
        top: 4,
        bottom: 4
      }
    },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: false,
      textStrokeWidth: 0,
      textStrokeColor: "",
      padding: 3,
      display: true,
      autoSkip: true,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: Ticks.formatters.values,
      minor: {},
      major: {},
      align: "center",
      crossAlign: "near",
      showLabelBackdrop: false,
      backdropColor: "rgba(255, 255, 255, 0.75)",
      backdropPadding: 2
    }
  });
  defaults2.route("scale.ticks", "color", "", "color");
  defaults2.route("scale.grid", "color", "", "borderColor");
  defaults2.route("scale.border", "color", "", "borderColor");
  defaults2.route("scale.title", "color", "", "color");
  defaults2.describe("scale", {
    _fallback: false,
    _scriptable: (name) => !name.startsWith("before") && !name.startsWith("after") && name !== "callback" && name !== "parser",
    _indexable: (name) => name !== "borderDash" && name !== "tickBorderDash" && name !== "dash"
  });
  defaults2.describe("scales", {
    _fallback: "scale"
  });
  defaults2.describe("scale.ticks", {
    _scriptable: (name) => name !== "backdropPadding" && name !== "callback",
    _indexable: (name) => name !== "backdropPadding"
  });
}
var overrides = /* @__PURE__ */ Object.create(null);
var descriptors = /* @__PURE__ */ Object.create(null);
function getScope$1(node, key) {
  if (!key) {
    return node;
  }
  const keys = key.split(".");
  for (let i = 0, n = keys.length; i < n; ++i) {
    const k = keys[i];
    node = node[k] || (node[k] = /* @__PURE__ */ Object.create(null));
  }
  return node;
}
function set(root, scope, values) {
  if (typeof scope === "string") {
    return merge(getScope$1(root, scope), values);
  }
  return merge(getScope$1(root, ""), scope);
}
var Defaults = class {
  constructor(_descriptors2, _appliers) {
    this.animation = void 0;
    this.backgroundColor = "rgba(0,0,0,0.1)";
    this.borderColor = "rgba(0,0,0,0.1)";
    this.color = "#666";
    this.datasets = {};
    this.devicePixelRatio = (context) => context.chart.platform.getDevicePixelRatio();
    this.elements = {};
    this.events = ["mousemove", "mouseout", "click", "touchstart", "touchmove"];
    this.font = {
      family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
      size: 12,
      style: "normal",
      lineHeight: 1.2,
      weight: null
    };
    this.hover = {};
    this.hoverBackgroundColor = (ctx, options) => getHoverColor(options.backgroundColor);
    this.hoverBorderColor = (ctx, options) => getHoverColor(options.borderColor);
    this.hoverColor = (ctx, options) => getHoverColor(options.color);
    this.indexAxis = "x";
    this.interaction = {
      mode: "nearest",
      intersect: true,
      includeInvisible: false
    };
    this.maintainAspectRatio = true;
    this.onHover = null;
    this.onClick = null;
    this.parsing = true;
    this.plugins = {};
    this.responsive = true;
    this.scale = void 0;
    this.scales = {};
    this.showLine = true;
    this.drawActiveElementsOnTop = true;
    this.describe(_descriptors2);
    this.apply(_appliers);
  }
  set(scope, values) {
    return set(this, scope, values);
  }
  get(scope) {
    return getScope$1(this, scope);
  }
  describe(scope, values) {
    return set(descriptors, scope, values);
  }
  override(scope, values) {
    return set(overrides, scope, values);
  }
  route(scope, name, targetScope, targetName) {
    const scopeObject = getScope$1(this, scope);
    const targetScopeObject = getScope$1(this, targetScope);
    const privateName = "_" + name;
    Object.defineProperties(scopeObject, {
      [privateName]: {
        value: scopeObject[name],
        writable: true
      },
      [name]: {
        enumerable: true,
        get() {
          const local = this[privateName];
          const target = targetScopeObject[targetName];
          if (isObject(local)) {
            return Object.assign({}, target, local);
          }
          return valueOrDefault(local, target);
        },
        set(value) {
          this[privateName] = value;
        }
      }
    });
  }
  apply(appliers) {
    appliers.forEach((apply) => apply(this));
  }
};
var defaults = /* @__PURE__ */ new Defaults({
  _scriptable: (name) => !name.startsWith("on"),
  _indexable: (name) => name !== "events",
  hover: {
    _fallback: "interaction"
  },
  interaction: {
    _scriptable: false,
    _indexable: false
  }
}, [applyAnimationsDefaults, applyLayoutsDefaults, applyScaleDefaults]);
function toFontString(font) {
  if (!font || isNullOrUndef(font.size) || isNullOrUndef(font.family)) {
    return null;
  }
  return (font.style ? font.style + " " : "") + (font.weight ? font.weight + " " : "") + font.size + "px " + font.family;
}
function _measureText(ctx, data, gc, longest, string) {
  let textWidth = data[string];
  if (!textWidth) {
    textWidth = data[string] = ctx.measureText(string).width;
    gc.push(string);
  }
  if (textWidth > longest) {
    longest = textWidth;
  }
  return longest;
}
function _longestText(ctx, font, arrayOfThings, cache) {
  cache = cache || {};
  let data = cache.data = cache.data || {};
  let gc = cache.garbageCollect = cache.garbageCollect || [];
  if (cache.font !== font) {
    data = cache.data = {};
    gc = cache.garbageCollect = [];
    cache.font = font;
  }
  ctx.save();
  ctx.font = font;
  let longest = 0;
  const ilen = arrayOfThings.length;
  let i, j, jlen, thing, nestedThing;
  for (i = 0; i < ilen; i++) {
    thing = arrayOfThings[i];
    if (thing !== void 0 && thing !== null && !isArray(thing)) {
      longest = _measureText(ctx, data, gc, longest, thing);
    } else if (isArray(thing)) {
      for (j = 0, jlen = thing.length; j < jlen; j++) {
        nestedThing = thing[j];
        if (nestedThing !== void 0 && nestedThing !== null && !isArray(nestedThing)) {
          longest = _measureText(ctx, data, gc, longest, nestedThing);
        }
      }
    }
  }
  ctx.restore();
  const gcLen = gc.length / 2;
  if (gcLen > arrayOfThings.length) {
    for (i = 0; i < gcLen; i++) {
      delete data[gc[i]];
    }
    gc.splice(0, gcLen);
  }
  return longest;
}
function _alignPixel(chart, pixel, width) {
  const devicePixelRatio = chart.currentDevicePixelRatio;
  const halfWidth = width !== 0 ? Math.max(width / 2, 0.5) : 0;
  return Math.round((pixel - halfWidth) * devicePixelRatio) / devicePixelRatio + halfWidth;
}
function clearCanvas(canvas, ctx) {
  if (!ctx && !canvas) {
    return;
  }
  ctx = ctx || canvas.getContext("2d");
  ctx.save();
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}
function drawPoint(ctx, options, x, y) {
  drawPointLegend(ctx, options, x, y, null);
}
function drawPointLegend(ctx, options, x, y, w) {
  let type, xOffset, yOffset, size, cornerRadius, width, xOffsetW, yOffsetW;
  const style = options.pointStyle;
  const rotation = options.rotation;
  const radius = options.radius;
  let rad = (rotation || 0) * RAD_PER_DEG;
  if (style && typeof style === "object") {
    type = style.toString();
    if (type === "[object HTMLImageElement]" || type === "[object HTMLCanvasElement]") {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rad);
      ctx.drawImage(style, -style.width / 2, -style.height / 2, style.width, style.height);
      ctx.restore();
      return;
    }
  }
  if (isNaN(radius) || radius <= 0) {
    return;
  }
  ctx.beginPath();
  switch (style) {
    default:
      if (w) {
        ctx.ellipse(x, y, w / 2, radius, 0, 0, TAU);
      } else {
        ctx.arc(x, y, radius, 0, TAU);
      }
      ctx.closePath();
      break;
    case "triangle":
      width = w ? w / 2 : radius;
      ctx.moveTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
      rad += TWO_THIRDS_PI;
      ctx.lineTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
      rad += TWO_THIRDS_PI;
      ctx.lineTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
      ctx.closePath();
      break;
    case "rectRounded":
      cornerRadius = radius * 0.516;
      size = radius - cornerRadius;
      xOffset = Math.cos(rad + QUARTER_PI) * size;
      xOffsetW = Math.cos(rad + QUARTER_PI) * (w ? w / 2 - cornerRadius : size);
      yOffset = Math.sin(rad + QUARTER_PI) * size;
      yOffsetW = Math.sin(rad + QUARTER_PI) * (w ? w / 2 - cornerRadius : size);
      ctx.arc(x - xOffsetW, y - yOffset, cornerRadius, rad - PI, rad - HALF_PI);
      ctx.arc(x + yOffsetW, y - xOffset, cornerRadius, rad - HALF_PI, rad);
      ctx.arc(x + xOffsetW, y + yOffset, cornerRadius, rad, rad + HALF_PI);
      ctx.arc(x - yOffsetW, y + xOffset, cornerRadius, rad + HALF_PI, rad + PI);
      ctx.closePath();
      break;
    case "rect":
      if (!rotation) {
        size = Math.SQRT1_2 * radius;
        width = w ? w / 2 : size;
        ctx.rect(x - width, y - size, 2 * width, 2 * size);
        break;
      }
      rad += QUARTER_PI;
    case "rectRot":
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      ctx.closePath();
      break;
    case "crossRot":
      rad += QUARTER_PI;
    case "cross":
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.moveTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      break;
    case "star":
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.moveTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      rad += QUARTER_PI;
      xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
      xOffset = Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
      ctx.moveTo(x - xOffsetW, y - yOffset);
      ctx.lineTo(x + xOffsetW, y + yOffset);
      ctx.moveTo(x + yOffsetW, y - xOffset);
      ctx.lineTo(x - yOffsetW, y + xOffset);
      break;
    case "line":
      xOffset = w ? w / 2 : Math.cos(rad) * radius;
      yOffset = Math.sin(rad) * radius;
      ctx.moveTo(x - xOffset, y - yOffset);
      ctx.lineTo(x + xOffset, y + yOffset);
      break;
    case "dash":
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(rad) * (w ? w / 2 : radius), y + Math.sin(rad) * radius);
      break;
    case false:
      ctx.closePath();
      break;
  }
  ctx.fill();
  if (options.borderWidth > 0) {
    ctx.stroke();
  }
}
function _isPointInArea(point, area, margin) {
  margin = margin || 0.5;
  return !area || point && point.x > area.left - margin && point.x < area.right + margin && point.y > area.top - margin && point.y < area.bottom + margin;
}
function clipArea(ctx, area) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(area.left, area.top, area.right - area.left, area.bottom - area.top);
  ctx.clip();
}
function unclipArea(ctx) {
  ctx.restore();
}
function _steppedLineTo(ctx, previous, target, flip, mode) {
  if (!previous) {
    return ctx.lineTo(target.x, target.y);
  }
  if (mode === "middle") {
    const midpoint = (previous.x + target.x) / 2;
    ctx.lineTo(midpoint, previous.y);
    ctx.lineTo(midpoint, target.y);
  } else if (mode === "after" !== !!flip) {
    ctx.lineTo(previous.x, target.y);
  } else {
    ctx.lineTo(target.x, previous.y);
  }
  ctx.lineTo(target.x, target.y);
}
function _bezierCurveTo(ctx, previous, target, flip) {
  if (!previous) {
    return ctx.lineTo(target.x, target.y);
  }
  ctx.bezierCurveTo(flip ? previous.cp1x : previous.cp2x, flip ? previous.cp1y : previous.cp2y, flip ? target.cp2x : target.cp1x, flip ? target.cp2y : target.cp1y, target.x, target.y);
}
function setRenderOpts(ctx, opts) {
  if (opts.translation) {
    ctx.translate(opts.translation[0], opts.translation[1]);
  }
  if (!isNullOrUndef(opts.rotation)) {
    ctx.rotate(opts.rotation);
  }
  if (opts.color) {
    ctx.fillStyle = opts.color;
  }
  if (opts.textAlign) {
    ctx.textAlign = opts.textAlign;
  }
  if (opts.textBaseline) {
    ctx.textBaseline = opts.textBaseline;
  }
}
function decorateText(ctx, x, y, line, opts) {
  if (opts.strikethrough || opts.underline) {
    const metrics = ctx.measureText(line);
    const left = x - metrics.actualBoundingBoxLeft;
    const right = x + metrics.actualBoundingBoxRight;
    const top = y - metrics.actualBoundingBoxAscent;
    const bottom = y + metrics.actualBoundingBoxDescent;
    const yDecoration = opts.strikethrough ? (top + bottom) / 2 : bottom;
    ctx.strokeStyle = ctx.fillStyle;
    ctx.beginPath();
    ctx.lineWidth = opts.decorationWidth || 2;
    ctx.moveTo(left, yDecoration);
    ctx.lineTo(right, yDecoration);
    ctx.stroke();
  }
}
function drawBackdrop(ctx, opts) {
  const oldColor = ctx.fillStyle;
  ctx.fillStyle = opts.color;
  ctx.fillRect(opts.left, opts.top, opts.width, opts.height);
  ctx.fillStyle = oldColor;
}
function renderText(ctx, text, x, y, font, opts = {}) {
  const lines = isArray(text) ? text : [text];
  const stroke = opts.strokeWidth > 0 && opts.strokeColor !== "";
  let i, line;
  ctx.save();
  ctx.font = font.string;
  setRenderOpts(ctx, opts);
  for (i = 0; i < lines.length; ++i) {
    line = lines[i];
    if (opts.backdrop) {
      drawBackdrop(ctx, opts.backdrop);
    }
    if (stroke) {
      if (opts.strokeColor) {
        ctx.strokeStyle = opts.strokeColor;
      }
      if (!isNullOrUndef(opts.strokeWidth)) {
        ctx.lineWidth = opts.strokeWidth;
      }
      ctx.strokeText(line, x, y, opts.maxWidth);
    }
    ctx.fillText(line, x, y, opts.maxWidth);
    decorateText(ctx, x, y, line, opts);
    y += Number(font.lineHeight);
  }
  ctx.restore();
}
function addRoundedRectPath(ctx, rect) {
  const {
    x,
    y,
    w,
    h,
    radius
  } = rect;
  ctx.arc(x + radius.topLeft, y + radius.topLeft, radius.topLeft, 1.5 * PI, PI, true);
  ctx.lineTo(x, y + h - radius.bottomLeft);
  ctx.arc(x + radius.bottomLeft, y + h - radius.bottomLeft, radius.bottomLeft, PI, HALF_PI, true);
  ctx.lineTo(x + w - radius.bottomRight, y + h);
  ctx.arc(x + w - radius.bottomRight, y + h - radius.bottomRight, radius.bottomRight, HALF_PI, 0, true);
  ctx.lineTo(x + w, y + radius.topRight);
  ctx.arc(x + w - radius.topRight, y + radius.topRight, radius.topRight, 0, -HALF_PI, true);
  ctx.lineTo(x + radius.topLeft, y);
}
var LINE_HEIGHT = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/;
var FONT_STYLE = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function toLineHeight(value, size) {
  const matches = ("" + value).match(LINE_HEIGHT);
  if (!matches || matches[1] === "normal") {
    return size * 1.2;
  }
  value = +matches[2];
  switch (matches[3]) {
    case "px":
      return value;
    case "%":
      value /= 100;
      break;
  }
  return size * value;
}
var numberOrZero = (v) => +v || 0;
function _readValueToProps(value, props) {
  const ret = {};
  const objProps = isObject(props);
  const keys = objProps ? Object.keys(props) : props;
  const read = isObject(value) ? objProps ? (prop) => valueOrDefault(value[prop], value[props[prop]]) : (prop) => value[prop] : () => value;
  for (const prop of keys) {
    ret[prop] = numberOrZero(read(prop));
  }
  return ret;
}
function toTRBL(value) {
  return _readValueToProps(value, {
    top: "y",
    right: "x",
    bottom: "y",
    left: "x"
  });
}
function toTRBLCorners(value) {
  return _readValueToProps(value, ["topLeft", "topRight", "bottomLeft", "bottomRight"]);
}
function toPadding(value) {
  const obj = toTRBL(value);
  obj.width = obj.left + obj.right;
  obj.height = obj.top + obj.bottom;
  return obj;
}
function toFont(options, fallback) {
  options = options || {};
  fallback = fallback || defaults.font;
  let size = valueOrDefault(options.size, fallback.size);
  if (typeof size === "string") {
    size = parseInt(size, 10);
  }
  let style = valueOrDefault(options.style, fallback.style);
  if (style && !("" + style).match(FONT_STYLE)) {
    console.warn('Invalid font style specified: "' + style + '"');
    style = void 0;
  }
  const font = {
    family: valueOrDefault(options.family, fallback.family),
    lineHeight: toLineHeight(valueOrDefault(options.lineHeight, fallback.lineHeight), size),
    size,
    style,
    weight: valueOrDefault(options.weight, fallback.weight),
    string: ""
  };
  font.string = toFontString(font);
  return font;
}
function resolve(inputs, context, index2, info) {
  let cacheable = true;
  let i, ilen, value;
  for (i = 0, ilen = inputs.length; i < ilen; ++i) {
    value = inputs[i];
    if (value === void 0) {
      continue;
    }
    if (context !== void 0 && typeof value === "function") {
      value = value(context);
      cacheable = false;
    }
    if (index2 !== void 0 && isArray(value)) {
      value = value[index2 % value.length];
      cacheable = false;
    }
    if (value !== void 0) {
      if (info && !cacheable) {
        info.cacheable = false;
      }
      return value;
    }
  }
}
function _addGrace(minmax, grace, beginAtZero) {
  const {
    min,
    max
  } = minmax;
  const change = toDimension(grace, (max - min) / 2);
  const keepZero = (value, add) => beginAtZero && value === 0 ? 0 : value + add;
  return {
    min: keepZero(min, -Math.abs(change)),
    max: keepZero(max, change)
  };
}
function createContext(parentContext, context) {
  return Object.assign(Object.create(parentContext), context);
}
function _createResolver(scopes, prefixes = [""], rootScopes, fallback, getTarget = () => scopes[0]) {
  const finalRootScopes = rootScopes || scopes;
  if (typeof fallback === "undefined") {
    fallback = _resolve("_fallback", scopes);
  }
  const cache = {
    [Symbol.toStringTag]: "Object",
    _cacheable: true,
    _scopes: scopes,
    _rootScopes: finalRootScopes,
    _fallback: fallback,
    _getTarget: getTarget,
    override: (scope) => _createResolver([scope, ...scopes], prefixes, finalRootScopes, fallback)
  };
  return new Proxy(cache, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(target, prop) {
      delete target[prop];
      delete target._keys;
      delete scopes[0][prop];
      return true;
    },
    /**
    * A trap for getting property values.
    */
    get(target, prop) {
      return _cached(target, prop, () => _resolveWithPrefixes(prop, prefixes, scopes, target));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(target, prop) {
      return Reflect.getOwnPropertyDescriptor(target._scopes[0], prop);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(scopes[0]);
    },
    /**
    * A trap for the in operator.
    */
    has(target, prop) {
      return getKeysFromAllScopes(target).includes(prop);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys(target) {
      return getKeysFromAllScopes(target);
    },
    /**
    * A trap for setting property values.
    */
    set(target, prop, value) {
      const storage = target._storage || (target._storage = getTarget());
      target[prop] = storage[prop] = value;
      delete target._keys;
      return true;
    }
  });
}
function _attachContext(proxy, context, subProxy, descriptorDefaults) {
  const cache = {
    _cacheable: false,
    _proxy: proxy,
    _context: context,
    _subProxy: subProxy,
    _stack: /* @__PURE__ */ new Set(),
    _descriptors: _descriptors(proxy, descriptorDefaults),
    setContext: (ctx) => _attachContext(proxy, ctx, subProxy, descriptorDefaults),
    override: (scope) => _attachContext(proxy.override(scope), context, subProxy, descriptorDefaults)
  };
  return new Proxy(cache, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(target, prop) {
      delete target[prop];
      delete proxy[prop];
      return true;
    },
    /**
    * A trap for getting property values.
    */
    get(target, prop, receiver) {
      return _cached(target, prop, () => _resolveWithContext(target, prop, receiver));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(target, prop) {
      return target._descriptors.allKeys ? Reflect.has(proxy, prop) ? {
        enumerable: true,
        configurable: true
      } : void 0 : Reflect.getOwnPropertyDescriptor(proxy, prop);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(proxy);
    },
    /**
    * A trap for the in operator.
    */
    has(target, prop) {
      return Reflect.has(proxy, prop);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys() {
      return Reflect.ownKeys(proxy);
    },
    /**
    * A trap for setting property values.
    */
    set(target, prop, value) {
      proxy[prop] = value;
      delete target[prop];
      return true;
    }
  });
}
function _descriptors(proxy, defaults2 = {
  scriptable: true,
  indexable: true
}) {
  const {
    _scriptable = defaults2.scriptable,
    _indexable = defaults2.indexable,
    _allKeys = defaults2.allKeys
  } = proxy;
  return {
    allKeys: _allKeys,
    scriptable: _scriptable,
    indexable: _indexable,
    isScriptable: isFunction(_scriptable) ? _scriptable : () => _scriptable,
    isIndexable: isFunction(_indexable) ? _indexable : () => _indexable
  };
}
var readKey = (prefix, name) => prefix ? prefix + _capitalize(name) : name;
var needsSubResolver = (prop, value) => isObject(value) && prop !== "adapters" && (Object.getPrototypeOf(value) === null || value.constructor === Object);
function _cached(target, prop, resolve2) {
  if (Object.prototype.hasOwnProperty.call(target, prop) || prop === "constructor") {
    return target[prop];
  }
  const value = resolve2();
  target[prop] = value;
  return value;
}
function _resolveWithContext(target, prop, receiver) {
  const {
    _proxy,
    _context,
    _subProxy,
    _descriptors: descriptors2
  } = target;
  let value = _proxy[prop];
  if (isFunction(value) && descriptors2.isScriptable(prop)) {
    value = _resolveScriptable(prop, value, target, receiver);
  }
  if (isArray(value) && value.length) {
    value = _resolveArray(prop, value, target, descriptors2.isIndexable);
  }
  if (needsSubResolver(prop, value)) {
    value = _attachContext(value, _context, _subProxy && _subProxy[prop], descriptors2);
  }
  return value;
}
function _resolveScriptable(prop, getValue, target, receiver) {
  const {
    _proxy,
    _context,
    _subProxy,
    _stack
  } = target;
  if (_stack.has(prop)) {
    throw new Error("Recursion detected: " + Array.from(_stack).join("->") + "->" + prop);
  }
  _stack.add(prop);
  let value = getValue(_context, _subProxy || receiver);
  _stack.delete(prop);
  if (needsSubResolver(prop, value)) {
    value = createSubResolver(_proxy._scopes, _proxy, prop, value);
  }
  return value;
}
function _resolveArray(prop, value, target, isIndexable) {
  const {
    _proxy,
    _context,
    _subProxy,
    _descriptors: descriptors2
  } = target;
  if (typeof _context.index !== "undefined" && isIndexable(prop)) {
    return value[_context.index % value.length];
  } else if (isObject(value[0])) {
    const arr = value;
    const scopes = _proxy._scopes.filter((s) => s !== arr);
    value = [];
    for (const item of arr) {
      const resolver = createSubResolver(scopes, _proxy, prop, item);
      value.push(_attachContext(resolver, _context, _subProxy && _subProxy[prop], descriptors2));
    }
  }
  return value;
}
function resolveFallback(fallback, prop, value) {
  return isFunction(fallback) ? fallback(prop, value) : fallback;
}
var getScope = (key, parent) => key === true ? parent : typeof key === "string" ? resolveObjectKey(parent, key) : void 0;
function addScopes(set2, parentScopes, key, parentFallback, value) {
  for (const parent of parentScopes) {
    const scope = getScope(key, parent);
    if (scope) {
      set2.add(scope);
      const fallback = resolveFallback(scope._fallback, key, value);
      if (typeof fallback !== "undefined" && fallback !== key && fallback !== parentFallback) {
        return fallback;
      }
    } else if (scope === false && typeof parentFallback !== "undefined" && key !== parentFallback) {
      return null;
    }
  }
  return false;
}
function createSubResolver(parentScopes, resolver, prop, value) {
  const rootScopes = resolver._rootScopes;
  const fallback = resolveFallback(resolver._fallback, prop, value);
  const allScopes = [...parentScopes, ...rootScopes];
  const set2 = /* @__PURE__ */ new Set();
  set2.add(value);
  let key = addScopesFromKey(set2, allScopes, prop, fallback || prop, value);
  if (key === null) {
    return false;
  }
  if (typeof fallback !== "undefined" && fallback !== prop) {
    key = addScopesFromKey(set2, allScopes, fallback, key, value);
    if (key === null) {
      return false;
    }
  }
  return _createResolver(Array.from(set2), [""], rootScopes, fallback, () => subGetTarget(resolver, prop, value));
}
function addScopesFromKey(set2, allScopes, key, fallback, item) {
  while (key) {
    key = addScopes(set2, allScopes, key, fallback, item);
  }
  return key;
}
function subGetTarget(resolver, prop, value) {
  const parent = resolver._getTarget();
  if (!(prop in parent)) {
    parent[prop] = {};
  }
  const target = parent[prop];
  if (isArray(target) && isObject(value)) {
    return value;
  }
  return target || {};
}
function _resolveWithPrefixes(prop, prefixes, scopes, proxy) {
  let value;
  for (const prefix of prefixes) {
    value = _resolve(readKey(prefix, prop), scopes);
    if (typeof value !== "undefined") {
      return needsSubResolver(prop, value) ? createSubResolver(scopes, proxy, prop, value) : value;
    }
  }
}
function _resolve(key, scopes) {
  for (const scope of scopes) {
    if (!scope) {
      continue;
    }
    const value = scope[key];
    if (typeof value !== "undefined") {
      return value;
    }
  }
}
function getKeysFromAllScopes(target) {
  let keys = target._keys;
  if (!keys) {
    keys = target._keys = resolveKeysFromAllScopes(target._scopes);
  }
  return keys;
}
function resolveKeysFromAllScopes(scopes) {
  const set2 = /* @__PURE__ */ new Set();
  for (const scope of scopes) {
    for (const key of Object.keys(scope).filter((k) => !k.startsWith("_"))) {
      set2.add(key);
    }
  }
  return Array.from(set2);
}
function _parseObjectDataRadialScale(meta, data, start, count) {
  const {
    iScale
  } = meta;
  const {
    key = "r"
  } = this._parsing;
  const parsed = new Array(count);
  let i, ilen, index2, item;
  for (i = 0, ilen = count; i < ilen; ++i) {
    index2 = i + start;
    item = data[index2];
    parsed[i] = {
      r: iScale.parse(resolveObjectKey(item, key), index2)
    };
  }
  return parsed;
}
var EPSILON = Number.EPSILON || 1e-14;
var getPoint = (points, i) => i < points.length && !points[i].skip && points[i];
var getValueAxis = (indexAxis) => indexAxis === "x" ? "y" : "x";
function splineCurve(firstPoint, middlePoint, afterPoint, t) {
  const previous = firstPoint.skip ? middlePoint : firstPoint;
  const current = middlePoint;
  const next = afterPoint.skip ? middlePoint : afterPoint;
  const d01 = distanceBetweenPoints(current, previous);
  const d12 = distanceBetweenPoints(next, current);
  let s01 = d01 / (d01 + d12);
  let s12 = d12 / (d01 + d12);
  s01 = isNaN(s01) ? 0 : s01;
  s12 = isNaN(s12) ? 0 : s12;
  const fa = t * s01;
  const fb = t * s12;
  return {
    previous: {
      x: current.x - fa * (next.x - previous.x),
      y: current.y - fa * (next.y - previous.y)
    },
    next: {
      x: current.x + fb * (next.x - previous.x),
      y: current.y + fb * (next.y - previous.y)
    }
  };
}
function monotoneAdjust(points, deltaK, mK) {
  const pointsLen = points.length;
  let alphaK, betaK, tauK, squaredMagnitude, pointCurrent;
  let pointAfter = getPoint(points, 0);
  for (let i = 0; i < pointsLen - 1; ++i) {
    pointCurrent = pointAfter;
    pointAfter = getPoint(points, i + 1);
    if (!pointCurrent || !pointAfter) {
      continue;
    }
    if (almostEquals(deltaK[i], 0, EPSILON)) {
      mK[i] = mK[i + 1] = 0;
      continue;
    }
    alphaK = mK[i] / deltaK[i];
    betaK = mK[i + 1] / deltaK[i];
    squaredMagnitude = Math.pow(alphaK, 2) + Math.pow(betaK, 2);
    if (squaredMagnitude <= 9) {
      continue;
    }
    tauK = 3 / Math.sqrt(squaredMagnitude);
    mK[i] = alphaK * tauK * deltaK[i];
    mK[i + 1] = betaK * tauK * deltaK[i];
  }
}
function monotoneCompute(points, mK, indexAxis = "x") {
  const valueAxis = getValueAxis(indexAxis);
  const pointsLen = points.length;
  let delta, pointBefore, pointCurrent;
  let pointAfter = getPoint(points, 0);
  for (let i = 0; i < pointsLen; ++i) {
    pointBefore = pointCurrent;
    pointCurrent = pointAfter;
    pointAfter = getPoint(points, i + 1);
    if (!pointCurrent) {
      continue;
    }
    const iPixel = pointCurrent[indexAxis];
    const vPixel = pointCurrent[valueAxis];
    if (pointBefore) {
      delta = (iPixel - pointBefore[indexAxis]) / 3;
      pointCurrent[`cp1${indexAxis}`] = iPixel - delta;
      pointCurrent[`cp1${valueAxis}`] = vPixel - delta * mK[i];
    }
    if (pointAfter) {
      delta = (pointAfter[indexAxis] - iPixel) / 3;
      pointCurrent[`cp2${indexAxis}`] = iPixel + delta;
      pointCurrent[`cp2${valueAxis}`] = vPixel + delta * mK[i];
    }
  }
}
function splineCurveMonotone(points, indexAxis = "x") {
  const valueAxis = getValueAxis(indexAxis);
  const pointsLen = points.length;
  const deltaK = Array(pointsLen).fill(0);
  const mK = Array(pointsLen);
  let i, pointBefore, pointCurrent;
  let pointAfter = getPoint(points, 0);
  for (i = 0; i < pointsLen; ++i) {
    pointBefore = pointCurrent;
    pointCurrent = pointAfter;
    pointAfter = getPoint(points, i + 1);
    if (!pointCurrent) {
      continue;
    }
    if (pointAfter) {
      const slopeDelta = pointAfter[indexAxis] - pointCurrent[indexAxis];
      deltaK[i] = slopeDelta !== 0 ? (pointAfter[valueAxis] - pointCurrent[valueAxis]) / slopeDelta : 0;
    }
    mK[i] = !pointBefore ? deltaK[i] : !pointAfter ? deltaK[i - 1] : sign(deltaK[i - 1]) !== sign(deltaK[i]) ? 0 : (deltaK[i - 1] + deltaK[i]) / 2;
  }
  monotoneAdjust(points, deltaK, mK);
  monotoneCompute(points, mK, indexAxis);
}
function capControlPoint(pt, min, max) {
  return Math.max(Math.min(pt, max), min);
}
function capBezierPoints(points, area) {
  let i, ilen, point, inArea, inAreaPrev;
  let inAreaNext = _isPointInArea(points[0], area);
  for (i = 0, ilen = points.length; i < ilen; ++i) {
    inAreaPrev = inArea;
    inArea = inAreaNext;
    inAreaNext = i < ilen - 1 && _isPointInArea(points[i + 1], area);
    if (!inArea) {
      continue;
    }
    point = points[i];
    if (inAreaPrev) {
      point.cp1x = capControlPoint(point.cp1x, area.left, area.right);
      point.cp1y = capControlPoint(point.cp1y, area.top, area.bottom);
    }
    if (inAreaNext) {
      point.cp2x = capControlPoint(point.cp2x, area.left, area.right);
      point.cp2y = capControlPoint(point.cp2y, area.top, area.bottom);
    }
  }
}
function _updateBezierControlPoints(points, options, area, loop, indexAxis) {
  let i, ilen, point, controlPoints;
  if (options.spanGaps) {
    points = points.filter((pt) => !pt.skip);
  }
  if (options.cubicInterpolationMode === "monotone") {
    splineCurveMonotone(points, indexAxis);
  } else {
    let prev = loop ? points[points.length - 1] : points[0];
    for (i = 0, ilen = points.length; i < ilen; ++i) {
      point = points[i];
      controlPoints = splineCurve(prev, point, points[Math.min(i + 1, ilen - (loop ? 0 : 1)) % ilen], options.tension);
      point.cp1x = controlPoints.previous.x;
      point.cp1y = controlPoints.previous.y;
      point.cp2x = controlPoints.next.x;
      point.cp2y = controlPoints.next.y;
      prev = point;
    }
  }
  if (options.capBezierPoints) {
    capBezierPoints(points, area);
  }
}
function _isDomSupported() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}
function _getParentNode(domNode) {
  let parent = domNode.parentNode;
  if (parent && parent.toString() === "[object ShadowRoot]") {
    parent = parent.host;
  }
  return parent;
}
function parseMaxStyle(styleValue, node, parentProperty) {
  let valueInPixels;
  if (typeof styleValue === "string") {
    valueInPixels = parseInt(styleValue, 10);
    if (styleValue.indexOf("%") !== -1) {
      valueInPixels = valueInPixels / 100 * node.parentNode[parentProperty];
    }
  } else {
    valueInPixels = styleValue;
  }
  return valueInPixels;
}
var getComputedStyle = (element) => element.ownerDocument.defaultView.getComputedStyle(element, null);
function getStyle(el, property) {
  return getComputedStyle(el).getPropertyValue(property);
}
var positions = ["top", "right", "bottom", "left"];
function getPositionedStyle(styles, style, suffix) {
  const result = {};
  suffix = suffix ? "-" + suffix : "";
  for (let i = 0; i < 4; i++) {
    const pos = positions[i];
    result[pos] = parseFloat(styles[style + "-" + pos + suffix]) || 0;
  }
  result.width = result.left + result.right;
  result.height = result.top + result.bottom;
  return result;
}
var useOffsetPos = (x, y, target) => (x > 0 || y > 0) && (!target || !target.shadowRoot);
function getCanvasPosition(e, canvas) {
  const touches = e.touches;
  const source = touches && touches.length ? touches[0] : e;
  const {
    offsetX,
    offsetY
  } = source;
  let box = false;
  let x, y;
  if (useOffsetPos(offsetX, offsetY, e.target)) {
    x = offsetX;
    y = offsetY;
  } else {
    const rect = canvas.getBoundingClientRect();
    x = source.clientX - rect.left;
    y = source.clientY - rect.top;
    box = true;
  }
  return {
    x,
    y,
    box
  };
}
function getRelativePosition(event, chart) {
  if ("native" in event) {
    return event;
  }
  const {
    canvas,
    currentDevicePixelRatio
  } = chart;
  const style = getComputedStyle(canvas);
  const borderBox = style.boxSizing === "border-box";
  const paddings = getPositionedStyle(style, "padding");
  const borders = getPositionedStyle(style, "border", "width");
  const {
    x,
    y,
    box
  } = getCanvasPosition(event, canvas);
  const xOffset = paddings.left + (box && borders.left);
  const yOffset = paddings.top + (box && borders.top);
  let {
    width,
    height
  } = chart;
  if (borderBox) {
    width -= paddings.width + borders.width;
    height -= paddings.height + borders.height;
  }
  return {
    x: Math.round((x - xOffset) / width * canvas.width / currentDevicePixelRatio),
    y: Math.round((y - yOffset) / height * canvas.height / currentDevicePixelRatio)
  };
}
function getContainerSize(canvas, width, height) {
  let maxWidth, maxHeight;
  if (width === void 0 || height === void 0) {
    const container = canvas && _getParentNode(canvas);
    if (!container) {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
    } else {
      const rect = container.getBoundingClientRect();
      const containerStyle = getComputedStyle(container);
      const containerBorder = getPositionedStyle(containerStyle, "border", "width");
      const containerPadding = getPositionedStyle(containerStyle, "padding");
      width = rect.width - containerPadding.width - containerBorder.width;
      height = rect.height - containerPadding.height - containerBorder.height;
      maxWidth = parseMaxStyle(containerStyle.maxWidth, container, "clientWidth");
      maxHeight = parseMaxStyle(containerStyle.maxHeight, container, "clientHeight");
    }
  }
  return {
    width,
    height,
    maxWidth: maxWidth || INFINITY,
    maxHeight: maxHeight || INFINITY
  };
}
var round1 = (v) => Math.round(v * 10) / 10;
function getMaximumSize(canvas, bbWidth, bbHeight, aspectRatio) {
  const style = getComputedStyle(canvas);
  const margins = getPositionedStyle(style, "margin");
  const maxWidth = parseMaxStyle(style.maxWidth, canvas, "clientWidth") || INFINITY;
  const maxHeight = parseMaxStyle(style.maxHeight, canvas, "clientHeight") || INFINITY;
  const containerSize = getContainerSize(canvas, bbWidth, bbHeight);
  let {
    width,
    height
  } = containerSize;
  if (style.boxSizing === "content-box") {
    const borders = getPositionedStyle(style, "border", "width");
    const paddings = getPositionedStyle(style, "padding");
    width -= paddings.width + borders.width;
    height -= paddings.height + borders.height;
  }
  width = Math.max(0, width - margins.width);
  height = Math.max(0, aspectRatio ? width / aspectRatio : height - margins.height);
  width = round1(Math.min(width, maxWidth, containerSize.maxWidth));
  height = round1(Math.min(height, maxHeight, containerSize.maxHeight));
  if (width && !height) {
    height = round1(width / 2);
  }
  const maintainHeight = bbWidth !== void 0 || bbHeight !== void 0;
  if (maintainHeight && aspectRatio && containerSize.height && height > containerSize.height) {
    height = containerSize.height;
    width = round1(Math.floor(height * aspectRatio));
  }
  return {
    width,
    height
  };
}
function retinaScale(chart, forceRatio, forceStyle) {
  const pixelRatio = forceRatio || 1;
  const deviceHeight = Math.floor(chart.height * pixelRatio);
  const deviceWidth = Math.floor(chart.width * pixelRatio);
  chart.height = Math.floor(chart.height);
  chart.width = Math.floor(chart.width);
  const canvas = chart.canvas;
  if (canvas.style && (forceStyle || !canvas.style.height && !canvas.style.width)) {
    canvas.style.height = `${chart.height}px`;
    canvas.style.width = `${chart.width}px`;
  }
  if (chart.currentDevicePixelRatio !== pixelRatio || canvas.height !== deviceHeight || canvas.width !== deviceWidth) {
    chart.currentDevicePixelRatio = pixelRatio;
    canvas.height = deviceHeight;
    canvas.width = deviceWidth;
    chart.ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    return true;
  }
  return false;
}
var supportsEventListenerOptions = function() {
  let passiveSupported = false;
  try {
    const options = {
      get passive() {
        passiveSupported = true;
        return false;
      }
    };
    if (_isDomSupported()) {
      window.addEventListener("test", null, options);
      window.removeEventListener("test", null, options);
    }
  } catch (e) {
  }
  return passiveSupported;
}();
function readUsedSize(element, property) {
  const value = getStyle(element, property);
  const matches = value && value.match(/^(\d+)(\.\d+)?px$/);
  return matches ? +matches[1] : void 0;
}
function _pointInLine(p1, p2, t, mode) {
  return {
    x: p1.x + t * (p2.x - p1.x),
    y: p1.y + t * (p2.y - p1.y)
  };
}
function _steppedInterpolation(p1, p2, t, mode) {
  return {
    x: p1.x + t * (p2.x - p1.x),
    y: mode === "middle" ? t < 0.5 ? p1.y : p2.y : mode === "after" ? t < 1 ? p1.y : p2.y : t > 0 ? p2.y : p1.y
  };
}
function _bezierInterpolation(p1, p2, t, mode) {
  const cp1 = {
    x: p1.cp2x,
    y: p1.cp2y
  };
  const cp2 = {
    x: p2.cp1x,
    y: p2.cp1y
  };
  const a = _pointInLine(p1, cp1, t);
  const b = _pointInLine(cp1, cp2, t);
  const c = _pointInLine(cp2, p2, t);
  const d = _pointInLine(a, b, t);
  const e = _pointInLine(b, c, t);
  return _pointInLine(d, e, t);
}
var getRightToLeftAdapter = function(rectX, width) {
  return {
    x(x) {
      return rectX + rectX + width - x;
    },
    setWidth(w) {
      width = w;
    },
    textAlign(align) {
      if (align === "center") {
        return align;
      }
      return align === "right" ? "left" : "right";
    },
    xPlus(x, value) {
      return x - value;
    },
    leftForLtr(x, itemWidth) {
      return x - itemWidth;
    }
  };
};
var getLeftToRightAdapter = function() {
  return {
    x(x) {
      return x;
    },
    setWidth(w) {
    },
    textAlign(align) {
      return align;
    },
    xPlus(x, value) {
      return x + value;
    },
    leftForLtr(x, _itemWidth) {
      return x;
    }
  };
};
function getRtlAdapter(rtl, rectX, width) {
  return rtl ? getRightToLeftAdapter(rectX, width) : getLeftToRightAdapter();
}
function overrideTextDirection(ctx, direction) {
  let style, original;
  if (direction === "ltr" || direction === "rtl") {
    style = ctx.canvas.style;
    original = [style.getPropertyValue("direction"), style.getPropertyPriority("direction")];
    style.setProperty("direction", direction, "important");
    ctx.prevTextDirection = original;
  }
}
function restoreTextDirection(ctx, original) {
  if (original !== void 0) {
    delete ctx.prevTextDirection;
    ctx.canvas.style.setProperty("direction", original[0], original[1]);
  }
}
function propertyFn(property) {
  if (property === "angle") {
    return {
      between: _angleBetween,
      compare: _angleDiff,
      normalize: _normalizeAngle
    };
  }
  return {
    between: _isBetween,
    compare: (a, b) => a - b,
    normalize: (x) => x
  };
}
function normalizeSegment({
  start,
  end,
  count,
  loop,
  style
}) {
  return {
    start: start % count,
    end: end % count,
    loop: loop && (end - start + 1) % count === 0,
    style
  };
}
function getSegment(segment, points, bounds) {
  const {
    property,
    start: startBound,
    end: endBound
  } = bounds;
  const {
    between,
    normalize
  } = propertyFn(property);
  const count = points.length;
  let {
    start,
    end,
    loop
  } = segment;
  let i, ilen;
  if (loop) {
    start += count;
    end += count;
    for (i = 0, ilen = count; i < ilen; ++i) {
      if (!between(normalize(points[start % count][property]), startBound, endBound)) {
        break;
      }
      start--;
      end--;
    }
    start %= count;
    end %= count;
  }
  if (end < start) {
    end += count;
  }
  return {
    start,
    end,
    loop,
    style: segment.style
  };
}
function _boundSegment(segment, points, bounds) {
  if (!bounds) {
    return [segment];
  }
  const {
    property,
    start: startBound,
    end: endBound
  } = bounds;
  const count = points.length;
  const {
    compare,
    between,
    normalize
  } = propertyFn(property);
  const {
    start,
    end,
    loop,
    style
  } = getSegment(segment, points, bounds);
  const result = [];
  let inside = false;
  let subStart = null;
  let value, point, prevValue;
  const startIsBefore = () => between(startBound, prevValue, value) && compare(startBound, prevValue) !== 0;
  const endIsBefore = () => compare(endBound, value) === 0 || between(endBound, prevValue, value);
  const shouldStart = () => inside || startIsBefore();
  const shouldStop = () => !inside || endIsBefore();
  for (let i = start, prev = start; i <= end; ++i) {
    point = points[i % count];
    if (point.skip) {
      continue;
    }
    value = normalize(point[property]);
    if (value === prevValue) {
      continue;
    }
    inside = between(value, startBound, endBound);
    if (subStart === null && shouldStart()) {
      subStart = compare(value, startBound) === 0 ? i : prev;
    }
    if (subStart !== null && shouldStop()) {
      result.push(normalizeSegment({
        start: subStart,
        end: i,
        loop,
        count,
        style
      }));
      subStart = null;
    }
    prev = i;
    prevValue = value;
  }
  if (subStart !== null) {
    result.push(normalizeSegment({
      start: subStart,
      end,
      loop,
      count,
      style
    }));
  }
  return result;
}
function _boundSegments(line, bounds) {
  const result = [];
  const segments = line.segments;
  for (let i = 0; i < segments.length; i++) {
    const sub = _boundSegment(segments[i], line.points, bounds);
    if (sub.length) {
      result.push(...sub);
    }
  }
  return result;
}
function findStartAndEnd(points, count, loop, spanGaps) {
  let start = 0;
  let end = count - 1;
  if (loop && !spanGaps) {
    while (start < count && !points[start].skip) {
      start++;
    }
  }
  while (start < count && points[start].skip) {
    start++;
  }
  start %= count;
  if (loop) {
    end += start;
  }
  while (end > start && points[end % count].skip) {
    end--;
  }
  end %= count;
  return {
    start,
    end
  };
}
function solidSegments(points, start, max, loop) {
  const count = points.length;
  const result = [];
  let last = start;
  let prev = points[start];
  let end;
  for (end = start + 1; end <= max; ++end) {
    const cur = points[end % count];
    if (cur.skip || cur.stop) {
      if (!prev.skip) {
        loop = false;
        result.push({
          start: start % count,
          end: (end - 1) % count,
          loop
        });
        start = last = cur.stop ? end : null;
      }
    } else {
      last = end;
      if (prev.skip) {
        start = end;
      }
    }
    prev = cur;
  }
  if (last !== null) {
    result.push({
      start: start % count,
      end: last % count,
      loop
    });
  }
  return result;
}
function _computeSegments(line, segmentOptions) {
  const points = line.points;
  const spanGaps = line.options.spanGaps;
  const count = points.length;
  if (!count) {
    return [];
  }
  const loop = !!line._loop;
  const {
    start,
    end
  } = findStartAndEnd(points, count, loop, spanGaps);
  if (spanGaps === true) {
    return splitByStyles(line, [{
      start,
      end,
      loop
    }], points, segmentOptions);
  }
  const max = end < start ? end + count : end;
  const completeLoop = !!line._fullLoop && start === 0 && end === count - 1;
  return splitByStyles(line, solidSegments(points, start, max, completeLoop), points, segmentOptions);
}
function splitByStyles(line, segments, points, segmentOptions) {
  if (!segmentOptions || !segmentOptions.setContext || !points) {
    return segments;
  }
  return doSplitByStyles(line, segments, points, segmentOptions);
}
function doSplitByStyles(line, segments, points, segmentOptions) {
  const chartContext = line._chart.getContext();
  const baseStyle = readStyle(line.options);
  const {
    _datasetIndex: datasetIndex,
    options: {
      spanGaps
    }
  } = line;
  const count = points.length;
  const result = [];
  let prevStyle = baseStyle;
  let start = segments[0].start;
  let i = start;
  function addStyle(s, e, l, st) {
    const dir = spanGaps ? -1 : 1;
    if (s === e) {
      return;
    }
    s += count;
    while (points[s % count].skip) {
      s -= dir;
    }
    while (points[e % count].skip) {
      e += dir;
    }
    if (s % count !== e % count) {
      result.push({
        start: s % count,
        end: e % count,
        loop: l,
        style: st
      });
      prevStyle = st;
      start = e % count;
    }
  }
  for (const segment of segments) {
    start = spanGaps ? start : segment.start;
    let prev = points[start % count];
    let style;
    for (i = start + 1; i <= segment.end; i++) {
      const pt = points[i % count];
      style = readStyle(segmentOptions.setContext(createContext(chartContext, {
        type: "segment",
        p0: prev,
        p1: pt,
        p0DataIndex: (i - 1) % count,
        p1DataIndex: i % count,
        datasetIndex
      })));
      if (styleChanged(style, prevStyle)) {
        addStyle(start, i - 1, segment.loop, prevStyle);
      }
      prev = pt;
      prevStyle = style;
    }
    if (start < i - 1) {
      addStyle(start, i - 1, segment.loop, prevStyle);
    }
  }
  return result;
}
function readStyle(options) {
  return {
    backgroundColor: options.backgroundColor,
    borderCapStyle: options.borderCapStyle,
    borderDash: options.borderDash,
    borderDashOffset: options.borderDashOffset,
    borderJoinStyle: options.borderJoinStyle,
    borderWidth: options.borderWidth,
    borderColor: options.borderColor
  };
}
function styleChanged(style, prevStyle) {
  if (!prevStyle) {
    return false;
  }
  const cache = [];
  const replacer = function(key, value) {
    if (!isPatternOrGradient(value)) {
      return value;
    }
    if (!cache.includes(value)) {
      cache.push(value);
    }
    return cache.indexOf(value);
  };
  return JSON.stringify(style, replacer) !== JSON.stringify(prevStyle, replacer);
}
function getSizeForArea(scale, chartArea, field) {
  return scale.options.clip ? scale[field] : chartArea[field];
}
function getDatasetArea(meta, chartArea) {
  const {
    xScale,
    yScale
  } = meta;
  if (xScale && yScale) {
    return {
      left: getSizeForArea(xScale, chartArea, "left"),
      right: getSizeForArea(xScale, chartArea, "right"),
      top: getSizeForArea(yScale, chartArea, "top"),
      bottom: getSizeForArea(yScale, chartArea, "bottom")
    };
  }
  return chartArea;
}
function getDatasetClipArea(chart, meta) {
  const clip = meta._clip;
  if (clip.disabled) {
    return false;
  }
  const area = getDatasetArea(meta, chart.chartArea);
  return {
    left: clip.left === false ? 0 : area.left - (clip.left === true ? 0 : clip.left),
    right: clip.right === false ? chart.width : area.right + (clip.right === true ? 0 : clip.right),
    top: clip.top === false ? 0 : area.top - (clip.top === true ? 0 : clip.top),
    bottom: clip.bottom === false ? chart.height : area.bottom + (clip.bottom === true ? 0 : clip.bottom)
  };
}

// node_modules/chart.js/dist/chart.js
var Animator = class {
  constructor() {
    this._request = null;
    this._charts = /* @__PURE__ */ new Map();
    this._running = false;
    this._lastDate = void 0;
  }
  _notify(chart, anims, date, type) {
    const callbacks = anims.listeners[type];
    const numSteps = anims.duration;
    callbacks.forEach((fn) => fn({
      chart,
      initial: anims.initial,
      numSteps,
      currentStep: Math.min(date - anims.start, numSteps)
    }));
  }
  _refresh() {
    if (this._request) {
      return;
    }
    this._running = true;
    this._request = requestAnimFrame.call(window, () => {
      this._update();
      this._request = null;
      if (this._running) {
        this._refresh();
      }
    });
  }
  _update(date = Date.now()) {
    let remaining = 0;
    this._charts.forEach((anims, chart) => {
      if (!anims.running || !anims.items.length) {
        return;
      }
      const items = anims.items;
      let i = items.length - 1;
      let draw2 = false;
      let item;
      for (; i >= 0; --i) {
        item = items[i];
        if (item._active) {
          if (item._total > anims.duration) {
            anims.duration = item._total;
          }
          item.tick(date);
          draw2 = true;
        } else {
          items[i] = items[items.length - 1];
          items.pop();
        }
      }
      if (draw2) {
        chart.draw();
        this._notify(chart, anims, date, "progress");
      }
      if (!items.length) {
        anims.running = false;
        this._notify(chart, anims, date, "complete");
        anims.initial = false;
      }
      remaining += items.length;
    });
    this._lastDate = date;
    if (remaining === 0) {
      this._running = false;
    }
  }
  _getAnims(chart) {
    const charts = this._charts;
    let anims = charts.get(chart);
    if (!anims) {
      anims = {
        running: false,
        initial: true,
        items: [],
        listeners: {
          complete: [],
          progress: []
        }
      };
      charts.set(chart, anims);
    }
    return anims;
  }
  listen(chart, event, cb) {
    this._getAnims(chart).listeners[event].push(cb);
  }
  add(chart, items) {
    if (!items || !items.length) {
      return;
    }
    this._getAnims(chart).items.push(...items);
  }
  has(chart) {
    return this._getAnims(chart).items.length > 0;
  }
  start(chart) {
    const anims = this._charts.get(chart);
    if (!anims) {
      return;
    }
    anims.running = true;
    anims.start = Date.now();
    anims.duration = anims.items.reduce((acc, cur) => Math.max(acc, cur._duration), 0);
    this._refresh();
  }
  running(chart) {
    if (!this._running) {
      return false;
    }
    const anims = this._charts.get(chart);
    if (!anims || !anims.running || !anims.items.length) {
      return false;
    }
    return true;
  }
  stop(chart) {
    const anims = this._charts.get(chart);
    if (!anims || !anims.items.length) {
      return;
    }
    const items = anims.items;
    let i = items.length - 1;
    for (; i >= 0; --i) {
      items[i].cancel();
    }
    anims.items = [];
    this._notify(chart, anims, Date.now(), "complete");
  }
  remove(chart) {
    return this._charts.delete(chart);
  }
};
var animator = /* @__PURE__ */ new Animator();
var transparent = "transparent";
var interpolators = {
  boolean(from2, to2, factor) {
    return factor > 0.5 ? to2 : from2;
  },
  color(from2, to2, factor) {
    const c0 = color(from2 || transparent);
    const c1 = c0.valid && color(to2 || transparent);
    return c1 && c1.valid ? c1.mix(c0, factor).hexString() : to2;
  },
  number(from2, to2, factor) {
    return from2 + (to2 - from2) * factor;
  }
};
var Animation = class {
  constructor(cfg, target, prop, to2) {
    const currentValue = target[prop];
    to2 = resolve([cfg.to, to2, currentValue, cfg.from]);
    const from2 = resolve([cfg.from, currentValue, to2]);
    this._active = true;
    this._fn = cfg.fn || interpolators[cfg.type || typeof from2];
    this._easing = effects[cfg.easing] || effects.linear;
    this._start = Math.floor(Date.now() + (cfg.delay || 0));
    this._duration = this._total = Math.floor(cfg.duration);
    this._loop = !!cfg.loop;
    this._target = target;
    this._prop = prop;
    this._from = from2;
    this._to = to2;
    this._promises = void 0;
  }
  active() {
    return this._active;
  }
  update(cfg, to2, date) {
    if (this._active) {
      this._notify(false);
      const currentValue = this._target[this._prop];
      const elapsed = date - this._start;
      const remain = this._duration - elapsed;
      this._start = date;
      this._duration = Math.floor(Math.max(remain, cfg.duration));
      this._total += elapsed;
      this._loop = !!cfg.loop;
      this._to = resolve([cfg.to, to2, currentValue, cfg.from]);
      this._from = resolve([cfg.from, currentValue, to2]);
    }
  }
  cancel() {
    if (this._active) {
      this.tick(Date.now());
      this._active = false;
      this._notify(false);
    }
  }
  tick(date) {
    const elapsed = date - this._start;
    const duration = this._duration;
    const prop = this._prop;
    const from2 = this._from;
    const loop = this._loop;
    const to2 = this._to;
    let factor;
    this._active = from2 !== to2 && (loop || elapsed < duration);
    if (!this._active) {
      this._target[prop] = to2;
      this._notify(true);
      return;
    }
    if (elapsed < 0) {
      this._target[prop] = from2;
      return;
    }
    factor = elapsed / duration % 2;
    factor = loop && factor > 1 ? 2 - factor : factor;
    factor = this._easing(Math.min(1, Math.max(0, factor)));
    this._target[prop] = this._fn(from2, to2, factor);
  }
  wait() {
    const promises = this._promises || (this._promises = []);
    return new Promise((res, rej) => {
      promises.push({
        res,
        rej
      });
    });
  }
  _notify(resolved) {
    const method = resolved ? "res" : "rej";
    const promises = this._promises || [];
    for (let i = 0; i < promises.length; i++) {
      promises[i][method]();
    }
  }
};
var Animations = class {
  constructor(chart, config) {
    this._chart = chart;
    this._properties = /* @__PURE__ */ new Map();
    this.configure(config);
  }
  configure(config) {
    if (!isObject(config)) {
      return;
    }
    const animationOptions = Object.keys(defaults.animation);
    const animatedProps = this._properties;
    Object.getOwnPropertyNames(config).forEach((key) => {
      const cfg = config[key];
      if (!isObject(cfg)) {
        return;
      }
      const resolved = {};
      for (const option of animationOptions) {
        resolved[option] = cfg[option];
      }
      (isArray(cfg.properties) && cfg.properties || [key]).forEach((prop) => {
        if (prop === key || !animatedProps.has(prop)) {
          animatedProps.set(prop, resolved);
        }
      });
    });
  }
  _animateOptions(target, values) {
    const newOptions = values.options;
    const options = resolveTargetOptions(target, newOptions);
    if (!options) {
      return [];
    }
    const animations = this._createAnimations(options, newOptions);
    if (newOptions.$shared) {
      awaitAll(target.options.$animations, newOptions).then(() => {
        target.options = newOptions;
      }, () => {
      });
    }
    return animations;
  }
  _createAnimations(target, values) {
    const animatedProps = this._properties;
    const animations = [];
    const running = target.$animations || (target.$animations = {});
    const props = Object.keys(values);
    const date = Date.now();
    let i;
    for (i = props.length - 1; i >= 0; --i) {
      const prop = props[i];
      if (prop.charAt(0) === "$") {
        continue;
      }
      if (prop === "options") {
        animations.push(...this._animateOptions(target, values));
        continue;
      }
      const value = values[prop];
      let animation = running[prop];
      const cfg = animatedProps.get(prop);
      if (animation) {
        if (cfg && animation.active()) {
          animation.update(cfg, value, date);
          continue;
        } else {
          animation.cancel();
        }
      }
      if (!cfg || !cfg.duration) {
        target[prop] = value;
        continue;
      }
      running[prop] = animation = new Animation(cfg, target, prop, value);
      animations.push(animation);
    }
    return animations;
  }
  update(target, values) {
    if (this._properties.size === 0) {
      Object.assign(target, values);
      return;
    }
    const animations = this._createAnimations(target, values);
    if (animations.length) {
      animator.add(this._chart, animations);
      return true;
    }
  }
};
function awaitAll(animations, properties) {
  const running = [];
  const keys = Object.keys(properties);
  for (let i = 0; i < keys.length; i++) {
    const anim = animations[keys[i]];
    if (anim && anim.active()) {
      running.push(anim.wait());
    }
  }
  return Promise.all(running);
}
function resolveTargetOptions(target, newOptions) {
  if (!newOptions) {
    return;
  }
  let options = target.options;
  if (!options) {
    target.options = newOptions;
    return;
  }
  if (options.$shared) {
    target.options = options = Object.assign({}, options, {
      $shared: false,
      $animations: {}
    });
  }
  return options;
}
function scaleClip(scale, allowedOverflow) {
  const opts = scale && scale.options || {};
  const reverse = opts.reverse;
  const min = opts.min === void 0 ? allowedOverflow : 0;
  const max = opts.max === void 0 ? allowedOverflow : 0;
  return {
    start: reverse ? max : min,
    end: reverse ? min : max
  };
}
function defaultClip(xScale, yScale, allowedOverflow) {
  if (allowedOverflow === false) {
    return false;
  }
  const x = scaleClip(xScale, allowedOverflow);
  const y = scaleClip(yScale, allowedOverflow);
  return {
    top: y.end,
    right: x.end,
    bottom: y.start,
    left: x.start
  };
}
function toClip(value) {
  let t, r, b, l;
  if (isObject(value)) {
    t = value.top;
    r = value.right;
    b = value.bottom;
    l = value.left;
  } else {
    t = r = b = l = value;
  }
  return {
    top: t,
    right: r,
    bottom: b,
    left: l,
    disabled: value === false
  };
}
function getSortedDatasetIndices(chart, filterVisible) {
  const keys = [];
  const metasets = chart._getSortedDatasetMetas(filterVisible);
  let i, ilen;
  for (i = 0, ilen = metasets.length; i < ilen; ++i) {
    keys.push(metasets[i].index);
  }
  return keys;
}
function applyStack(stack, value, dsIndex, options = {}) {
  const keys = stack.keys;
  const singleMode = options.mode === "single";
  let i, ilen, datasetIndex, otherValue;
  if (value === null) {
    return;
  }
  let found = false;
  for (i = 0, ilen = keys.length; i < ilen; ++i) {
    datasetIndex = +keys[i];
    if (datasetIndex === dsIndex) {
      found = true;
      if (options.all) {
        continue;
      }
      break;
    }
    otherValue = stack.values[datasetIndex];
    if (isNumberFinite(otherValue) && (singleMode || value === 0 || sign(value) === sign(otherValue))) {
      value += otherValue;
    }
  }
  if (!found && !options.all) {
    return 0;
  }
  return value;
}
function convertObjectDataToArray(data, meta) {
  const {
    iScale,
    vScale
  } = meta;
  const iAxisKey = iScale.axis === "x" ? "x" : "y";
  const vAxisKey = vScale.axis === "x" ? "x" : "y";
  const keys = Object.keys(data);
  const adata = new Array(keys.length);
  let i, ilen, key;
  for (i = 0, ilen = keys.length; i < ilen; ++i) {
    key = keys[i];
    adata[i] = {
      [iAxisKey]: key,
      [vAxisKey]: data[key]
    };
  }
  return adata;
}
function isStacked(scale, meta) {
  const stacked = scale && scale.options.stacked;
  return stacked || stacked === void 0 && meta.stack !== void 0;
}
function getStackKey(indexScale, valueScale, meta) {
  return `${indexScale.id}.${valueScale.id}.${meta.stack || meta.type}`;
}
function getUserBounds(scale) {
  const {
    min,
    max,
    minDefined,
    maxDefined
  } = scale.getUserBounds();
  return {
    min: minDefined ? min : Number.NEGATIVE_INFINITY,
    max: maxDefined ? max : Number.POSITIVE_INFINITY
  };
}
function getOrCreateStack(stacks, stackKey, indexValue) {
  const subStack = stacks[stackKey] || (stacks[stackKey] = {});
  return subStack[indexValue] || (subStack[indexValue] = {});
}
function getLastIndexInStack(stack, vScale, positive, type) {
  for (const meta of vScale.getMatchingVisibleMetas(type).reverse()) {
    const value = stack[meta.index];
    if (positive && value > 0 || !positive && value < 0) {
      return meta.index;
    }
  }
  return null;
}
function updateStacks(controller, parsed) {
  const {
    chart,
    _cachedMeta: meta
  } = controller;
  const stacks = chart._stacks || (chart._stacks = {});
  const {
    iScale,
    vScale,
    index: datasetIndex
  } = meta;
  const iAxis = iScale.axis;
  const vAxis = vScale.axis;
  const key = getStackKey(iScale, vScale, meta);
  const ilen = parsed.length;
  let stack;
  for (let i = 0; i < ilen; ++i) {
    const item = parsed[i];
    const {
      [iAxis]: index2,
      [vAxis]: value
    } = item;
    const itemStacks = item._stacks || (item._stacks = {});
    stack = itemStacks[vAxis] = getOrCreateStack(stacks, key, index2);
    stack[datasetIndex] = value;
    stack._top = getLastIndexInStack(stack, vScale, true, meta.type);
    stack._bottom = getLastIndexInStack(stack, vScale, false, meta.type);
    const visualValues = stack._visualValues || (stack._visualValues = {});
    visualValues[datasetIndex] = value;
  }
}
function getFirstScaleId(chart, axis) {
  const scales2 = chart.scales;
  return Object.keys(scales2).filter((key) => scales2[key].axis === axis).shift();
}
function createDatasetContext(parent, index2) {
  return createContext(parent, {
    active: false,
    dataset: void 0,
    datasetIndex: index2,
    index: index2,
    mode: "default",
    type: "dataset"
  });
}
function createDataContext(parent, index2, element) {
  return createContext(parent, {
    active: false,
    dataIndex: index2,
    parsed: void 0,
    raw: void 0,
    element,
    index: index2,
    mode: "default",
    type: "data"
  });
}
function clearStacks(meta, items) {
  const datasetIndex = meta.controller.index;
  const axis = meta.vScale && meta.vScale.axis;
  if (!axis) {
    return;
  }
  items = items || meta._parsed;
  for (const parsed of items) {
    const stacks = parsed._stacks;
    if (!stacks || stacks[axis] === void 0 || stacks[axis][datasetIndex] === void 0) {
      return;
    }
    delete stacks[axis][datasetIndex];
    if (stacks[axis]._visualValues !== void 0 && stacks[axis]._visualValues[datasetIndex] !== void 0) {
      delete stacks[axis]._visualValues[datasetIndex];
    }
  }
}
var isDirectUpdateMode = (mode) => mode === "reset" || mode === "none";
var cloneIfNotShared = (cached, shared) => shared ? cached : Object.assign({}, cached);
var createStack = (canStack, meta, chart) => canStack && !meta.hidden && meta._stacked && {
  keys: getSortedDatasetIndices(chart, true),
  values: null
};
var DatasetController = class {
  static defaults = {};
  static datasetElementType = null;
  static dataElementType = null;
  constructor(chart, datasetIndex) {
    this.chart = chart;
    this._ctx = chart.ctx;
    this.index = datasetIndex;
    this._cachedDataOpts = {};
    this._cachedMeta = this.getMeta();
    this._type = this._cachedMeta.type;
    this.options = void 0;
    this._parsing = false;
    this._data = void 0;
    this._objectData = void 0;
    this._sharedOptions = void 0;
    this._drawStart = void 0;
    this._drawCount = void 0;
    this.enableOptionSharing = false;
    this.supportsDecimation = false;
    this.$context = void 0;
    this._syncList = [];
    this.datasetElementType = new.target.datasetElementType;
    this.dataElementType = new.target.dataElementType;
    this.initialize();
  }
  initialize() {
    const meta = this._cachedMeta;
    this.configure();
    this.linkScales();
    meta._stacked = isStacked(meta.vScale, meta);
    this.addElements();
    if (this.options.fill && !this.chart.isPluginEnabled("filler")) {
      console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options");
    }
  }
  updateIndex(datasetIndex) {
    if (this.index !== datasetIndex) {
      clearStacks(this._cachedMeta);
    }
    this.index = datasetIndex;
  }
  linkScales() {
    const chart = this.chart;
    const meta = this._cachedMeta;
    const dataset = this.getDataset();
    const chooseId = (axis, x, y, r) => axis === "x" ? x : axis === "r" ? r : y;
    const xid = meta.xAxisID = valueOrDefault(dataset.xAxisID, getFirstScaleId(chart, "x"));
    const yid = meta.yAxisID = valueOrDefault(dataset.yAxisID, getFirstScaleId(chart, "y"));
    const rid = meta.rAxisID = valueOrDefault(dataset.rAxisID, getFirstScaleId(chart, "r"));
    const indexAxis = meta.indexAxis;
    const iid = meta.iAxisID = chooseId(indexAxis, xid, yid, rid);
    const vid = meta.vAxisID = chooseId(indexAxis, yid, xid, rid);
    meta.xScale = this.getScaleForId(xid);
    meta.yScale = this.getScaleForId(yid);
    meta.rScale = this.getScaleForId(rid);
    meta.iScale = this.getScaleForId(iid);
    meta.vScale = this.getScaleForId(vid);
  }
  getDataset() {
    return this.chart.data.datasets[this.index];
  }
  getMeta() {
    return this.chart.getDatasetMeta(this.index);
  }
  getScaleForId(scaleID) {
    return this.chart.scales[scaleID];
  }
  _getOtherScale(scale) {
    const meta = this._cachedMeta;
    return scale === meta.iScale ? meta.vScale : meta.iScale;
  }
  reset() {
    this._update("reset");
  }
  _destroy() {
    const meta = this._cachedMeta;
    if (this._data) {
      unlistenArrayEvents(this._data, this);
    }
    if (meta._stacked) {
      clearStacks(meta);
    }
  }
  _dataCheck() {
    const dataset = this.getDataset();
    const data = dataset.data || (dataset.data = []);
    const _data = this._data;
    if (isObject(data)) {
      const meta = this._cachedMeta;
      this._data = convertObjectDataToArray(data, meta);
    } else if (_data !== data) {
      if (_data) {
        unlistenArrayEvents(_data, this);
        const meta = this._cachedMeta;
        clearStacks(meta);
        meta._parsed = [];
      }
      if (data && Object.isExtensible(data)) {
        listenArrayEvents(data, this);
      }
      this._syncList = [];
      this._data = data;
    }
  }
  addElements() {
    const meta = this._cachedMeta;
    this._dataCheck();
    if (this.datasetElementType) {
      meta.dataset = new this.datasetElementType();
    }
  }
  buildOrUpdateElements(resetNewElements) {
    const meta = this._cachedMeta;
    const dataset = this.getDataset();
    let stackChanged = false;
    this._dataCheck();
    const oldStacked = meta._stacked;
    meta._stacked = isStacked(meta.vScale, meta);
    if (meta.stack !== dataset.stack) {
      stackChanged = true;
      clearStacks(meta);
      meta.stack = dataset.stack;
    }
    this._resyncElements(resetNewElements);
    if (stackChanged || oldStacked !== meta._stacked) {
      updateStacks(this, meta._parsed);
      meta._stacked = isStacked(meta.vScale, meta);
    }
  }
  configure() {
    const config = this.chart.config;
    const scopeKeys = config.datasetScopeKeys(this._type);
    const scopes = config.getOptionScopes(this.getDataset(), scopeKeys, true);
    this.options = config.createResolver(scopes, this.getContext());
    this._parsing = this.options.parsing;
    this._cachedDataOpts = {};
  }
  parse(start, count) {
    const {
      _cachedMeta: meta,
      _data: data
    } = this;
    const {
      iScale,
      _stacked
    } = meta;
    const iAxis = iScale.axis;
    let sorted = start === 0 && count === data.length ? true : meta._sorted;
    let prev = start > 0 && meta._parsed[start - 1];
    let i, cur, parsed;
    if (this._parsing === false) {
      meta._parsed = data;
      meta._sorted = true;
      parsed = data;
    } else {
      if (isArray(data[start])) {
        parsed = this.parseArrayData(meta, data, start, count);
      } else if (isObject(data[start])) {
        parsed = this.parseObjectData(meta, data, start, count);
      } else {
        parsed = this.parsePrimitiveData(meta, data, start, count);
      }
      const isNotInOrderComparedToPrev = () => cur[iAxis] === null || prev && cur[iAxis] < prev[iAxis];
      for (i = 0; i < count; ++i) {
        meta._parsed[i + start] = cur = parsed[i];
        if (sorted) {
          if (isNotInOrderComparedToPrev()) {
            sorted = false;
          }
          prev = cur;
        }
      }
      meta._sorted = sorted;
    }
    if (_stacked) {
      updateStacks(this, parsed);
    }
  }
  parsePrimitiveData(meta, data, start, count) {
    const {
      iScale,
      vScale
    } = meta;
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    const labels = iScale.getLabels();
    const singleScale = iScale === vScale;
    const parsed = new Array(count);
    let i, ilen, index2;
    for (i = 0, ilen = count; i < ilen; ++i) {
      index2 = i + start;
      parsed[i] = {
        [iAxis]: singleScale || iScale.parse(labels[index2], index2),
        [vAxis]: vScale.parse(data[index2], index2)
      };
    }
    return parsed;
  }
  parseArrayData(meta, data, start, count) {
    const {
      xScale,
      yScale
    } = meta;
    const parsed = new Array(count);
    let i, ilen, index2, item;
    for (i = 0, ilen = count; i < ilen; ++i) {
      index2 = i + start;
      item = data[index2];
      parsed[i] = {
        x: xScale.parse(item[0], index2),
        y: yScale.parse(item[1], index2)
      };
    }
    return parsed;
  }
  parseObjectData(meta, data, start, count) {
    const {
      xScale,
      yScale
    } = meta;
    const {
      xAxisKey = "x",
      yAxisKey = "y"
    } = this._parsing;
    const parsed = new Array(count);
    let i, ilen, index2, item;
    for (i = 0, ilen = count; i < ilen; ++i) {
      index2 = i + start;
      item = data[index2];
      parsed[i] = {
        x: xScale.parse(resolveObjectKey(item, xAxisKey), index2),
        y: yScale.parse(resolveObjectKey(item, yAxisKey), index2)
      };
    }
    return parsed;
  }
  getParsed(index2) {
    return this._cachedMeta._parsed[index2];
  }
  getDataElement(index2) {
    return this._cachedMeta.data[index2];
  }
  applyStack(scale, parsed, mode) {
    const chart = this.chart;
    const meta = this._cachedMeta;
    const value = parsed[scale.axis];
    const stack = {
      keys: getSortedDatasetIndices(chart, true),
      values: parsed._stacks[scale.axis]._visualValues
    };
    return applyStack(stack, value, meta.index, {
      mode
    });
  }
  updateRangeFromParsed(range, scale, parsed, stack) {
    const parsedValue = parsed[scale.axis];
    let value = parsedValue === null ? NaN : parsedValue;
    const values = stack && parsed._stacks[scale.axis];
    if (stack && values) {
      stack.values = values;
      value = applyStack(stack, parsedValue, this._cachedMeta.index);
    }
    range.min = Math.min(range.min, value);
    range.max = Math.max(range.max, value);
  }
  getMinMax(scale, canStack) {
    const meta = this._cachedMeta;
    const _parsed = meta._parsed;
    const sorted = meta._sorted && scale === meta.iScale;
    const ilen = _parsed.length;
    const otherScale = this._getOtherScale(scale);
    const stack = createStack(canStack, meta, this.chart);
    const range = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    };
    const {
      min: otherMin,
      max: otherMax
    } = getUserBounds(otherScale);
    let i, parsed;
    function _skip() {
      parsed = _parsed[i];
      const otherValue = parsed[otherScale.axis];
      return !isNumberFinite(parsed[scale.axis]) || otherMin > otherValue || otherMax < otherValue;
    }
    for (i = 0; i < ilen; ++i) {
      if (_skip()) {
        continue;
      }
      this.updateRangeFromParsed(range, scale, parsed, stack);
      if (sorted) {
        break;
      }
    }
    if (sorted) {
      for (i = ilen - 1; i >= 0; --i) {
        if (_skip()) {
          continue;
        }
        this.updateRangeFromParsed(range, scale, parsed, stack);
        break;
      }
    }
    return range;
  }
  getAllParsedValues(scale) {
    const parsed = this._cachedMeta._parsed;
    const values = [];
    let i, ilen, value;
    for (i = 0, ilen = parsed.length; i < ilen; ++i) {
      value = parsed[i][scale.axis];
      if (isNumberFinite(value)) {
        values.push(value);
      }
    }
    return values;
  }
  getMaxOverflow() {
    return false;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const iScale = meta.iScale;
    const vScale = meta.vScale;
    const parsed = this.getParsed(index2);
    return {
      label: iScale ? "" + iScale.getLabelForValue(parsed[iScale.axis]) : "",
      value: vScale ? "" + vScale.getLabelForValue(parsed[vScale.axis]) : ""
    };
  }
  _update(mode) {
    const meta = this._cachedMeta;
    this.update(mode || "default");
    meta._clip = toClip(valueOrDefault(this.options.clip, defaultClip(meta.xScale, meta.yScale, this.getMaxOverflow())));
  }
  update(mode) {
  }
  draw() {
    const ctx = this._ctx;
    const chart = this.chart;
    const meta = this._cachedMeta;
    const elements2 = meta.data || [];
    const area = chart.chartArea;
    const active = [];
    const start = this._drawStart || 0;
    const count = this._drawCount || elements2.length - start;
    const drawActiveElementsOnTop = this.options.drawActiveElementsOnTop;
    let i;
    if (meta.dataset) {
      meta.dataset.draw(ctx, area, start, count);
    }
    for (i = start; i < start + count; ++i) {
      const element = elements2[i];
      if (element.hidden) {
        continue;
      }
      if (element.active && drawActiveElementsOnTop) {
        active.push(element);
      } else {
        element.draw(ctx, area);
      }
    }
    for (i = 0; i < active.length; ++i) {
      active[i].draw(ctx, area);
    }
  }
  getStyle(index2, active) {
    const mode = active ? "active" : "default";
    return index2 === void 0 && this._cachedMeta.dataset ? this.resolveDatasetElementOptions(mode) : this.resolveDataElementOptions(index2 || 0, mode);
  }
  getContext(index2, active, mode) {
    const dataset = this.getDataset();
    let context;
    if (index2 >= 0 && index2 < this._cachedMeta.data.length) {
      const element = this._cachedMeta.data[index2];
      context = element.$context || (element.$context = createDataContext(this.getContext(), index2, element));
      context.parsed = this.getParsed(index2);
      context.raw = dataset.data[index2];
      context.index = context.dataIndex = index2;
    } else {
      context = this.$context || (this.$context = createDatasetContext(this.chart.getContext(), this.index));
      context.dataset = dataset;
      context.index = context.datasetIndex = this.index;
    }
    context.active = !!active;
    context.mode = mode;
    return context;
  }
  resolveDatasetElementOptions(mode) {
    return this._resolveElementOptions(this.datasetElementType.id, mode);
  }
  resolveDataElementOptions(index2, mode) {
    return this._resolveElementOptions(this.dataElementType.id, mode, index2);
  }
  _resolveElementOptions(elementType, mode = "default", index2) {
    const active = mode === "active";
    const cache = this._cachedDataOpts;
    const cacheKey = elementType + "-" + mode;
    const cached = cache[cacheKey];
    const sharing = this.enableOptionSharing && defined(index2);
    if (cached) {
      return cloneIfNotShared(cached, sharing);
    }
    const config = this.chart.config;
    const scopeKeys = config.datasetElementScopeKeys(this._type, elementType);
    const prefixes = active ? [`${elementType}Hover`, "hover", elementType, ""] : [elementType, ""];
    const scopes = config.getOptionScopes(this.getDataset(), scopeKeys);
    const names2 = Object.keys(defaults.elements[elementType]);
    const context = () => this.getContext(index2, active, mode);
    const values = config.resolveNamedOptions(scopes, names2, context, prefixes);
    if (values.$shared) {
      values.$shared = sharing;
      cache[cacheKey] = Object.freeze(cloneIfNotShared(values, sharing));
    }
    return values;
  }
  _resolveAnimations(index2, transition, active) {
    const chart = this.chart;
    const cache = this._cachedDataOpts;
    const cacheKey = `animation-${transition}`;
    const cached = cache[cacheKey];
    if (cached) {
      return cached;
    }
    let options;
    if (chart.options.animation !== false) {
      const config = this.chart.config;
      const scopeKeys = config.datasetAnimationScopeKeys(this._type, transition);
      const scopes = config.getOptionScopes(this.getDataset(), scopeKeys);
      options = config.createResolver(scopes, this.getContext(index2, active, transition));
    }
    const animations = new Animations(chart, options && options.animations);
    if (options && options._cacheable) {
      cache[cacheKey] = Object.freeze(animations);
    }
    return animations;
  }
  getSharedOptions(options) {
    if (!options.$shared) {
      return;
    }
    return this._sharedOptions || (this._sharedOptions = Object.assign({}, options));
  }
  includeOptions(mode, sharedOptions) {
    return !sharedOptions || isDirectUpdateMode(mode) || this.chart._animationsDisabled;
  }
  _getSharedOptions(start, mode) {
    const firstOpts = this.resolveDataElementOptions(start, mode);
    const previouslySharedOptions = this._sharedOptions;
    const sharedOptions = this.getSharedOptions(firstOpts);
    const includeOptions = this.includeOptions(mode, sharedOptions) || sharedOptions !== previouslySharedOptions;
    this.updateSharedOptions(sharedOptions, mode, firstOpts);
    return {
      sharedOptions,
      includeOptions
    };
  }
  updateElement(element, index2, properties, mode) {
    if (isDirectUpdateMode(mode)) {
      Object.assign(element, properties);
    } else {
      this._resolveAnimations(index2, mode).update(element, properties);
    }
  }
  updateSharedOptions(sharedOptions, mode, newOptions) {
    if (sharedOptions && !isDirectUpdateMode(mode)) {
      this._resolveAnimations(void 0, mode).update(sharedOptions, newOptions);
    }
  }
  _setStyle(element, index2, mode, active) {
    element.active = active;
    const options = this.getStyle(index2, active);
    this._resolveAnimations(index2, mode, active).update(element, {
      options: !active && this.getSharedOptions(options) || options
    });
  }
  removeHoverStyle(element, datasetIndex, index2) {
    this._setStyle(element, index2, "active", false);
  }
  setHoverStyle(element, datasetIndex, index2) {
    this._setStyle(element, index2, "active", true);
  }
  _removeDatasetHoverStyle() {
    const element = this._cachedMeta.dataset;
    if (element) {
      this._setStyle(element, void 0, "active", false);
    }
  }
  _setDatasetHoverStyle() {
    const element = this._cachedMeta.dataset;
    if (element) {
      this._setStyle(element, void 0, "active", true);
    }
  }
  _resyncElements(resetNewElements) {
    const data = this._data;
    const elements2 = this._cachedMeta.data;
    for (const [method, arg1, arg2] of this._syncList) {
      this[method](arg1, arg2);
    }
    this._syncList = [];
    const numMeta = elements2.length;
    const numData = data.length;
    const count = Math.min(numData, numMeta);
    if (count) {
      this.parse(0, count);
    }
    if (numData > numMeta) {
      this._insertElements(numMeta, numData - numMeta, resetNewElements);
    } else if (numData < numMeta) {
      this._removeElements(numData, numMeta - numData);
    }
  }
  _insertElements(start, count, resetNewElements = true) {
    const meta = this._cachedMeta;
    const data = meta.data;
    const end = start + count;
    let i;
    const move = (arr) => {
      arr.length += count;
      for (i = arr.length - 1; i >= end; i--) {
        arr[i] = arr[i - count];
      }
    };
    move(data);
    for (i = start; i < end; ++i) {
      data[i] = new this.dataElementType();
    }
    if (this._parsing) {
      move(meta._parsed);
    }
    this.parse(start, count);
    if (resetNewElements) {
      this.updateElements(data, start, count, "reset");
    }
  }
  updateElements(element, start, count, mode) {
  }
  _removeElements(start, count) {
    const meta = this._cachedMeta;
    if (this._parsing) {
      const removed = meta._parsed.splice(start, count);
      if (meta._stacked) {
        clearStacks(meta, removed);
      }
    }
    meta.data.splice(start, count);
  }
  _sync(args) {
    if (this._parsing) {
      this._syncList.push(args);
    } else {
      const [method, arg1, arg2] = args;
      this[method](arg1, arg2);
    }
    this.chart._dataChanges.push([this.index, ...args]);
  }
  _onDataPush() {
    const count = arguments.length;
    this._sync(["_insertElements", this.getDataset().data.length - count, count]);
  }
  _onDataPop() {
    this._sync(["_removeElements", this._cachedMeta.data.length - 1, 1]);
  }
  _onDataShift() {
    this._sync(["_removeElements", 0, 1]);
  }
  _onDataSplice(start, count) {
    if (count) {
      this._sync(["_removeElements", start, count]);
    }
    const newCount = arguments.length - 2;
    if (newCount) {
      this._sync(["_insertElements", start, newCount]);
    }
  }
  _onDataUnshift() {
    this._sync(["_insertElements", 0, arguments.length]);
  }
};
function getAllScaleValues(scale, type) {
  if (!scale._cache.$bar) {
    const visibleMetas = scale.getMatchingVisibleMetas(type);
    let values = [];
    for (let i = 0, ilen = visibleMetas.length; i < ilen; i++) {
      values = values.concat(visibleMetas[i].controller.getAllParsedValues(scale));
    }
    scale._cache.$bar = _arrayUnique(values.sort((a, b) => a - b));
  }
  return scale._cache.$bar;
}
function computeMinSampleSize(meta) {
  const scale = meta.iScale;
  const values = getAllScaleValues(scale, meta.type);
  let min = scale._length;
  let i, ilen, curr, prev;
  const updateMinAndPrev = () => {
    if (curr === 32767 || curr === -32768) {
      return;
    }
    if (defined(prev)) {
      min = Math.min(min, Math.abs(curr - prev) || min);
    }
    prev = curr;
  };
  for (i = 0, ilen = values.length; i < ilen; ++i) {
    curr = scale.getPixelForValue(values[i]);
    updateMinAndPrev();
  }
  prev = void 0;
  for (i = 0, ilen = scale.ticks.length; i < ilen; ++i) {
    curr = scale.getPixelForTick(i);
    updateMinAndPrev();
  }
  return min;
}
function computeFitCategoryTraits(index2, ruler, options, stackCount) {
  const thickness = options.barThickness;
  let size, ratio;
  if (isNullOrUndef(thickness)) {
    size = ruler.min * options.categoryPercentage;
    ratio = options.barPercentage;
  } else {
    size = thickness * stackCount;
    ratio = 1;
  }
  return {
    chunk: size / stackCount,
    ratio,
    start: ruler.pixels[index2] - size / 2
  };
}
function computeFlexCategoryTraits(index2, ruler, options, stackCount) {
  const pixels = ruler.pixels;
  const curr = pixels[index2];
  let prev = index2 > 0 ? pixels[index2 - 1] : null;
  let next = index2 < pixels.length - 1 ? pixels[index2 + 1] : null;
  const percent = options.categoryPercentage;
  if (prev === null) {
    prev = curr - (next === null ? ruler.end - ruler.start : next - curr);
  }
  if (next === null) {
    next = curr + curr - prev;
  }
  const start = curr - (curr - Math.min(prev, next)) / 2 * percent;
  const size = Math.abs(next - prev) / 2 * percent;
  return {
    chunk: size / stackCount,
    ratio: options.barPercentage,
    start
  };
}
function parseFloatBar(entry, item, vScale, i) {
  const startValue = vScale.parse(entry[0], i);
  const endValue = vScale.parse(entry[1], i);
  const min = Math.min(startValue, endValue);
  const max = Math.max(startValue, endValue);
  let barStart = min;
  let barEnd = max;
  if (Math.abs(min) > Math.abs(max)) {
    barStart = max;
    barEnd = min;
  }
  item[vScale.axis] = barEnd;
  item._custom = {
    barStart,
    barEnd,
    start: startValue,
    end: endValue,
    min,
    max
  };
}
function parseValue(entry, item, vScale, i) {
  if (isArray(entry)) {
    parseFloatBar(entry, item, vScale, i);
  } else {
    item[vScale.axis] = vScale.parse(entry, i);
  }
  return item;
}
function parseArrayOrPrimitive(meta, data, start, count) {
  const iScale = meta.iScale;
  const vScale = meta.vScale;
  const labels = iScale.getLabels();
  const singleScale = iScale === vScale;
  const parsed = [];
  let i, ilen, item, entry;
  for (i = start, ilen = start + count; i < ilen; ++i) {
    entry = data[i];
    item = {};
    item[iScale.axis] = singleScale || iScale.parse(labels[i], i);
    parsed.push(parseValue(entry, item, vScale, i));
  }
  return parsed;
}
function isFloatBar(custom) {
  return custom && custom.barStart !== void 0 && custom.barEnd !== void 0;
}
function barSign(size, vScale, actualBase) {
  if (size !== 0) {
    return sign(size);
  }
  return (vScale.isHorizontal() ? 1 : -1) * (vScale.min >= actualBase ? 1 : -1);
}
function borderProps(properties) {
  let reverse, start, end, top, bottom;
  if (properties.horizontal) {
    reverse = properties.base > properties.x;
    start = "left";
    end = "right";
  } else {
    reverse = properties.base < properties.y;
    start = "bottom";
    end = "top";
  }
  if (reverse) {
    top = "end";
    bottom = "start";
  } else {
    top = "start";
    bottom = "end";
  }
  return {
    start,
    end,
    reverse,
    top,
    bottom
  };
}
function setBorderSkipped(properties, options, stack, index2) {
  let edge = options.borderSkipped;
  const res = {};
  if (!edge) {
    properties.borderSkipped = res;
    return;
  }
  if (edge === true) {
    properties.borderSkipped = {
      top: true,
      right: true,
      bottom: true,
      left: true
    };
    return;
  }
  const {
    start,
    end,
    reverse,
    top,
    bottom
  } = borderProps(properties);
  if (edge === "middle" && stack) {
    properties.enableBorderRadius = true;
    if ((stack._top || 0) === index2) {
      edge = top;
    } else if ((stack._bottom || 0) === index2) {
      edge = bottom;
    } else {
      res[parseEdge(bottom, start, end, reverse)] = true;
      edge = top;
    }
  }
  res[parseEdge(edge, start, end, reverse)] = true;
  properties.borderSkipped = res;
}
function parseEdge(edge, a, b, reverse) {
  if (reverse) {
    edge = swap(edge, a, b);
    edge = startEnd(edge, b, a);
  } else {
    edge = startEnd(edge, a, b);
  }
  return edge;
}
function swap(orig, v1, v2) {
  return orig === v1 ? v2 : orig === v2 ? v1 : orig;
}
function startEnd(v, start, end) {
  return v === "start" ? start : v === "end" ? end : v;
}
function setInflateAmount(properties, {
  inflateAmount
}, ratio) {
  properties.inflateAmount = inflateAmount === "auto" ? ratio === 1 ? 0.33 : 0 : inflateAmount;
}
var BarController = class extends DatasetController {
  static id = "bar";
  static defaults = {
    datasetElementType: false,
    dataElementType: "bar",
    categoryPercentage: 0.8,
    barPercentage: 0.9,
    grouped: true,
    animations: {
      numbers: {
        type: "number",
        properties: ["x", "y", "base", "width", "height"]
      }
    }
  };
  static overrides = {
    scales: {
      _index_: {
        type: "category",
        offset: true,
        grid: {
          offset: true
        }
      },
      _value_: {
        type: "linear",
        beginAtZero: true
      }
    }
  };
  parsePrimitiveData(meta, data, start, count) {
    return parseArrayOrPrimitive(meta, data, start, count);
  }
  parseArrayData(meta, data, start, count) {
    return parseArrayOrPrimitive(meta, data, start, count);
  }
  parseObjectData(meta, data, start, count) {
    const {
      iScale,
      vScale
    } = meta;
    const {
      xAxisKey = "x",
      yAxisKey = "y"
    } = this._parsing;
    const iAxisKey = iScale.axis === "x" ? xAxisKey : yAxisKey;
    const vAxisKey = vScale.axis === "x" ? xAxisKey : yAxisKey;
    const parsed = [];
    let i, ilen, item, obj;
    for (i = start, ilen = start + count; i < ilen; ++i) {
      obj = data[i];
      item = {};
      item[iScale.axis] = iScale.parse(resolveObjectKey(obj, iAxisKey), i);
      parsed.push(parseValue(resolveObjectKey(obj, vAxisKey), item, vScale, i));
    }
    return parsed;
  }
  updateRangeFromParsed(range, scale, parsed, stack) {
    super.updateRangeFromParsed(range, scale, parsed, stack);
    const custom = parsed._custom;
    if (custom && scale === this._cachedMeta.vScale) {
      range.min = Math.min(range.min, custom.min);
      range.max = Math.max(range.max, custom.max);
    }
  }
  getMaxOverflow() {
    return 0;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const {
      iScale,
      vScale
    } = meta;
    const parsed = this.getParsed(index2);
    const custom = parsed._custom;
    const value = isFloatBar(custom) ? "[" + custom.start + ", " + custom.end + "]" : "" + vScale.getLabelForValue(parsed[vScale.axis]);
    return {
      label: "" + iScale.getLabelForValue(parsed[iScale.axis]),
      value
    };
  }
  initialize() {
    this.enableOptionSharing = true;
    super.initialize();
    const meta = this._cachedMeta;
    meta.stack = this.getDataset().stack;
  }
  update(mode) {
    const meta = this._cachedMeta;
    this.updateElements(meta.data, 0, meta.data.length, mode);
  }
  updateElements(bars, start, count, mode) {
    const reset = mode === "reset";
    const {
      index: index2,
      _cachedMeta: {
        vScale
      }
    } = this;
    const base = vScale.getBasePixel();
    const horizontal = vScale.isHorizontal();
    const ruler = this._getRuler();
    const {
      sharedOptions,
      includeOptions
    } = this._getSharedOptions(start, mode);
    for (let i = start; i < start + count; i++) {
      const parsed = this.getParsed(i);
      const vpixels = reset || isNullOrUndef(parsed[vScale.axis]) ? {
        base,
        head: base
      } : this._calculateBarValuePixels(i);
      const ipixels = this._calculateBarIndexPixels(i, ruler);
      const stack = (parsed._stacks || {})[vScale.axis];
      const properties = {
        horizontal,
        base: vpixels.base,
        enableBorderRadius: !stack || isFloatBar(parsed._custom) || index2 === stack._top || index2 === stack._bottom,
        x: horizontal ? vpixels.head : ipixels.center,
        y: horizontal ? ipixels.center : vpixels.head,
        height: horizontal ? ipixels.size : Math.abs(vpixels.size),
        width: horizontal ? Math.abs(vpixels.size) : ipixels.size
      };
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, bars[i].active ? "active" : mode);
      }
      const options = properties.options || bars[i].options;
      setBorderSkipped(properties, options, stack, index2);
      setInflateAmount(properties, options, ruler.ratio);
      this.updateElement(bars[i], i, properties, mode);
    }
  }
  _getStacks(last, dataIndex) {
    const {
      iScale
    } = this._cachedMeta;
    const metasets = iScale.getMatchingVisibleMetas(this._type).filter((meta) => meta.controller.options.grouped);
    const stacked = iScale.options.stacked;
    const stacks = [];
    const currentParsed = this._cachedMeta.controller.getParsed(dataIndex);
    const iScaleValue = currentParsed && currentParsed[iScale.axis];
    const skipNull = (meta) => {
      const parsed = meta._parsed.find((item) => item[iScale.axis] === iScaleValue);
      const val = parsed && parsed[meta.vScale.axis];
      if (isNullOrUndef(val) || isNaN(val)) {
        return true;
      }
    };
    for (const meta of metasets) {
      if (dataIndex !== void 0 && skipNull(meta)) {
        continue;
      }
      if (stacked === false || stacks.indexOf(meta.stack) === -1 || stacked === void 0 && meta.stack === void 0) {
        stacks.push(meta.stack);
      }
      if (meta.index === last) {
        break;
      }
    }
    if (!stacks.length) {
      stacks.push(void 0);
    }
    return stacks;
  }
  _getStackCount(index2) {
    return this._getStacks(void 0, index2).length;
  }
  _getStackIndex(datasetIndex, name, dataIndex) {
    const stacks = this._getStacks(datasetIndex, dataIndex);
    const index2 = name !== void 0 ? stacks.indexOf(name) : -1;
    return index2 === -1 ? stacks.length - 1 : index2;
  }
  _getRuler() {
    const opts = this.options;
    const meta = this._cachedMeta;
    const iScale = meta.iScale;
    const pixels = [];
    let i, ilen;
    for (i = 0, ilen = meta.data.length; i < ilen; ++i) {
      pixels.push(iScale.getPixelForValue(this.getParsed(i)[iScale.axis], i));
    }
    const barThickness = opts.barThickness;
    const min = barThickness || computeMinSampleSize(meta);
    return {
      min,
      pixels,
      start: iScale._startPixel,
      end: iScale._endPixel,
      stackCount: this._getStackCount(),
      scale: iScale,
      grouped: opts.grouped,
      ratio: barThickness ? 1 : opts.categoryPercentage * opts.barPercentage
    };
  }
  _calculateBarValuePixels(index2) {
    const {
      _cachedMeta: {
        vScale,
        _stacked,
        index: datasetIndex
      },
      options: {
        base: baseValue,
        minBarLength
      }
    } = this;
    const actualBase = baseValue || 0;
    const parsed = this.getParsed(index2);
    const custom = parsed._custom;
    const floating = isFloatBar(custom);
    let value = parsed[vScale.axis];
    let start = 0;
    let length = _stacked ? this.applyStack(vScale, parsed, _stacked) : value;
    let head, size;
    if (length !== value) {
      start = length - value;
      length = value;
    }
    if (floating) {
      value = custom.barStart;
      length = custom.barEnd - custom.barStart;
      if (value !== 0 && sign(value) !== sign(custom.barEnd)) {
        start = 0;
      }
      start += value;
    }
    const startValue = !isNullOrUndef(baseValue) && !floating ? baseValue : start;
    let base = vScale.getPixelForValue(startValue);
    if (this.chart.getDataVisibility(index2)) {
      head = vScale.getPixelForValue(start + length);
    } else {
      head = base;
    }
    size = head - base;
    if (Math.abs(size) < minBarLength) {
      size = barSign(size, vScale, actualBase) * minBarLength;
      if (value === actualBase) {
        base -= size / 2;
      }
      const startPixel = vScale.getPixelForDecimal(0);
      const endPixel = vScale.getPixelForDecimal(1);
      const min = Math.min(startPixel, endPixel);
      const max = Math.max(startPixel, endPixel);
      base = Math.max(Math.min(base, max), min);
      head = base + size;
      if (_stacked && !floating) {
        parsed._stacks[vScale.axis]._visualValues[datasetIndex] = vScale.getValueForPixel(head) - vScale.getValueForPixel(base);
      }
    }
    if (base === vScale.getPixelForValue(actualBase)) {
      const halfGrid = sign(size) * vScale.getLineWidthForValue(actualBase) / 2;
      base += halfGrid;
      size -= halfGrid;
    }
    return {
      size,
      base,
      head,
      center: head + size / 2
    };
  }
  _calculateBarIndexPixels(index2, ruler) {
    const scale = ruler.scale;
    const options = this.options;
    const skipNull = options.skipNull;
    const maxBarThickness = valueOrDefault(options.maxBarThickness, Infinity);
    let center, size;
    if (ruler.grouped) {
      const stackCount = skipNull ? this._getStackCount(index2) : ruler.stackCount;
      const range = options.barThickness === "flex" ? computeFlexCategoryTraits(index2, ruler, options, stackCount) : computeFitCategoryTraits(index2, ruler, options, stackCount);
      const stackIndex = this._getStackIndex(this.index, this._cachedMeta.stack, skipNull ? index2 : void 0);
      center = range.start + range.chunk * stackIndex + range.chunk / 2;
      size = Math.min(maxBarThickness, range.chunk * range.ratio);
    } else {
      center = scale.getPixelForValue(this.getParsed(index2)[scale.axis], index2);
      size = Math.min(maxBarThickness, ruler.min * ruler.ratio);
    }
    return {
      base: center - size / 2,
      head: center + size / 2,
      center,
      size
    };
  }
  draw() {
    const meta = this._cachedMeta;
    const vScale = meta.vScale;
    const rects = meta.data;
    const ilen = rects.length;
    let i = 0;
    for (; i < ilen; ++i) {
      if (this.getParsed(i)[vScale.axis] !== null && !rects[i].hidden) {
        rects[i].draw(this._ctx);
      }
    }
  }
};
var BubbleController = class extends DatasetController {
  static id = "bubble";
  static defaults = {
    datasetElementType: false,
    dataElementType: "point",
    animations: {
      numbers: {
        type: "number",
        properties: ["x", "y", "borderWidth", "radius"]
      }
    }
  };
  static overrides = {
    scales: {
      x: {
        type: "linear"
      },
      y: {
        type: "linear"
      }
    }
  };
  initialize() {
    this.enableOptionSharing = true;
    super.initialize();
  }
  parsePrimitiveData(meta, data, start, count) {
    const parsed = super.parsePrimitiveData(meta, data, start, count);
    for (let i = 0; i < parsed.length; i++) {
      parsed[i]._custom = this.resolveDataElementOptions(i + start).radius;
    }
    return parsed;
  }
  parseArrayData(meta, data, start, count) {
    const parsed = super.parseArrayData(meta, data, start, count);
    for (let i = 0; i < parsed.length; i++) {
      const item = data[start + i];
      parsed[i]._custom = valueOrDefault(item[2], this.resolveDataElementOptions(i + start).radius);
    }
    return parsed;
  }
  parseObjectData(meta, data, start, count) {
    const parsed = super.parseObjectData(meta, data, start, count);
    for (let i = 0; i < parsed.length; i++) {
      const item = data[start + i];
      parsed[i]._custom = valueOrDefault(item && item.r && +item.r, this.resolveDataElementOptions(i + start).radius);
    }
    return parsed;
  }
  getMaxOverflow() {
    const data = this._cachedMeta.data;
    let max = 0;
    for (let i = data.length - 1; i >= 0; --i) {
      max = Math.max(max, data[i].size(this.resolveDataElementOptions(i)) / 2);
    }
    return max > 0 && max;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const labels = this.chart.data.labels || [];
    const {
      xScale,
      yScale
    } = meta;
    const parsed = this.getParsed(index2);
    const x = xScale.getLabelForValue(parsed.x);
    const y = yScale.getLabelForValue(parsed.y);
    const r = parsed._custom;
    return {
      label: labels[index2] || "",
      value: "(" + x + ", " + y + (r ? ", " + r : "") + ")"
    };
  }
  update(mode) {
    const points = this._cachedMeta.data;
    this.updateElements(points, 0, points.length, mode);
  }
  updateElements(points, start, count, mode) {
    const reset = mode === "reset";
    const {
      iScale,
      vScale
    } = this._cachedMeta;
    const {
      sharedOptions,
      includeOptions
    } = this._getSharedOptions(start, mode);
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    for (let i = start; i < start + count; i++) {
      const point = points[i];
      const parsed = !reset && this.getParsed(i);
      const properties = {};
      const iPixel = properties[iAxis] = reset ? iScale.getPixelForDecimal(0.5) : iScale.getPixelForValue(parsed[iAxis]);
      const vPixel = properties[vAxis] = reset ? vScale.getBasePixel() : vScale.getPixelForValue(parsed[vAxis]);
      properties.skip = isNaN(iPixel) || isNaN(vPixel);
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
        if (reset) {
          properties.options.radius = 0;
        }
      }
      this.updateElement(point, i, properties, mode);
    }
  }
  resolveDataElementOptions(index2, mode) {
    const parsed = this.getParsed(index2);
    let values = super.resolveDataElementOptions(index2, mode);
    if (values.$shared) {
      values = Object.assign({}, values, {
        $shared: false
      });
    }
    const radius = values.radius;
    if (mode !== "active") {
      values.radius = 0;
    }
    values.radius += valueOrDefault(parsed && parsed._custom, radius);
    return values;
  }
};
function getRatioAndOffset(rotation, circumference, cutout) {
  let ratioX = 1;
  let ratioY = 1;
  let offsetX = 0;
  let offsetY = 0;
  if (circumference < TAU) {
    const startAngle = rotation;
    const endAngle = startAngle + circumference;
    const startX = Math.cos(startAngle);
    const startY = Math.sin(startAngle);
    const endX = Math.cos(endAngle);
    const endY = Math.sin(endAngle);
    const calcMax = (angle, a, b) => _angleBetween(angle, startAngle, endAngle, true) ? 1 : Math.max(a, a * cutout, b, b * cutout);
    const calcMin = (angle, a, b) => _angleBetween(angle, startAngle, endAngle, true) ? -1 : Math.min(a, a * cutout, b, b * cutout);
    const maxX = calcMax(0, startX, endX);
    const maxY = calcMax(HALF_PI, startY, endY);
    const minX = calcMin(PI, startX, endX);
    const minY = calcMin(PI + HALF_PI, startY, endY);
    ratioX = (maxX - minX) / 2;
    ratioY = (maxY - minY) / 2;
    offsetX = -(maxX + minX) / 2;
    offsetY = -(maxY + minY) / 2;
  }
  return {
    ratioX,
    ratioY,
    offsetX,
    offsetY
  };
}
var DoughnutController = class extends DatasetController {
  static id = "doughnut";
  static defaults = {
    datasetElementType: false,
    dataElementType: "arc",
    animation: {
      animateRotate: true,
      animateScale: false
    },
    animations: {
      numbers: {
        type: "number",
        properties: ["circumference", "endAngle", "innerRadius", "outerRadius", "startAngle", "x", "y", "offset", "borderWidth", "spacing"]
      }
    },
    cutout: "50%",
    rotation: 0,
    circumference: 360,
    radius: "100%",
    spacing: 0,
    indexAxis: "r"
  };
  static descriptors = {
    _scriptable: (name) => name !== "spacing",
    _indexable: (name) => name !== "spacing" && !name.startsWith("borderDash") && !name.startsWith("hoverBorderDash")
  };
  static overrides = {
    aspectRatio: 1,
    plugins: {
      legend: {
        labels: {
          generateLabels(chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              const {
                labels: {
                  pointStyle,
                  color: color2
                }
              } = chart.legend.options;
              return data.labels.map((label, i) => {
                const meta = chart.getDatasetMeta(0);
                const style = meta.controller.getStyle(i);
                return {
                  text: label,
                  fillStyle: style.backgroundColor,
                  strokeStyle: style.borderColor,
                  fontColor: color2,
                  lineWidth: style.borderWidth,
                  pointStyle,
                  hidden: !chart.getDataVisibility(i),
                  index: i
                };
              });
            }
            return [];
          }
        },
        onClick(e, legendItem, legend) {
          legend.chart.toggleDataVisibility(legendItem.index);
          legend.chart.update();
        }
      }
    }
  };
  constructor(chart, datasetIndex) {
    super(chart, datasetIndex);
    this.enableOptionSharing = true;
    this.innerRadius = void 0;
    this.outerRadius = void 0;
    this.offsetX = void 0;
    this.offsetY = void 0;
  }
  linkScales() {
  }
  parse(start, count) {
    const data = this.getDataset().data;
    const meta = this._cachedMeta;
    if (this._parsing === false) {
      meta._parsed = data;
    } else {
      let getter = (i2) => +data[i2];
      if (isObject(data[start])) {
        const {
          key = "value"
        } = this._parsing;
        getter = (i2) => +resolveObjectKey(data[i2], key);
      }
      let i, ilen;
      for (i = start, ilen = start + count; i < ilen; ++i) {
        meta._parsed[i] = getter(i);
      }
    }
  }
  _getRotation() {
    return toRadians(this.options.rotation - 90);
  }
  _getCircumference() {
    return toRadians(this.options.circumference);
  }
  _getRotationExtents() {
    let min = TAU;
    let max = -TAU;
    for (let i = 0; i < this.chart.data.datasets.length; ++i) {
      if (this.chart.isDatasetVisible(i) && this.chart.getDatasetMeta(i).type === this._type) {
        const controller = this.chart.getDatasetMeta(i).controller;
        const rotation = controller._getRotation();
        const circumference = controller._getCircumference();
        min = Math.min(min, rotation);
        max = Math.max(max, rotation + circumference);
      }
    }
    return {
      rotation: min,
      circumference: max - min
    };
  }
  update(mode) {
    const chart = this.chart;
    const {
      chartArea
    } = chart;
    const meta = this._cachedMeta;
    const arcs = meta.data;
    const spacing = this.getMaxBorderWidth() + this.getMaxOffset(arcs) + this.options.spacing;
    const maxSize = Math.max((Math.min(chartArea.width, chartArea.height) - spacing) / 2, 0);
    const cutout = Math.min(toPercentage(this.options.cutout, maxSize), 1);
    const chartWeight = this._getRingWeight(this.index);
    const {
      circumference,
      rotation
    } = this._getRotationExtents();
    const {
      ratioX,
      ratioY,
      offsetX,
      offsetY
    } = getRatioAndOffset(rotation, circumference, cutout);
    const maxWidth = (chartArea.width - spacing) / ratioX;
    const maxHeight = (chartArea.height - spacing) / ratioY;
    const maxRadius = Math.max(Math.min(maxWidth, maxHeight) / 2, 0);
    const outerRadius = toDimension(this.options.radius, maxRadius);
    const innerRadius = Math.max(outerRadius * cutout, 0);
    const radiusLength = (outerRadius - innerRadius) / this._getVisibleDatasetWeightTotal();
    this.offsetX = offsetX * outerRadius;
    this.offsetY = offsetY * outerRadius;
    meta.total = this.calculateTotal();
    this.outerRadius = outerRadius - radiusLength * this._getRingWeightOffset(this.index);
    this.innerRadius = Math.max(this.outerRadius - radiusLength * chartWeight, 0);
    this.updateElements(arcs, 0, arcs.length, mode);
  }
  _circumference(i, reset) {
    const opts = this.options;
    const meta = this._cachedMeta;
    const circumference = this._getCircumference();
    if (reset && opts.animation.animateRotate || !this.chart.getDataVisibility(i) || meta._parsed[i] === null || meta.data[i].hidden) {
      return 0;
    }
    return this.calculateCircumference(meta._parsed[i] * circumference / TAU);
  }
  updateElements(arcs, start, count, mode) {
    const reset = mode === "reset";
    const chart = this.chart;
    const chartArea = chart.chartArea;
    const opts = chart.options;
    const animationOpts = opts.animation;
    const centerX = (chartArea.left + chartArea.right) / 2;
    const centerY = (chartArea.top + chartArea.bottom) / 2;
    const animateScale = reset && animationOpts.animateScale;
    const innerRadius = animateScale ? 0 : this.innerRadius;
    const outerRadius = animateScale ? 0 : this.outerRadius;
    const {
      sharedOptions,
      includeOptions
    } = this._getSharedOptions(start, mode);
    let startAngle = this._getRotation();
    let i;
    for (i = 0; i < start; ++i) {
      startAngle += this._circumference(i, reset);
    }
    for (i = start; i < start + count; ++i) {
      const circumference = this._circumference(i, reset);
      const arc = arcs[i];
      const properties = {
        x: centerX + this.offsetX,
        y: centerY + this.offsetY,
        startAngle,
        endAngle: startAngle + circumference,
        circumference,
        outerRadius,
        innerRadius
      };
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, arc.active ? "active" : mode);
      }
      startAngle += circumference;
      this.updateElement(arc, i, properties, mode);
    }
  }
  calculateTotal() {
    const meta = this._cachedMeta;
    const metaData = meta.data;
    let total = 0;
    let i;
    for (i = 0; i < metaData.length; i++) {
      const value = meta._parsed[i];
      if (value !== null && !isNaN(value) && this.chart.getDataVisibility(i) && !metaData[i].hidden) {
        total += Math.abs(value);
      }
    }
    return total;
  }
  calculateCircumference(value) {
    const total = this._cachedMeta.total;
    if (total > 0 && !isNaN(value)) {
      return TAU * (Math.abs(value) / total);
    }
    return 0;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const chart = this.chart;
    const labels = chart.data.labels || [];
    const value = formatNumber(meta._parsed[index2], chart.options.locale);
    return {
      label: labels[index2] || "",
      value
    };
  }
  getMaxBorderWidth(arcs) {
    let max = 0;
    const chart = this.chart;
    let i, ilen, meta, controller, options;
    if (!arcs) {
      for (i = 0, ilen = chart.data.datasets.length; i < ilen; ++i) {
        if (chart.isDatasetVisible(i)) {
          meta = chart.getDatasetMeta(i);
          arcs = meta.data;
          controller = meta.controller;
          break;
        }
      }
    }
    if (!arcs) {
      return 0;
    }
    for (i = 0, ilen = arcs.length; i < ilen; ++i) {
      options = controller.resolveDataElementOptions(i);
      if (options.borderAlign !== "inner") {
        max = Math.max(max, options.borderWidth || 0, options.hoverBorderWidth || 0);
      }
    }
    return max;
  }
  getMaxOffset(arcs) {
    let max = 0;
    for (let i = 0, ilen = arcs.length; i < ilen; ++i) {
      const options = this.resolveDataElementOptions(i);
      max = Math.max(max, options.offset || 0, options.hoverOffset || 0);
    }
    return max;
  }
  _getRingWeightOffset(datasetIndex) {
    let ringWeightOffset = 0;
    for (let i = 0; i < datasetIndex; ++i) {
      if (this.chart.isDatasetVisible(i)) {
        ringWeightOffset += this._getRingWeight(i);
      }
    }
    return ringWeightOffset;
  }
  _getRingWeight(datasetIndex) {
    return Math.max(valueOrDefault(this.chart.data.datasets[datasetIndex].weight, 1), 0);
  }
  _getVisibleDatasetWeightTotal() {
    return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
  }
};
var LineController = class extends DatasetController {
  static id = "line";
  static defaults = {
    datasetElementType: "line",
    dataElementType: "point",
    showLine: true,
    spanGaps: false
  };
  static overrides = {
    scales: {
      _index_: {
        type: "category"
      },
      _value_: {
        type: "linear"
      }
    }
  };
  initialize() {
    this.enableOptionSharing = true;
    this.supportsDecimation = true;
    super.initialize();
  }
  update(mode) {
    const meta = this._cachedMeta;
    const {
      dataset: line,
      data: points = [],
      _dataset
    } = meta;
    const animationsDisabled = this.chart._animationsDisabled;
    let {
      start,
      count
    } = _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled);
    this._drawStart = start;
    this._drawCount = count;
    if (_scaleRangesChanged(meta)) {
      start = 0;
      count = points.length;
    }
    line._chart = this.chart;
    line._datasetIndex = this.index;
    line._decimated = !!_dataset._decimated;
    line.points = points;
    const options = this.resolveDatasetElementOptions(mode);
    if (!this.options.showLine) {
      options.borderWidth = 0;
    }
    options.segment = this.options.segment;
    this.updateElement(line, void 0, {
      animated: !animationsDisabled,
      options
    }, mode);
    this.updateElements(points, start, count, mode);
  }
  updateElements(points, start, count, mode) {
    const reset = mode === "reset";
    const {
      iScale,
      vScale,
      _stacked,
      _dataset
    } = this._cachedMeta;
    const {
      sharedOptions,
      includeOptions
    } = this._getSharedOptions(start, mode);
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    const {
      spanGaps,
      segment
    } = this.options;
    const maxGapLength = isNumber(spanGaps) ? spanGaps : Number.POSITIVE_INFINITY;
    const directUpdate = this.chart._animationsDisabled || reset || mode === "none";
    const end = start + count;
    const pointsCount = points.length;
    let prevParsed = start > 0 && this.getParsed(start - 1);
    for (let i = 0; i < pointsCount; ++i) {
      const point = points[i];
      const properties = directUpdate ? point : {};
      if (i < start || i >= end) {
        properties.skip = true;
        continue;
      }
      const parsed = this.getParsed(i);
      const nullData = isNullOrUndef(parsed[vAxis]);
      const iPixel = properties[iAxis] = iScale.getPixelForValue(parsed[iAxis], i);
      const vPixel = properties[vAxis] = reset || nullData ? vScale.getBasePixel() : vScale.getPixelForValue(_stacked ? this.applyStack(vScale, parsed, _stacked) : parsed[vAxis], i);
      properties.skip = isNaN(iPixel) || isNaN(vPixel) || nullData;
      properties.stop = i > 0 && Math.abs(parsed[iAxis] - prevParsed[iAxis]) > maxGapLength;
      if (segment) {
        properties.parsed = parsed;
        properties.raw = _dataset.data[i];
      }
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
      }
      if (!directUpdate) {
        this.updateElement(point, i, properties, mode);
      }
      prevParsed = parsed;
    }
  }
  getMaxOverflow() {
    const meta = this._cachedMeta;
    const dataset = meta.dataset;
    const border = dataset.options && dataset.options.borderWidth || 0;
    const data = meta.data || [];
    if (!data.length) {
      return border;
    }
    const firstPoint = data[0].size(this.resolveDataElementOptions(0));
    const lastPoint = data[data.length - 1].size(this.resolveDataElementOptions(data.length - 1));
    return Math.max(border, firstPoint, lastPoint) / 2;
  }
  draw() {
    const meta = this._cachedMeta;
    meta.dataset.updateControlPoints(this.chart.chartArea, meta.iScale.axis);
    super.draw();
  }
};
var PolarAreaController = class extends DatasetController {
  static id = "polarArea";
  static defaults = {
    dataElementType: "arc",
    animation: {
      animateRotate: true,
      animateScale: true
    },
    animations: {
      numbers: {
        type: "number",
        properties: ["x", "y", "startAngle", "endAngle", "innerRadius", "outerRadius"]
      }
    },
    indexAxis: "r",
    startAngle: 0
  };
  static overrides = {
    aspectRatio: 1,
    plugins: {
      legend: {
        labels: {
          generateLabels(chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              const {
                labels: {
                  pointStyle,
                  color: color2
                }
              } = chart.legend.options;
              return data.labels.map((label, i) => {
                const meta = chart.getDatasetMeta(0);
                const style = meta.controller.getStyle(i);
                return {
                  text: label,
                  fillStyle: style.backgroundColor,
                  strokeStyle: style.borderColor,
                  fontColor: color2,
                  lineWidth: style.borderWidth,
                  pointStyle,
                  hidden: !chart.getDataVisibility(i),
                  index: i
                };
              });
            }
            return [];
          }
        },
        onClick(e, legendItem, legend) {
          legend.chart.toggleDataVisibility(legendItem.index);
          legend.chart.update();
        }
      }
    },
    scales: {
      r: {
        type: "radialLinear",
        angleLines: {
          display: false
        },
        beginAtZero: true,
        grid: {
          circular: true
        },
        pointLabels: {
          display: false
        },
        startAngle: 0
      }
    }
  };
  constructor(chart, datasetIndex) {
    super(chart, datasetIndex);
    this.innerRadius = void 0;
    this.outerRadius = void 0;
  }
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const chart = this.chart;
    const labels = chart.data.labels || [];
    const value = formatNumber(meta._parsed[index2].r, chart.options.locale);
    return {
      label: labels[index2] || "",
      value
    };
  }
  parseObjectData(meta, data, start, count) {
    return _parseObjectDataRadialScale.bind(this)(meta, data, start, count);
  }
  update(mode) {
    const arcs = this._cachedMeta.data;
    this._updateRadius();
    this.updateElements(arcs, 0, arcs.length, mode);
  }
  getMinMax() {
    const meta = this._cachedMeta;
    const range = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    };
    meta.data.forEach((element, index2) => {
      const parsed = this.getParsed(index2).r;
      if (!isNaN(parsed) && this.chart.getDataVisibility(index2)) {
        if (parsed < range.min) {
          range.min = parsed;
        }
        if (parsed > range.max) {
          range.max = parsed;
        }
      }
    });
    return range;
  }
  _updateRadius() {
    const chart = this.chart;
    const chartArea = chart.chartArea;
    const opts = chart.options;
    const minSize = Math.min(chartArea.right - chartArea.left, chartArea.bottom - chartArea.top);
    const outerRadius = Math.max(minSize / 2, 0);
    const innerRadius = Math.max(opts.cutoutPercentage ? outerRadius / 100 * opts.cutoutPercentage : 1, 0);
    const radiusLength = (outerRadius - innerRadius) / chart.getVisibleDatasetCount();
    this.outerRadius = outerRadius - radiusLength * this.index;
    this.innerRadius = this.outerRadius - radiusLength;
  }
  updateElements(arcs, start, count, mode) {
    const reset = mode === "reset";
    const chart = this.chart;
    const opts = chart.options;
    const animationOpts = opts.animation;
    const scale = this._cachedMeta.rScale;
    const centerX = scale.xCenter;
    const centerY = scale.yCenter;
    const datasetStartAngle = scale.getIndexAngle(0) - 0.5 * PI;
    let angle = datasetStartAngle;
    let i;
    const defaultAngle = 360 / this.countVisibleElements();
    for (i = 0; i < start; ++i) {
      angle += this._computeAngle(i, mode, defaultAngle);
    }
    for (i = start; i < start + count; i++) {
      const arc = arcs[i];
      let startAngle = angle;
      let endAngle = angle + this._computeAngle(i, mode, defaultAngle);
      let outerRadius = chart.getDataVisibility(i) ? scale.getDistanceFromCenterForValue(this.getParsed(i).r) : 0;
      angle = endAngle;
      if (reset) {
        if (animationOpts.animateScale) {
          outerRadius = 0;
        }
        if (animationOpts.animateRotate) {
          startAngle = endAngle = datasetStartAngle;
        }
      }
      const properties = {
        x: centerX,
        y: centerY,
        innerRadius: 0,
        outerRadius,
        startAngle,
        endAngle,
        options: this.resolveDataElementOptions(i, arc.active ? "active" : mode)
      };
      this.updateElement(arc, i, properties, mode);
    }
  }
  countVisibleElements() {
    const meta = this._cachedMeta;
    let count = 0;
    meta.data.forEach((element, index2) => {
      if (!isNaN(this.getParsed(index2).r) && this.chart.getDataVisibility(index2)) {
        count++;
      }
    });
    return count;
  }
  _computeAngle(index2, mode, defaultAngle) {
    return this.chart.getDataVisibility(index2) ? toRadians(this.resolveDataElementOptions(index2, mode).angle || defaultAngle) : 0;
  }
};
var PieController = class extends DoughnutController {
  static id = "pie";
  static defaults = {
    cutout: 0,
    rotation: 0,
    circumference: 360,
    radius: "100%"
  };
};
var RadarController = class extends DatasetController {
  static id = "radar";
  static defaults = {
    datasetElementType: "line",
    dataElementType: "point",
    indexAxis: "r",
    showLine: true,
    elements: {
      line: {
        fill: "start"
      }
    }
  };
  static overrides = {
    aspectRatio: 1,
    scales: {
      r: {
        type: "radialLinear"
      }
    }
  };
  getLabelAndValue(index2) {
    const vScale = this._cachedMeta.vScale;
    const parsed = this.getParsed(index2);
    return {
      label: vScale.getLabels()[index2],
      value: "" + vScale.getLabelForValue(parsed[vScale.axis])
    };
  }
  parseObjectData(meta, data, start, count) {
    return _parseObjectDataRadialScale.bind(this)(meta, data, start, count);
  }
  update(mode) {
    const meta = this._cachedMeta;
    const line = meta.dataset;
    const points = meta.data || [];
    const labels = meta.iScale.getLabels();
    line.points = points;
    if (mode !== "resize") {
      const options = this.resolveDatasetElementOptions(mode);
      if (!this.options.showLine) {
        options.borderWidth = 0;
      }
      const properties = {
        _loop: true,
        _fullLoop: labels.length === points.length,
        options
      };
      this.updateElement(line, void 0, properties, mode);
    }
    this.updateElements(points, 0, points.length, mode);
  }
  updateElements(points, start, count, mode) {
    const scale = this._cachedMeta.rScale;
    const reset = mode === "reset";
    for (let i = start; i < start + count; i++) {
      const point = points[i];
      const options = this.resolveDataElementOptions(i, point.active ? "active" : mode);
      const pointPosition = scale.getPointPositionForValue(i, this.getParsed(i).r);
      const x = reset ? scale.xCenter : pointPosition.x;
      const y = reset ? scale.yCenter : pointPosition.y;
      const properties = {
        x,
        y,
        angle: pointPosition.angle,
        skip: isNaN(x) || isNaN(y),
        options
      };
      this.updateElement(point, i, properties, mode);
    }
  }
};
var ScatterController = class extends DatasetController {
  static id = "scatter";
  static defaults = {
    datasetElementType: false,
    dataElementType: "point",
    showLine: false,
    fill: false
  };
  static overrides = {
    interaction: {
      mode: "point"
    },
    scales: {
      x: {
        type: "linear"
      },
      y: {
        type: "linear"
      }
    }
  };
  getLabelAndValue(index2) {
    const meta = this._cachedMeta;
    const labels = this.chart.data.labels || [];
    const {
      xScale,
      yScale
    } = meta;
    const parsed = this.getParsed(index2);
    const x = xScale.getLabelForValue(parsed.x);
    const y = yScale.getLabelForValue(parsed.y);
    return {
      label: labels[index2] || "",
      value: "(" + x + ", " + y + ")"
    };
  }
  update(mode) {
    const meta = this._cachedMeta;
    const {
      data: points = []
    } = meta;
    const animationsDisabled = this.chart._animationsDisabled;
    let {
      start,
      count
    } = _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled);
    this._drawStart = start;
    this._drawCount = count;
    if (_scaleRangesChanged(meta)) {
      start = 0;
      count = points.length;
    }
    if (this.options.showLine) {
      if (!this.datasetElementType) {
        this.addElements();
      }
      const {
        dataset: line,
        _dataset
      } = meta;
      line._chart = this.chart;
      line._datasetIndex = this.index;
      line._decimated = !!_dataset._decimated;
      line.points = points;
      const options = this.resolveDatasetElementOptions(mode);
      options.segment = this.options.segment;
      this.updateElement(line, void 0, {
        animated: !animationsDisabled,
        options
      }, mode);
    } else if (this.datasetElementType) {
      delete meta.dataset;
      this.datasetElementType = false;
    }
    this.updateElements(points, start, count, mode);
  }
  addElements() {
    const {
      showLine
    } = this.options;
    if (!this.datasetElementType && showLine) {
      this.datasetElementType = this.chart.registry.getElement("line");
    }
    super.addElements();
  }
  updateElements(points, start, count, mode) {
    const reset = mode === "reset";
    const {
      iScale,
      vScale,
      _stacked,
      _dataset
    } = this._cachedMeta;
    const firstOpts = this.resolveDataElementOptions(start, mode);
    const sharedOptions = this.getSharedOptions(firstOpts);
    const includeOptions = this.includeOptions(mode, sharedOptions);
    const iAxis = iScale.axis;
    const vAxis = vScale.axis;
    const {
      spanGaps,
      segment
    } = this.options;
    const maxGapLength = isNumber(spanGaps) ? spanGaps : Number.POSITIVE_INFINITY;
    const directUpdate = this.chart._animationsDisabled || reset || mode === "none";
    let prevParsed = start > 0 && this.getParsed(start - 1);
    for (let i = start; i < start + count; ++i) {
      const point = points[i];
      const parsed = this.getParsed(i);
      const properties = directUpdate ? point : {};
      const nullData = isNullOrUndef(parsed[vAxis]);
      const iPixel = properties[iAxis] = iScale.getPixelForValue(parsed[iAxis], i);
      const vPixel = properties[vAxis] = reset || nullData ? vScale.getBasePixel() : vScale.getPixelForValue(_stacked ? this.applyStack(vScale, parsed, _stacked) : parsed[vAxis], i);
      properties.skip = isNaN(iPixel) || isNaN(vPixel) || nullData;
      properties.stop = i > 0 && Math.abs(parsed[iAxis] - prevParsed[iAxis]) > maxGapLength;
      if (segment) {
        properties.parsed = parsed;
        properties.raw = _dataset.data[i];
      }
      if (includeOptions) {
        properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
      }
      if (!directUpdate) {
        this.updateElement(point, i, properties, mode);
      }
      prevParsed = parsed;
    }
    this.updateSharedOptions(sharedOptions, mode, firstOpts);
  }
  getMaxOverflow() {
    const meta = this._cachedMeta;
    const data = meta.data || [];
    if (!this.options.showLine) {
      let max = 0;
      for (let i = data.length - 1; i >= 0; --i) {
        max = Math.max(max, data[i].size(this.resolveDataElementOptions(i)) / 2);
      }
      return max > 0 && max;
    }
    const dataset = meta.dataset;
    const border = dataset.options && dataset.options.borderWidth || 0;
    if (!data.length) {
      return border;
    }
    const firstPoint = data[0].size(this.resolveDataElementOptions(0));
    const lastPoint = data[data.length - 1].size(this.resolveDataElementOptions(data.length - 1));
    return Math.max(border, firstPoint, lastPoint) / 2;
  }
};
var controllers = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BarController,
  BubbleController,
  DoughnutController,
  LineController,
  PieController,
  PolarAreaController,
  RadarController,
  ScatterController
});
function abstract() {
  throw new Error("This method is not implemented: Check that a complete date adapter is provided.");
}
var DateAdapterBase = class _DateAdapterBase {
  /**
  * Override default date adapter methods.
  * Accepts type parameter to define options type.
  * @example
  * Chart._adapters._date.override<{myAdapterOption: string}>({
  *   init() {
  *     console.log(this.options.myAdapterOption);
  *   }
  * })
  */
  static override(members) {
    Object.assign(_DateAdapterBase.prototype, members);
  }
  options;
  constructor(options) {
    this.options = options || {};
  }
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  init() {
  }
  formats() {
    return abstract();
  }
  parse() {
    return abstract();
  }
  format() {
    return abstract();
  }
  add() {
    return abstract();
  }
  diff() {
    return abstract();
  }
  startOf() {
    return abstract();
  }
  endOf() {
    return abstract();
  }
};
var adapters = {
  _date: DateAdapterBase
};
function binarySearch(metaset, axis, value, intersect) {
  const {
    controller,
    data,
    _sorted
  } = metaset;
  const iScale = controller._cachedMeta.iScale;
  const spanGaps = metaset.dataset ? metaset.dataset.options ? metaset.dataset.options.spanGaps : null : null;
  if (iScale && axis === iScale.axis && axis !== "r" && _sorted && data.length) {
    const lookupMethod = iScale._reversePixels ? _rlookupByKey : _lookupByKey;
    if (!intersect) {
      const result = lookupMethod(data, axis, value);
      if (spanGaps) {
        const {
          vScale
        } = controller._cachedMeta;
        const {
          _parsed
        } = metaset;
        const distanceToDefinedLo = _parsed.slice(0, result.lo + 1).reverse().findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        result.lo -= Math.max(0, distanceToDefinedLo);
        const distanceToDefinedHi = _parsed.slice(result.hi).findIndex((point) => !isNullOrUndef(point[vScale.axis]));
        result.hi += Math.max(0, distanceToDefinedHi);
      }
      return result;
    } else if (controller._sharedOptions) {
      const el = data[0];
      const range = typeof el.getRange === "function" && el.getRange(axis);
      if (range) {
        const start = lookupMethod(data, axis, value - range);
        const end = lookupMethod(data, axis, value + range);
        return {
          lo: start.lo,
          hi: end.hi
        };
      }
    }
  }
  return {
    lo: 0,
    hi: data.length - 1
  };
}
function evaluateInteractionItems(chart, axis, position, handler, intersect) {
  const metasets = chart.getSortedVisibleDatasetMetas();
  const value = position[axis];
  for (let i = 0, ilen = metasets.length; i < ilen; ++i) {
    const {
      index: index2,
      data
    } = metasets[i];
    const {
      lo,
      hi
    } = binarySearch(metasets[i], axis, value, intersect);
    for (let j = lo; j <= hi; ++j) {
      const element = data[j];
      if (!element.skip) {
        handler(element, index2, j);
      }
    }
  }
}
function getDistanceMetricForAxis(axis) {
  const useX = axis.indexOf("x") !== -1;
  const useY = axis.indexOf("y") !== -1;
  return function(pt1, pt2) {
    const deltaX = useX ? Math.abs(pt1.x - pt2.x) : 0;
    const deltaY = useY ? Math.abs(pt1.y - pt2.y) : 0;
    return Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
  };
}
function getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) {
  const items = [];
  if (!includeInvisible && !chart.isPointInArea(position)) {
    return items;
  }
  const evaluationFunc = function(element, datasetIndex, index2) {
    if (!includeInvisible && !_isPointInArea(element, chart.chartArea, 0)) {
      return;
    }
    if (element.inRange(position.x, position.y, useFinalPosition)) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
    }
  };
  evaluateInteractionItems(chart, axis, position, evaluationFunc, true);
  return items;
}
function getNearestRadialItems(chart, position, axis, useFinalPosition) {
  let items = [];
  function evaluationFunc(element, datasetIndex, index2) {
    const {
      startAngle,
      endAngle
    } = element.getProps(["startAngle", "endAngle"], useFinalPosition);
    const {
      angle
    } = getAngleFromPoint(element, {
      x: position.x,
      y: position.y
    });
    if (_angleBetween(angle, startAngle, endAngle)) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
    }
  }
  evaluateInteractionItems(chart, axis, position, evaluationFunc);
  return items;
}
function getNearestCartesianItems(chart, position, axis, intersect, useFinalPosition, includeInvisible) {
  let items = [];
  const distanceMetric = getDistanceMetricForAxis(axis);
  let minDistance = Number.POSITIVE_INFINITY;
  function evaluationFunc(element, datasetIndex, index2) {
    const inRange2 = element.inRange(position.x, position.y, useFinalPosition);
    if (intersect && !inRange2) {
      return;
    }
    const center = element.getCenterPoint(useFinalPosition);
    const pointInArea = !!includeInvisible || chart.isPointInArea(center);
    if (!pointInArea && !inRange2) {
      return;
    }
    const distance = distanceMetric(position, center);
    if (distance < minDistance) {
      items = [{
        element,
        datasetIndex,
        index: index2
      }];
      minDistance = distance;
    } else if (distance === minDistance) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
    }
  }
  evaluateInteractionItems(chart, axis, position, evaluationFunc);
  return items;
}
function getNearestItems(chart, position, axis, intersect, useFinalPosition, includeInvisible) {
  if (!includeInvisible && !chart.isPointInArea(position)) {
    return [];
  }
  return axis === "r" && !intersect ? getNearestRadialItems(chart, position, axis, useFinalPosition) : getNearestCartesianItems(chart, position, axis, intersect, useFinalPosition, includeInvisible);
}
function getAxisItems(chart, position, axis, intersect, useFinalPosition) {
  const items = [];
  const rangeMethod = axis === "x" ? "inXRange" : "inYRange";
  let intersectsItem = false;
  evaluateInteractionItems(chart, axis, position, (element, datasetIndex, index2) => {
    if (element[rangeMethod] && element[rangeMethod](position[axis], useFinalPosition)) {
      items.push({
        element,
        datasetIndex,
        index: index2
      });
      intersectsItem = intersectsItem || element.inRange(position.x, position.y, useFinalPosition);
    }
  });
  if (intersect && !intersectsItem) {
    return [];
  }
  return items;
}
var Interaction = {
  evaluateInteractionItems,
  modes: {
    index(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "x";
      const includeInvisible = options.includeInvisible || false;
      const items = options.intersect ? getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) : getNearestItems(chart, position, axis, false, useFinalPosition, includeInvisible);
      const elements2 = [];
      if (!items.length) {
        return [];
      }
      chart.getSortedVisibleDatasetMetas().forEach((meta) => {
        const index2 = items[0].index;
        const element = meta.data[index2];
        if (element && !element.skip) {
          elements2.push({
            element,
            datasetIndex: meta.index,
            index: index2
          });
        }
      });
      return elements2;
    },
    dataset(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "xy";
      const includeInvisible = options.includeInvisible || false;
      let items = options.intersect ? getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) : getNearestItems(chart, position, axis, false, useFinalPosition, includeInvisible);
      if (items.length > 0) {
        const datasetIndex = items[0].datasetIndex;
        const data = chart.getDatasetMeta(datasetIndex).data;
        items = [];
        for (let i = 0; i < data.length; ++i) {
          items.push({
            element: data[i],
            datasetIndex,
            index: i
          });
        }
      }
      return items;
    },
    point(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "xy";
      const includeInvisible = options.includeInvisible || false;
      return getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible);
    },
    nearest(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      const axis = options.axis || "xy";
      const includeInvisible = options.includeInvisible || false;
      return getNearestItems(chart, position, axis, options.intersect, useFinalPosition, includeInvisible);
    },
    x(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      return getAxisItems(chart, position, "x", options.intersect, useFinalPosition);
    },
    y(chart, e, options, useFinalPosition) {
      const position = getRelativePosition(e, chart);
      return getAxisItems(chart, position, "y", options.intersect, useFinalPosition);
    }
  }
};
var STATIC_POSITIONS = ["left", "top", "right", "bottom"];
function filterByPosition(array, position) {
  return array.filter((v) => v.pos === position);
}
function filterDynamicPositionByAxis(array, axis) {
  return array.filter((v) => STATIC_POSITIONS.indexOf(v.pos) === -1 && v.box.axis === axis);
}
function sortByWeight(array, reverse) {
  return array.sort((a, b) => {
    const v0 = reverse ? b : a;
    const v1 = reverse ? a : b;
    return v0.weight === v1.weight ? v0.index - v1.index : v0.weight - v1.weight;
  });
}
function wrapBoxes(boxes) {
  const layoutBoxes = [];
  let i, ilen, box, pos, stack, stackWeight;
  for (i = 0, ilen = (boxes || []).length; i < ilen; ++i) {
    box = boxes[i];
    ({
      position: pos,
      options: {
        stack,
        stackWeight = 1
      }
    } = box);
    layoutBoxes.push({
      index: i,
      box,
      pos,
      horizontal: box.isHorizontal(),
      weight: box.weight,
      stack: stack && pos + stack,
      stackWeight
    });
  }
  return layoutBoxes;
}
function buildStacks(layouts2) {
  const stacks = {};
  for (const wrap of layouts2) {
    const {
      stack,
      pos,
      stackWeight
    } = wrap;
    if (!stack || !STATIC_POSITIONS.includes(pos)) {
      continue;
    }
    const _stack = stacks[stack] || (stacks[stack] = {
      count: 0,
      placed: 0,
      weight: 0,
      size: 0
    });
    _stack.count++;
    _stack.weight += stackWeight;
  }
  return stacks;
}
function setLayoutDims(layouts2, params) {
  const stacks = buildStacks(layouts2);
  const {
    vBoxMaxWidth,
    hBoxMaxHeight
  } = params;
  let i, ilen, layout;
  for (i = 0, ilen = layouts2.length; i < ilen; ++i) {
    layout = layouts2[i];
    const {
      fullSize
    } = layout.box;
    const stack = stacks[layout.stack];
    const factor = stack && layout.stackWeight / stack.weight;
    if (layout.horizontal) {
      layout.width = factor ? factor * vBoxMaxWidth : fullSize && params.availableWidth;
      layout.height = hBoxMaxHeight;
    } else {
      layout.width = vBoxMaxWidth;
      layout.height = factor ? factor * hBoxMaxHeight : fullSize && params.availableHeight;
    }
  }
  return stacks;
}
function buildLayoutBoxes(boxes) {
  const layoutBoxes = wrapBoxes(boxes);
  const fullSize = sortByWeight(layoutBoxes.filter((wrap) => wrap.box.fullSize), true);
  const left = sortByWeight(filterByPosition(layoutBoxes, "left"), true);
  const right = sortByWeight(filterByPosition(layoutBoxes, "right"));
  const top = sortByWeight(filterByPosition(layoutBoxes, "top"), true);
  const bottom = sortByWeight(filterByPosition(layoutBoxes, "bottom"));
  const centerHorizontal = filterDynamicPositionByAxis(layoutBoxes, "x");
  const centerVertical = filterDynamicPositionByAxis(layoutBoxes, "y");
  return {
    fullSize,
    leftAndTop: left.concat(top),
    rightAndBottom: right.concat(centerVertical).concat(bottom).concat(centerHorizontal),
    chartArea: filterByPosition(layoutBoxes, "chartArea"),
    vertical: left.concat(right).concat(centerVertical),
    horizontal: top.concat(bottom).concat(centerHorizontal)
  };
}
function getCombinedMax(maxPadding, chartArea, a, b) {
  return Math.max(maxPadding[a], chartArea[a]) + Math.max(maxPadding[b], chartArea[b]);
}
function updateMaxPadding(maxPadding, boxPadding) {
  maxPadding.top = Math.max(maxPadding.top, boxPadding.top);
  maxPadding.left = Math.max(maxPadding.left, boxPadding.left);
  maxPadding.bottom = Math.max(maxPadding.bottom, boxPadding.bottom);
  maxPadding.right = Math.max(maxPadding.right, boxPadding.right);
}
function updateDims(chartArea, params, layout, stacks) {
  const {
    pos,
    box
  } = layout;
  const maxPadding = chartArea.maxPadding;
  if (!isObject(pos)) {
    if (layout.size) {
      chartArea[pos] -= layout.size;
    }
    const stack = stacks[layout.stack] || {
      size: 0,
      count: 1
    };
    stack.size = Math.max(stack.size, layout.horizontal ? box.height : box.width);
    layout.size = stack.size / stack.count;
    chartArea[pos] += layout.size;
  }
  if (box.getPadding) {
    updateMaxPadding(maxPadding, box.getPadding());
  }
  const newWidth = Math.max(0, params.outerWidth - getCombinedMax(maxPadding, chartArea, "left", "right"));
  const newHeight = Math.max(0, params.outerHeight - getCombinedMax(maxPadding, chartArea, "top", "bottom"));
  const widthChanged = newWidth !== chartArea.w;
  const heightChanged = newHeight !== chartArea.h;
  chartArea.w = newWidth;
  chartArea.h = newHeight;
  return layout.horizontal ? {
    same: widthChanged,
    other: heightChanged
  } : {
    same: heightChanged,
    other: widthChanged
  };
}
function handleMaxPadding(chartArea) {
  const maxPadding = chartArea.maxPadding;
  function updatePos(pos) {
    const change = Math.max(maxPadding[pos] - chartArea[pos], 0);
    chartArea[pos] += change;
    return change;
  }
  chartArea.y += updatePos("top");
  chartArea.x += updatePos("left");
  updatePos("right");
  updatePos("bottom");
}
function getMargins(horizontal, chartArea) {
  const maxPadding = chartArea.maxPadding;
  function marginForPositions(positions2) {
    const margin = {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0
    };
    positions2.forEach((pos) => {
      margin[pos] = Math.max(chartArea[pos], maxPadding[pos]);
    });
    return margin;
  }
  return horizontal ? marginForPositions(["left", "right"]) : marginForPositions(["top", "bottom"]);
}
function fitBoxes(boxes, chartArea, params, stacks) {
  const refitBoxes = [];
  let i, ilen, layout, box, refit, changed;
  for (i = 0, ilen = boxes.length, refit = 0; i < ilen; ++i) {
    layout = boxes[i];
    box = layout.box;
    box.update(layout.width || chartArea.w, layout.height || chartArea.h, getMargins(layout.horizontal, chartArea));
    const {
      same,
      other
    } = updateDims(chartArea, params, layout, stacks);
    refit |= same && refitBoxes.length;
    changed = changed || other;
    if (!box.fullSize) {
      refitBoxes.push(layout);
    }
  }
  return refit && fitBoxes(refitBoxes, chartArea, params, stacks) || changed;
}
function setBoxDims(box, left, top, width, height) {
  box.top = top;
  box.left = left;
  box.right = left + width;
  box.bottom = top + height;
  box.width = width;
  box.height = height;
}
function placeBoxes(boxes, chartArea, params, stacks) {
  const userPadding = params.padding;
  let {
    x,
    y
  } = chartArea;
  for (const layout of boxes) {
    const box = layout.box;
    const stack = stacks[layout.stack] || {
      count: 1,
      placed: 0,
      weight: 1
    };
    const weight = layout.stackWeight / stack.weight || 1;
    if (layout.horizontal) {
      const width = chartArea.w * weight;
      const height = stack.size || box.height;
      if (defined(stack.start)) {
        y = stack.start;
      }
      if (box.fullSize) {
        setBoxDims(box, userPadding.left, y, params.outerWidth - userPadding.right - userPadding.left, height);
      } else {
        setBoxDims(box, chartArea.left + stack.placed, y, width, height);
      }
      stack.start = y;
      stack.placed += width;
      y = box.bottom;
    } else {
      const height = chartArea.h * weight;
      const width = stack.size || box.width;
      if (defined(stack.start)) {
        x = stack.start;
      }
      if (box.fullSize) {
        setBoxDims(box, x, userPadding.top, width, params.outerHeight - userPadding.bottom - userPadding.top);
      } else {
        setBoxDims(box, x, chartArea.top + stack.placed, width, height);
      }
      stack.start = x;
      stack.placed += height;
      x = box.right;
    }
  }
  chartArea.x = x;
  chartArea.y = y;
}
var layouts = {
  addBox(chart, item) {
    if (!chart.boxes) {
      chart.boxes = [];
    }
    item.fullSize = item.fullSize || false;
    item.position = item.position || "top";
    item.weight = item.weight || 0;
    item._layers = item._layers || function() {
      return [{
        z: 0,
        draw(chartArea) {
          item.draw(chartArea);
        }
      }];
    };
    chart.boxes.push(item);
  },
  removeBox(chart, layoutItem) {
    const index2 = chart.boxes ? chart.boxes.indexOf(layoutItem) : -1;
    if (index2 !== -1) {
      chart.boxes.splice(index2, 1);
    }
  },
  configure(chart, item, options) {
    item.fullSize = options.fullSize;
    item.position = options.position;
    item.weight = options.weight;
  },
  update(chart, width, height, minPadding) {
    if (!chart) {
      return;
    }
    const padding = toPadding(chart.options.layout.padding);
    const availableWidth = Math.max(width - padding.width, 0);
    const availableHeight = Math.max(height - padding.height, 0);
    const boxes = buildLayoutBoxes(chart.boxes);
    const verticalBoxes = boxes.vertical;
    const horizontalBoxes = boxes.horizontal;
    each(chart.boxes, (box) => {
      if (typeof box.beforeLayout === "function") {
        box.beforeLayout();
      }
    });
    const visibleVerticalBoxCount = verticalBoxes.reduce((total, wrap) => wrap.box.options && wrap.box.options.display === false ? total : total + 1, 0) || 1;
    const params = Object.freeze({
      outerWidth: width,
      outerHeight: height,
      padding,
      availableWidth,
      availableHeight,
      vBoxMaxWidth: availableWidth / 2 / visibleVerticalBoxCount,
      hBoxMaxHeight: availableHeight / 2
    });
    const maxPadding = Object.assign({}, padding);
    updateMaxPadding(maxPadding, toPadding(minPadding));
    const chartArea = Object.assign({
      maxPadding,
      w: availableWidth,
      h: availableHeight,
      x: padding.left,
      y: padding.top
    }, padding);
    const stacks = setLayoutDims(verticalBoxes.concat(horizontalBoxes), params);
    fitBoxes(boxes.fullSize, chartArea, params, stacks);
    fitBoxes(verticalBoxes, chartArea, params, stacks);
    if (fitBoxes(horizontalBoxes, chartArea, params, stacks)) {
      fitBoxes(verticalBoxes, chartArea, params, stacks);
    }
    handleMaxPadding(chartArea);
    placeBoxes(boxes.leftAndTop, chartArea, params, stacks);
    chartArea.x += chartArea.w;
    chartArea.y += chartArea.h;
    placeBoxes(boxes.rightAndBottom, chartArea, params, stacks);
    chart.chartArea = {
      left: chartArea.left,
      top: chartArea.top,
      right: chartArea.left + chartArea.w,
      bottom: chartArea.top + chartArea.h,
      height: chartArea.h,
      width: chartArea.w
    };
    each(boxes.chartArea, (layout) => {
      const box = layout.box;
      Object.assign(box, chart.chartArea);
      box.update(chartArea.w, chartArea.h, {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0
      });
    });
  }
};
var BasePlatform = class {
  acquireContext(canvas, aspectRatio) {
  }
  releaseContext(context) {
    return false;
  }
  addEventListener(chart, type, listener) {
  }
  removeEventListener(chart, type, listener) {
  }
  getDevicePixelRatio() {
    return 1;
  }
  getMaximumSize(element, width, height, aspectRatio) {
    width = Math.max(0, width || element.width);
    height = height || element.height;
    return {
      width,
      height: Math.max(0, aspectRatio ? Math.floor(width / aspectRatio) : height)
    };
  }
  isAttached(canvas) {
    return true;
  }
  updateConfig(config) {
  }
};
var BasicPlatform = class extends BasePlatform {
  acquireContext(item) {
    return item && item.getContext && item.getContext("2d") || null;
  }
  updateConfig(config) {
    config.options.animation = false;
  }
};
var EXPANDO_KEY = "$chartjs";
var EVENT_TYPES = {
  touchstart: "mousedown",
  touchmove: "mousemove",
  touchend: "mouseup",
  pointerenter: "mouseenter",
  pointerdown: "mousedown",
  pointermove: "mousemove",
  pointerup: "mouseup",
  pointerleave: "mouseout",
  pointerout: "mouseout"
};
var isNullOrEmpty = (value) => value === null || value === "";
function initCanvas(canvas, aspectRatio) {
  const style = canvas.style;
  const renderHeight = canvas.getAttribute("height");
  const renderWidth = canvas.getAttribute("width");
  canvas[EXPANDO_KEY] = {
    initial: {
      height: renderHeight,
      width: renderWidth,
      style: {
        display: style.display,
        height: style.height,
        width: style.width
      }
    }
  };
  style.display = style.display || "block";
  style.boxSizing = style.boxSizing || "border-box";
  if (isNullOrEmpty(renderWidth)) {
    const displayWidth = readUsedSize(canvas, "width");
    if (displayWidth !== void 0) {
      canvas.width = displayWidth;
    }
  }
  if (isNullOrEmpty(renderHeight)) {
    if (canvas.style.height === "") {
      canvas.height = canvas.width / (aspectRatio || 2);
    } else {
      const displayHeight = readUsedSize(canvas, "height");
      if (displayHeight !== void 0) {
        canvas.height = displayHeight;
      }
    }
  }
  return canvas;
}
var eventListenerOptions = supportsEventListenerOptions ? {
  passive: true
} : false;
function addListener(node, type, listener) {
  if (node) {
    node.addEventListener(type, listener, eventListenerOptions);
  }
}
function removeListener(chart, type, listener) {
  if (chart && chart.canvas) {
    chart.canvas.removeEventListener(type, listener, eventListenerOptions);
  }
}
function fromNativeEvent(event, chart) {
  const type = EVENT_TYPES[event.type] || event.type;
  const {
    x,
    y
  } = getRelativePosition(event, chart);
  return {
    type,
    chart,
    native: event,
    x: x !== void 0 ? x : null,
    y: y !== void 0 ? y : null
  };
}
function nodeListContains(nodeList, canvas) {
  for (const node of nodeList) {
    if (node === canvas || node.contains(canvas)) {
      return true;
    }
  }
}
function createAttachObserver(chart, type, listener) {
  const canvas = chart.canvas;
  const observer = new MutationObserver((entries) => {
    let trigger = false;
    for (const entry of entries) {
      trigger = trigger || nodeListContains(entry.addedNodes, canvas);
      trigger = trigger && !nodeListContains(entry.removedNodes, canvas);
    }
    if (trigger) {
      listener();
    }
  });
  observer.observe(document, {
    childList: true,
    subtree: true
  });
  return observer;
}
function createDetachObserver(chart, type, listener) {
  const canvas = chart.canvas;
  const observer = new MutationObserver((entries) => {
    let trigger = false;
    for (const entry of entries) {
      trigger = trigger || nodeListContains(entry.removedNodes, canvas);
      trigger = trigger && !nodeListContains(entry.addedNodes, canvas);
    }
    if (trigger) {
      listener();
    }
  });
  observer.observe(document, {
    childList: true,
    subtree: true
  });
  return observer;
}
var drpListeningCharts = /* @__PURE__ */ new Map();
var oldDevicePixelRatio = 0;
function onWindowResize() {
  const dpr = window.devicePixelRatio;
  if (dpr === oldDevicePixelRatio) {
    return;
  }
  oldDevicePixelRatio = dpr;
  drpListeningCharts.forEach((resize, chart) => {
    if (chart.currentDevicePixelRatio !== dpr) {
      resize();
    }
  });
}
function listenDevicePixelRatioChanges(chart, resize) {
  if (!drpListeningCharts.size) {
    window.addEventListener("resize", onWindowResize);
  }
  drpListeningCharts.set(chart, resize);
}
function unlistenDevicePixelRatioChanges(chart) {
  drpListeningCharts.delete(chart);
  if (!drpListeningCharts.size) {
    window.removeEventListener("resize", onWindowResize);
  }
}
function createResizeObserver(chart, type, listener) {
  const canvas = chart.canvas;
  const container = canvas && _getParentNode(canvas);
  if (!container) {
    return;
  }
  const resize = throttled((width, height) => {
    const w = container.clientWidth;
    listener(width, height);
    if (w < container.clientWidth) {
      listener();
    }
  }, window);
  const observer = new ResizeObserver((entries) => {
    const entry = entries[0];
    const width = entry.contentRect.width;
    const height = entry.contentRect.height;
    if (width === 0 && height === 0) {
      return;
    }
    resize(width, height);
  });
  observer.observe(container);
  listenDevicePixelRatioChanges(chart, resize);
  return observer;
}
function releaseObserver(chart, type, observer) {
  if (observer) {
    observer.disconnect();
  }
  if (type === "resize") {
    unlistenDevicePixelRatioChanges(chart);
  }
}
function createProxyAndListen(chart, type, listener) {
  const canvas = chart.canvas;
  const proxy = throttled((event) => {
    if (chart.ctx !== null) {
      listener(fromNativeEvent(event, chart));
    }
  }, chart);
  addListener(canvas, type, proxy);
  return proxy;
}
var DomPlatform = class extends BasePlatform {
  acquireContext(canvas, aspectRatio) {
    const context = canvas && canvas.getContext && canvas.getContext("2d");
    if (context && context.canvas === canvas) {
      initCanvas(canvas, aspectRatio);
      return context;
    }
    return null;
  }
  releaseContext(context) {
    const canvas = context.canvas;
    if (!canvas[EXPANDO_KEY]) {
      return false;
    }
    const initial = canvas[EXPANDO_KEY].initial;
    ["height", "width"].forEach((prop) => {
      const value = initial[prop];
      if (isNullOrUndef(value)) {
        canvas.removeAttribute(prop);
      } else {
        canvas.setAttribute(prop, value);
      }
    });
    const style = initial.style || {};
    Object.keys(style).forEach((key) => {
      canvas.style[key] = style[key];
    });
    canvas.width = canvas.width;
    delete canvas[EXPANDO_KEY];
    return true;
  }
  addEventListener(chart, type, listener) {
    this.removeEventListener(chart, type);
    const proxies = chart.$proxies || (chart.$proxies = {});
    const handlers = {
      attach: createAttachObserver,
      detach: createDetachObserver,
      resize: createResizeObserver
    };
    const handler = handlers[type] || createProxyAndListen;
    proxies[type] = handler(chart, type, listener);
  }
  removeEventListener(chart, type) {
    const proxies = chart.$proxies || (chart.$proxies = {});
    const proxy = proxies[type];
    if (!proxy) {
      return;
    }
    const handlers = {
      attach: releaseObserver,
      detach: releaseObserver,
      resize: releaseObserver
    };
    const handler = handlers[type] || removeListener;
    handler(chart, type, proxy);
    proxies[type] = void 0;
  }
  getDevicePixelRatio() {
    return window.devicePixelRatio;
  }
  getMaximumSize(canvas, width, height, aspectRatio) {
    return getMaximumSize(canvas, width, height, aspectRatio);
  }
  isAttached(canvas) {
    const container = canvas && _getParentNode(canvas);
    return !!(container && container.isConnected);
  }
};
function _detectPlatform(canvas) {
  if (!_isDomSupported() || typeof OffscreenCanvas !== "undefined" && canvas instanceof OffscreenCanvas) {
    return BasicPlatform;
  }
  return DomPlatform;
}
var Element = class {
  static defaults = {};
  static defaultRoutes = void 0;
  x;
  y;
  active = false;
  options;
  $animations;
  tooltipPosition(useFinalPosition) {
    const {
      x,
      y
    } = this.getProps(["x", "y"], useFinalPosition);
    return {
      x,
      y
    };
  }
  hasValue() {
    return isNumber(this.x) && isNumber(this.y);
  }
  getProps(props, final) {
    const anims = this.$animations;
    if (!final || !anims) {
      return this;
    }
    const ret = {};
    props.forEach((prop) => {
      ret[prop] = anims[prop] && anims[prop].active() ? anims[prop]._to : this[prop];
    });
    return ret;
  }
};
function autoSkip(scale, ticks) {
  const tickOpts = scale.options.ticks;
  const determinedMaxTicks = determineMaxTicks(scale);
  const ticksLimit = Math.min(tickOpts.maxTicksLimit || determinedMaxTicks, determinedMaxTicks);
  const majorIndices = tickOpts.major.enabled ? getMajorIndices(ticks) : [];
  const numMajorIndices = majorIndices.length;
  const first = majorIndices[0];
  const last = majorIndices[numMajorIndices - 1];
  const newTicks = [];
  if (numMajorIndices > ticksLimit) {
    skipMajors(ticks, newTicks, majorIndices, numMajorIndices / ticksLimit);
    return newTicks;
  }
  const spacing = calculateSpacing(majorIndices, ticks, ticksLimit);
  if (numMajorIndices > 0) {
    let i, ilen;
    const avgMajorSpacing = numMajorIndices > 1 ? Math.round((last - first) / (numMajorIndices - 1)) : null;
    skip(ticks, newTicks, spacing, isNullOrUndef(avgMajorSpacing) ? 0 : first - avgMajorSpacing, first);
    for (i = 0, ilen = numMajorIndices - 1; i < ilen; i++) {
      skip(ticks, newTicks, spacing, majorIndices[i], majorIndices[i + 1]);
    }
    skip(ticks, newTicks, spacing, last, isNullOrUndef(avgMajorSpacing) ? ticks.length : last + avgMajorSpacing);
    return newTicks;
  }
  skip(ticks, newTicks, spacing);
  return newTicks;
}
function determineMaxTicks(scale) {
  const offset = scale.options.offset;
  const tickLength = scale._tickSize();
  const maxScale = scale._length / tickLength + (offset ? 0 : 1);
  const maxChart = scale._maxLength / tickLength;
  return Math.floor(Math.min(maxScale, maxChart));
}
function calculateSpacing(majorIndices, ticks, ticksLimit) {
  const evenMajorSpacing = getEvenSpacing(majorIndices);
  const spacing = ticks.length / ticksLimit;
  if (!evenMajorSpacing) {
    return Math.max(spacing, 1);
  }
  const factors = _factorize(evenMajorSpacing);
  for (let i = 0, ilen = factors.length - 1; i < ilen; i++) {
    const factor = factors[i];
    if (factor > spacing) {
      return factor;
    }
  }
  return Math.max(spacing, 1);
}
function getMajorIndices(ticks) {
  const result = [];
  let i, ilen;
  for (i = 0, ilen = ticks.length; i < ilen; i++) {
    if (ticks[i].major) {
      result.push(i);
    }
  }
  return result;
}
function skipMajors(ticks, newTicks, majorIndices, spacing) {
  let count = 0;
  let next = majorIndices[0];
  let i;
  spacing = Math.ceil(spacing);
  for (i = 0; i < ticks.length; i++) {
    if (i === next) {
      newTicks.push(ticks[i]);
      count++;
      next = majorIndices[count * spacing];
    }
  }
}
function skip(ticks, newTicks, spacing, majorStart, majorEnd) {
  const start = valueOrDefault(majorStart, 0);
  const end = Math.min(valueOrDefault(majorEnd, ticks.length), ticks.length);
  let count = 0;
  let length, i, next;
  spacing = Math.ceil(spacing);
  if (majorEnd) {
    length = majorEnd - majorStart;
    spacing = length / Math.floor(length / spacing);
  }
  next = start;
  while (next < 0) {
    count++;
    next = Math.round(start + count * spacing);
  }
  for (i = Math.max(start, 0); i < end; i++) {
    if (i === next) {
      newTicks.push(ticks[i]);
      count++;
      next = Math.round(start + count * spacing);
    }
  }
}
function getEvenSpacing(arr) {
  const len = arr.length;
  let i, diff;
  if (len < 2) {
    return false;
  }
  for (diff = arr[0], i = 1; i < len; ++i) {
    if (arr[i] - arr[i - 1] !== diff) {
      return false;
    }
  }
  return diff;
}
var reverseAlign = (align) => align === "left" ? "right" : align === "right" ? "left" : align;
var offsetFromEdge = (scale, edge, offset) => edge === "top" || edge === "left" ? scale[edge] + offset : scale[edge] - offset;
var getTicksLimit = (ticksLength, maxTicksLimit) => Math.min(maxTicksLimit || ticksLength, ticksLength);
function sample(arr, numItems) {
  const result = [];
  const increment = arr.length / numItems;
  const len = arr.length;
  let i = 0;
  for (; i < len; i += increment) {
    result.push(arr[Math.floor(i)]);
  }
  return result;
}
function getPixelForGridLine(scale, index2, offsetGridLines) {
  const length = scale.ticks.length;
  const validIndex2 = Math.min(index2, length - 1);
  const start = scale._startPixel;
  const end = scale._endPixel;
  const epsilon = 1e-6;
  let lineValue = scale.getPixelForTick(validIndex2);
  let offset;
  if (offsetGridLines) {
    if (length === 1) {
      offset = Math.max(lineValue - start, end - lineValue);
    } else if (index2 === 0) {
      offset = (scale.getPixelForTick(1) - lineValue) / 2;
    } else {
      offset = (lineValue - scale.getPixelForTick(validIndex2 - 1)) / 2;
    }
    lineValue += validIndex2 < index2 ? offset : -offset;
    if (lineValue < start - epsilon || lineValue > end + epsilon) {
      return;
    }
  }
  return lineValue;
}
function garbageCollect(caches, length) {
  each(caches, (cache) => {
    const gc = cache.gc;
    const gcLen = gc.length / 2;
    let i;
    if (gcLen > length) {
      for (i = 0; i < gcLen; ++i) {
        delete cache.data[gc[i]];
      }
      gc.splice(0, gcLen);
    }
  });
}
function getTickMarkLength(options) {
  return options.drawTicks ? options.tickLength : 0;
}
function getTitleHeight(options, fallback) {
  if (!options.display) {
    return 0;
  }
  const font = toFont(options.font, fallback);
  const padding = toPadding(options.padding);
  const lines = isArray(options.text) ? options.text.length : 1;
  return lines * font.lineHeight + padding.height;
}
function createScaleContext(parent, scale) {
  return createContext(parent, {
    scale,
    type: "scale"
  });
}
function createTickContext(parent, index2, tick) {
  return createContext(parent, {
    tick,
    index: index2,
    type: "tick"
  });
}
function titleAlign(align, position, reverse) {
  let ret = _toLeftRightCenter(align);
  if (reverse && position !== "right" || !reverse && position === "right") {
    ret = reverseAlign(ret);
  }
  return ret;
}
function titleArgs(scale, offset, position, align) {
  const {
    top,
    left,
    bottom,
    right,
    chart
  } = scale;
  const {
    chartArea,
    scales: scales2
  } = chart;
  let rotation = 0;
  let maxWidth, titleX, titleY;
  const height = bottom - top;
  const width = right - left;
  if (scale.isHorizontal()) {
    titleX = _alignStartEnd(align, left, right);
    if (isObject(position)) {
      const positionAxisID = Object.keys(position)[0];
      const value = position[positionAxisID];
      titleY = scales2[positionAxisID].getPixelForValue(value) + height - offset;
    } else if (position === "center") {
      titleY = (chartArea.bottom + chartArea.top) / 2 + height - offset;
    } else {
      titleY = offsetFromEdge(scale, position, offset);
    }
    maxWidth = right - left;
  } else {
    if (isObject(position)) {
      const positionAxisID = Object.keys(position)[0];
      const value = position[positionAxisID];
      titleX = scales2[positionAxisID].getPixelForValue(value) - width + offset;
    } else if (position === "center") {
      titleX = (chartArea.left + chartArea.right) / 2 - width + offset;
    } else {
      titleX = offsetFromEdge(scale, position, offset);
    }
    titleY = _alignStartEnd(align, bottom, top);
    rotation = position === "left" ? -HALF_PI : HALF_PI;
  }
  return {
    titleX,
    titleY,
    maxWidth,
    rotation
  };
}
var Scale = class _Scale extends Element {
  constructor(cfg) {
    super();
    this.id = cfg.id;
    this.type = cfg.type;
    this.options = void 0;
    this.ctx = cfg.ctx;
    this.chart = cfg.chart;
    this.top = void 0;
    this.bottom = void 0;
    this.left = void 0;
    this.right = void 0;
    this.width = void 0;
    this.height = void 0;
    this._margins = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    };
    this.maxWidth = void 0;
    this.maxHeight = void 0;
    this.paddingTop = void 0;
    this.paddingBottom = void 0;
    this.paddingLeft = void 0;
    this.paddingRight = void 0;
    this.axis = void 0;
    this.labelRotation = void 0;
    this.min = void 0;
    this.max = void 0;
    this._range = void 0;
    this.ticks = [];
    this._gridLineItems = null;
    this._labelItems = null;
    this._labelSizes = null;
    this._length = 0;
    this._maxLength = 0;
    this._longestTextCache = {};
    this._startPixel = void 0;
    this._endPixel = void 0;
    this._reversePixels = false;
    this._userMax = void 0;
    this._userMin = void 0;
    this._suggestedMax = void 0;
    this._suggestedMin = void 0;
    this._ticksLength = 0;
    this._borderValue = 0;
    this._cache = {};
    this._dataLimitsCached = false;
    this.$context = void 0;
  }
  init(options) {
    this.options = options.setContext(this.getContext());
    this.axis = options.axis;
    this._userMin = this.parse(options.min);
    this._userMax = this.parse(options.max);
    this._suggestedMin = this.parse(options.suggestedMin);
    this._suggestedMax = this.parse(options.suggestedMax);
  }
  parse(raw, index2) {
    return raw;
  }
  getUserBounds() {
    let {
      _userMin,
      _userMax,
      _suggestedMin,
      _suggestedMax
    } = this;
    _userMin = finiteOrDefault(_userMin, Number.POSITIVE_INFINITY);
    _userMax = finiteOrDefault(_userMax, Number.NEGATIVE_INFINITY);
    _suggestedMin = finiteOrDefault(_suggestedMin, Number.POSITIVE_INFINITY);
    _suggestedMax = finiteOrDefault(_suggestedMax, Number.NEGATIVE_INFINITY);
    return {
      min: finiteOrDefault(_userMin, _suggestedMin),
      max: finiteOrDefault(_userMax, _suggestedMax),
      minDefined: isNumberFinite(_userMin),
      maxDefined: isNumberFinite(_userMax)
    };
  }
  getMinMax(canStack) {
    let {
      min,
      max,
      minDefined,
      maxDefined
    } = this.getUserBounds();
    let range;
    if (minDefined && maxDefined) {
      return {
        min,
        max
      };
    }
    const metas = this.getMatchingVisibleMetas();
    for (let i = 0, ilen = metas.length; i < ilen; ++i) {
      range = metas[i].controller.getMinMax(this, canStack);
      if (!minDefined) {
        min = Math.min(min, range.min);
      }
      if (!maxDefined) {
        max = Math.max(max, range.max);
      }
    }
    min = maxDefined && min > max ? max : min;
    max = minDefined && min > max ? min : max;
    return {
      min: finiteOrDefault(min, finiteOrDefault(max, min)),
      max: finiteOrDefault(max, finiteOrDefault(min, max))
    };
  }
  getPadding() {
    return {
      left: this.paddingLeft || 0,
      top: this.paddingTop || 0,
      right: this.paddingRight || 0,
      bottom: this.paddingBottom || 0
    };
  }
  getTicks() {
    return this.ticks;
  }
  getLabels() {
    const data = this.chart.data;
    return this.options.labels || (this.isHorizontal() ? data.xLabels : data.yLabels) || data.labels || [];
  }
  getLabelItems(chartArea = this.chart.chartArea) {
    const items = this._labelItems || (this._labelItems = this._computeLabelItems(chartArea));
    return items;
  }
  beforeLayout() {
    this._cache = {};
    this._dataLimitsCached = false;
  }
  beforeUpdate() {
    callback(this.options.beforeUpdate, [this]);
  }
  update(maxWidth, maxHeight, margins) {
    const {
      beginAtZero,
      grace,
      ticks: tickOpts
    } = this.options;
    const sampleSize = tickOpts.sampleSize;
    this.beforeUpdate();
    this.maxWidth = maxWidth;
    this.maxHeight = maxHeight;
    this._margins = margins = Object.assign({
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }, margins);
    this.ticks = null;
    this._labelSizes = null;
    this._gridLineItems = null;
    this._labelItems = null;
    this.beforeSetDimensions();
    this.setDimensions();
    this.afterSetDimensions();
    this._maxLength = this.isHorizontal() ? this.width + margins.left + margins.right : this.height + margins.top + margins.bottom;
    if (!this._dataLimitsCached) {
      this.beforeDataLimits();
      this.determineDataLimits();
      this.afterDataLimits();
      this._range = _addGrace(this, grace, beginAtZero);
      this._dataLimitsCached = true;
    }
    this.beforeBuildTicks();
    this.ticks = this.buildTicks() || [];
    this.afterBuildTicks();
    const samplingEnabled = sampleSize < this.ticks.length;
    this._convertTicksToLabels(samplingEnabled ? sample(this.ticks, sampleSize) : this.ticks);
    this.configure();
    this.beforeCalculateLabelRotation();
    this.calculateLabelRotation();
    this.afterCalculateLabelRotation();
    if (tickOpts.display && (tickOpts.autoSkip || tickOpts.source === "auto")) {
      this.ticks = autoSkip(this, this.ticks);
      this._labelSizes = null;
      this.afterAutoSkip();
    }
    if (samplingEnabled) {
      this._convertTicksToLabels(this.ticks);
    }
    this.beforeFit();
    this.fit();
    this.afterFit();
    this.afterUpdate();
  }
  configure() {
    let reversePixels = this.options.reverse;
    let startPixel, endPixel;
    if (this.isHorizontal()) {
      startPixel = this.left;
      endPixel = this.right;
    } else {
      startPixel = this.top;
      endPixel = this.bottom;
      reversePixels = !reversePixels;
    }
    this._startPixel = startPixel;
    this._endPixel = endPixel;
    this._reversePixels = reversePixels;
    this._length = endPixel - startPixel;
    this._alignToPixels = this.options.alignToPixels;
  }
  afterUpdate() {
    callback(this.options.afterUpdate, [this]);
  }
  beforeSetDimensions() {
    callback(this.options.beforeSetDimensions, [this]);
  }
  setDimensions() {
    if (this.isHorizontal()) {
      this.width = this.maxWidth;
      this.left = 0;
      this.right = this.width;
    } else {
      this.height = this.maxHeight;
      this.top = 0;
      this.bottom = this.height;
    }
    this.paddingLeft = 0;
    this.paddingTop = 0;
    this.paddingRight = 0;
    this.paddingBottom = 0;
  }
  afterSetDimensions() {
    callback(this.options.afterSetDimensions, [this]);
  }
  _callHooks(name) {
    this.chart.notifyPlugins(name, this.getContext());
    callback(this.options[name], [this]);
  }
  beforeDataLimits() {
    this._callHooks("beforeDataLimits");
  }
  determineDataLimits() {
  }
  afterDataLimits() {
    this._callHooks("afterDataLimits");
  }
  beforeBuildTicks() {
    this._callHooks("beforeBuildTicks");
  }
  buildTicks() {
    return [];
  }
  afterBuildTicks() {
    this._callHooks("afterBuildTicks");
  }
  beforeTickToLabelConversion() {
    callback(this.options.beforeTickToLabelConversion, [this]);
  }
  generateTickLabels(ticks) {
    const tickOpts = this.options.ticks;
    let i, ilen, tick;
    for (i = 0, ilen = ticks.length; i < ilen; i++) {
      tick = ticks[i];
      tick.label = callback(tickOpts.callback, [tick.value, i, ticks], this);
    }
  }
  afterTickToLabelConversion() {
    callback(this.options.afterTickToLabelConversion, [this]);
  }
  beforeCalculateLabelRotation() {
    callback(this.options.beforeCalculateLabelRotation, [this]);
  }
  calculateLabelRotation() {
    const options = this.options;
    const tickOpts = options.ticks;
    const numTicks = getTicksLimit(this.ticks.length, options.ticks.maxTicksLimit);
    const minRotation = tickOpts.minRotation || 0;
    const maxRotation = tickOpts.maxRotation;
    let labelRotation = minRotation;
    let tickWidth, maxHeight, maxLabelDiagonal;
    if (!this._isVisible() || !tickOpts.display || minRotation >= maxRotation || numTicks <= 1 || !this.isHorizontal()) {
      this.labelRotation = minRotation;
      return;
    }
    const labelSizes = this._getLabelSizes();
    const maxLabelWidth = labelSizes.widest.width;
    const maxLabelHeight = labelSizes.highest.height;
    const maxWidth = _limitValue(this.chart.width - maxLabelWidth, 0, this.maxWidth);
    tickWidth = options.offset ? this.maxWidth / numTicks : maxWidth / (numTicks - 1);
    if (maxLabelWidth + 6 > tickWidth) {
      tickWidth = maxWidth / (numTicks - (options.offset ? 0.5 : 1));
      maxHeight = this.maxHeight - getTickMarkLength(options.grid) - tickOpts.padding - getTitleHeight(options.title, this.chart.options.font);
      maxLabelDiagonal = Math.sqrt(maxLabelWidth * maxLabelWidth + maxLabelHeight * maxLabelHeight);
      labelRotation = toDegrees(Math.min(Math.asin(_limitValue((labelSizes.highest.height + 6) / tickWidth, -1, 1)), Math.asin(_limitValue(maxHeight / maxLabelDiagonal, -1, 1)) - Math.asin(_limitValue(maxLabelHeight / maxLabelDiagonal, -1, 1))));
      labelRotation = Math.max(minRotation, Math.min(maxRotation, labelRotation));
    }
    this.labelRotation = labelRotation;
  }
  afterCalculateLabelRotation() {
    callback(this.options.afterCalculateLabelRotation, [this]);
  }
  afterAutoSkip() {
  }
  beforeFit() {
    callback(this.options.beforeFit, [this]);
  }
  fit() {
    const minSize = {
      width: 0,
      height: 0
    };
    const {
      chart,
      options: {
        ticks: tickOpts,
        title: titleOpts,
        grid: gridOpts
      }
    } = this;
    const display = this._isVisible();
    const isHorizontal = this.isHorizontal();
    if (display) {
      const titleHeight = getTitleHeight(titleOpts, chart.options.font);
      if (isHorizontal) {
        minSize.width = this.maxWidth;
        minSize.height = getTickMarkLength(gridOpts) + titleHeight;
      } else {
        minSize.height = this.maxHeight;
        minSize.width = getTickMarkLength(gridOpts) + titleHeight;
      }
      if (tickOpts.display && this.ticks.length) {
        const {
          first,
          last,
          widest,
          highest
        } = this._getLabelSizes();
        const tickPadding = tickOpts.padding * 2;
        const angleRadians = toRadians(this.labelRotation);
        const cos = Math.cos(angleRadians);
        const sin = Math.sin(angleRadians);
        if (isHorizontal) {
          const labelHeight = tickOpts.mirror ? 0 : sin * widest.width + cos * highest.height;
          minSize.height = Math.min(this.maxHeight, minSize.height + labelHeight + tickPadding);
        } else {
          const labelWidth = tickOpts.mirror ? 0 : cos * widest.width + sin * highest.height;
          minSize.width = Math.min(this.maxWidth, minSize.width + labelWidth + tickPadding);
        }
        this._calculatePadding(first, last, sin, cos);
      }
    }
    this._handleMargins();
    if (isHorizontal) {
      this.width = this._length = chart.width - this._margins.left - this._margins.right;
      this.height = minSize.height;
    } else {
      this.width = minSize.width;
      this.height = this._length = chart.height - this._margins.top - this._margins.bottom;
    }
  }
  _calculatePadding(first, last, sin, cos) {
    const {
      ticks: {
        align,
        padding
      },
      position
    } = this.options;
    const isRotated = this.labelRotation !== 0;
    const labelsBelowTicks = position !== "top" && this.axis === "x";
    if (this.isHorizontal()) {
      const offsetLeft = this.getPixelForTick(0) - this.left;
      const offsetRight = this.right - this.getPixelForTick(this.ticks.length - 1);
      let paddingLeft = 0;
      let paddingRight = 0;
      if (isRotated) {
        if (labelsBelowTicks) {
          paddingLeft = cos * first.width;
          paddingRight = sin * last.height;
        } else {
          paddingLeft = sin * first.height;
          paddingRight = cos * last.width;
        }
      } else if (align === "start") {
        paddingRight = last.width;
      } else if (align === "end") {
        paddingLeft = first.width;
      } else if (align !== "inner") {
        paddingLeft = first.width / 2;
        paddingRight = last.width / 2;
      }
      this.paddingLeft = Math.max((paddingLeft - offsetLeft + padding) * this.width / (this.width - offsetLeft), 0);
      this.paddingRight = Math.max((paddingRight - offsetRight + padding) * this.width / (this.width - offsetRight), 0);
    } else {
      let paddingTop = last.height / 2;
      let paddingBottom = first.height / 2;
      if (align === "start") {
        paddingTop = 0;
        paddingBottom = first.height;
      } else if (align === "end") {
        paddingTop = last.height;
        paddingBottom = 0;
      }
      this.paddingTop = paddingTop + padding;
      this.paddingBottom = paddingBottom + padding;
    }
  }
  _handleMargins() {
    if (this._margins) {
      this._margins.left = Math.max(this.paddingLeft, this._margins.left);
      this._margins.top = Math.max(this.paddingTop, this._margins.top);
      this._margins.right = Math.max(this.paddingRight, this._margins.right);
      this._margins.bottom = Math.max(this.paddingBottom, this._margins.bottom);
    }
  }
  afterFit() {
    callback(this.options.afterFit, [this]);
  }
  isHorizontal() {
    const {
      axis,
      position
    } = this.options;
    return position === "top" || position === "bottom" || axis === "x";
  }
  isFullSize() {
    return this.options.fullSize;
  }
  _convertTicksToLabels(ticks) {
    this.beforeTickToLabelConversion();
    this.generateTickLabels(ticks);
    let i, ilen;
    for (i = 0, ilen = ticks.length; i < ilen; i++) {
      if (isNullOrUndef(ticks[i].label)) {
        ticks.splice(i, 1);
        ilen--;
        i--;
      }
    }
    this.afterTickToLabelConversion();
  }
  _getLabelSizes() {
    let labelSizes = this._labelSizes;
    if (!labelSizes) {
      const sampleSize = this.options.ticks.sampleSize;
      let ticks = this.ticks;
      if (sampleSize < ticks.length) {
        ticks = sample(ticks, sampleSize);
      }
      this._labelSizes = labelSizes = this._computeLabelSizes(ticks, ticks.length, this.options.ticks.maxTicksLimit);
    }
    return labelSizes;
  }
  _computeLabelSizes(ticks, length, maxTicksLimit) {
    const {
      ctx,
      _longestTextCache: caches
    } = this;
    const widths = [];
    const heights = [];
    const increment = Math.floor(length / getTicksLimit(length, maxTicksLimit));
    let widestLabelSize = 0;
    let highestLabelSize = 0;
    let i, j, jlen, label, tickFont, fontString, cache, lineHeight, width, height, nestedLabel;
    for (i = 0; i < length; i += increment) {
      label = ticks[i].label;
      tickFont = this._resolveTickFontOptions(i);
      ctx.font = fontString = tickFont.string;
      cache = caches[fontString] = caches[fontString] || {
        data: {},
        gc: []
      };
      lineHeight = tickFont.lineHeight;
      width = height = 0;
      if (!isNullOrUndef(label) && !isArray(label)) {
        width = _measureText(ctx, cache.data, cache.gc, width, label);
        height = lineHeight;
      } else if (isArray(label)) {
        for (j = 0, jlen = label.length; j < jlen; ++j) {
          nestedLabel = label[j];
          if (!isNullOrUndef(nestedLabel) && !isArray(nestedLabel)) {
            width = _measureText(ctx, cache.data, cache.gc, width, nestedLabel);
            height += lineHeight;
          }
        }
      }
      widths.push(width);
      heights.push(height);
      widestLabelSize = Math.max(width, widestLabelSize);
      highestLabelSize = Math.max(height, highestLabelSize);
    }
    garbageCollect(caches, length);
    const widest = widths.indexOf(widestLabelSize);
    const highest = heights.indexOf(highestLabelSize);
    const valueAt = (idx) => ({
      width: widths[idx] || 0,
      height: heights[idx] || 0
    });
    return {
      first: valueAt(0),
      last: valueAt(length - 1),
      widest: valueAt(widest),
      highest: valueAt(highest),
      widths,
      heights
    };
  }
  getLabelForValue(value) {
    return value;
  }
  getPixelForValue(value, index2) {
    return NaN;
  }
  getValueForPixel(pixel) {
  }
  getPixelForTick(index2) {
    const ticks = this.ticks;
    if (index2 < 0 || index2 > ticks.length - 1) {
      return null;
    }
    return this.getPixelForValue(ticks[index2].value);
  }
  getPixelForDecimal(decimal) {
    if (this._reversePixels) {
      decimal = 1 - decimal;
    }
    const pixel = this._startPixel + decimal * this._length;
    return _int16Range(this._alignToPixels ? _alignPixel(this.chart, pixel, 0) : pixel);
  }
  getDecimalForPixel(pixel) {
    const decimal = (pixel - this._startPixel) / this._length;
    return this._reversePixels ? 1 - decimal : decimal;
  }
  getBasePixel() {
    return this.getPixelForValue(this.getBaseValue());
  }
  getBaseValue() {
    const {
      min,
      max
    } = this;
    return min < 0 && max < 0 ? max : min > 0 && max > 0 ? min : 0;
  }
  getContext(index2) {
    const ticks = this.ticks || [];
    if (index2 >= 0 && index2 < ticks.length) {
      const tick = ticks[index2];
      return tick.$context || (tick.$context = createTickContext(this.getContext(), index2, tick));
    }
    return this.$context || (this.$context = createScaleContext(this.chart.getContext(), this));
  }
  _tickSize() {
    const optionTicks = this.options.ticks;
    const rot = toRadians(this.labelRotation);
    const cos = Math.abs(Math.cos(rot));
    const sin = Math.abs(Math.sin(rot));
    const labelSizes = this._getLabelSizes();
    const padding = optionTicks.autoSkipPadding || 0;
    const w = labelSizes ? labelSizes.widest.width + padding : 0;
    const h = labelSizes ? labelSizes.highest.height + padding : 0;
    return this.isHorizontal() ? h * cos > w * sin ? w / cos : h / sin : h * sin < w * cos ? h / cos : w / sin;
  }
  _isVisible() {
    const display = this.options.display;
    if (display !== "auto") {
      return !!display;
    }
    return this.getMatchingVisibleMetas().length > 0;
  }
  _computeGridLineItems(chartArea) {
    const axis = this.axis;
    const chart = this.chart;
    const options = this.options;
    const {
      grid,
      position,
      border
    } = options;
    const offset = grid.offset;
    const isHorizontal = this.isHorizontal();
    const ticks = this.ticks;
    const ticksLength = ticks.length + (offset ? 1 : 0);
    const tl = getTickMarkLength(grid);
    const items = [];
    const borderOpts = border.setContext(this.getContext());
    const axisWidth = borderOpts.display ? borderOpts.width : 0;
    const axisHalfWidth = axisWidth / 2;
    const alignBorderValue = function(pixel) {
      return _alignPixel(chart, pixel, axisWidth);
    };
    let borderValue, i, lineValue, alignedLineValue;
    let tx1, ty1, tx2, ty2, x1, y1, x2, y2;
    if (position === "top") {
      borderValue = alignBorderValue(this.bottom);
      ty1 = this.bottom - tl;
      ty2 = borderValue - axisHalfWidth;
      y1 = alignBorderValue(chartArea.top) + axisHalfWidth;
      y2 = chartArea.bottom;
    } else if (position === "bottom") {
      borderValue = alignBorderValue(this.top);
      y1 = chartArea.top;
      y2 = alignBorderValue(chartArea.bottom) - axisHalfWidth;
      ty1 = borderValue + axisHalfWidth;
      ty2 = this.top + tl;
    } else if (position === "left") {
      borderValue = alignBorderValue(this.right);
      tx1 = this.right - tl;
      tx2 = borderValue - axisHalfWidth;
      x1 = alignBorderValue(chartArea.left) + axisHalfWidth;
      x2 = chartArea.right;
    } else if (position === "right") {
      borderValue = alignBorderValue(this.left);
      x1 = chartArea.left;
      x2 = alignBorderValue(chartArea.right) - axisHalfWidth;
      tx1 = borderValue + axisHalfWidth;
      tx2 = this.left + tl;
    } else if (axis === "x") {
      if (position === "center") {
        borderValue = alignBorderValue((chartArea.top + chartArea.bottom) / 2 + 0.5);
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        borderValue = alignBorderValue(this.chart.scales[positionAxisID].getPixelForValue(value));
      }
      y1 = chartArea.top;
      y2 = chartArea.bottom;
      ty1 = borderValue + axisHalfWidth;
      ty2 = ty1 + tl;
    } else if (axis === "y") {
      if (position === "center") {
        borderValue = alignBorderValue((chartArea.left + chartArea.right) / 2);
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        borderValue = alignBorderValue(this.chart.scales[positionAxisID].getPixelForValue(value));
      }
      tx1 = borderValue - axisHalfWidth;
      tx2 = tx1 - tl;
      x1 = chartArea.left;
      x2 = chartArea.right;
    }
    const limit = valueOrDefault(options.ticks.maxTicksLimit, ticksLength);
    const step = Math.max(1, Math.ceil(ticksLength / limit));
    for (i = 0; i < ticksLength; i += step) {
      const context = this.getContext(i);
      const optsAtIndex = grid.setContext(context);
      const optsAtIndexBorder = border.setContext(context);
      const lineWidth = optsAtIndex.lineWidth;
      const lineColor = optsAtIndex.color;
      const borderDash = optsAtIndexBorder.dash || [];
      const borderDashOffset = optsAtIndexBorder.dashOffset;
      const tickWidth = optsAtIndex.tickWidth;
      const tickColor = optsAtIndex.tickColor;
      const tickBorderDash = optsAtIndex.tickBorderDash || [];
      const tickBorderDashOffset = optsAtIndex.tickBorderDashOffset;
      lineValue = getPixelForGridLine(this, i, offset);
      if (lineValue === void 0) {
        continue;
      }
      alignedLineValue = _alignPixel(chart, lineValue, lineWidth);
      if (isHorizontal) {
        tx1 = tx2 = x1 = x2 = alignedLineValue;
      } else {
        ty1 = ty2 = y1 = y2 = alignedLineValue;
      }
      items.push({
        tx1,
        ty1,
        tx2,
        ty2,
        x1,
        y1,
        x2,
        y2,
        width: lineWidth,
        color: lineColor,
        borderDash,
        borderDashOffset,
        tickWidth,
        tickColor,
        tickBorderDash,
        tickBorderDashOffset
      });
    }
    this._ticksLength = ticksLength;
    this._borderValue = borderValue;
    return items;
  }
  _computeLabelItems(chartArea) {
    const axis = this.axis;
    const options = this.options;
    const {
      position,
      ticks: optionTicks
    } = options;
    const isHorizontal = this.isHorizontal();
    const ticks = this.ticks;
    const {
      align,
      crossAlign,
      padding,
      mirror
    } = optionTicks;
    const tl = getTickMarkLength(options.grid);
    const tickAndPadding = tl + padding;
    const hTickAndPadding = mirror ? -padding : tickAndPadding;
    const rotation = -toRadians(this.labelRotation);
    const items = [];
    let i, ilen, tick, label, x, y, textAlign, pixel, font, lineHeight, lineCount, textOffset;
    let textBaseline = "middle";
    if (position === "top") {
      y = this.bottom - hTickAndPadding;
      textAlign = this._getXAxisLabelAlignment();
    } else if (position === "bottom") {
      y = this.top + hTickAndPadding;
      textAlign = this._getXAxisLabelAlignment();
    } else if (position === "left") {
      const ret = this._getYAxisLabelAlignment(tl);
      textAlign = ret.textAlign;
      x = ret.x;
    } else if (position === "right") {
      const ret = this._getYAxisLabelAlignment(tl);
      textAlign = ret.textAlign;
      x = ret.x;
    } else if (axis === "x") {
      if (position === "center") {
        y = (chartArea.top + chartArea.bottom) / 2 + tickAndPadding;
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        y = this.chart.scales[positionAxisID].getPixelForValue(value) + tickAndPadding;
      }
      textAlign = this._getXAxisLabelAlignment();
    } else if (axis === "y") {
      if (position === "center") {
        x = (chartArea.left + chartArea.right) / 2 - tickAndPadding;
      } else if (isObject(position)) {
        const positionAxisID = Object.keys(position)[0];
        const value = position[positionAxisID];
        x = this.chart.scales[positionAxisID].getPixelForValue(value);
      }
      textAlign = this._getYAxisLabelAlignment(tl).textAlign;
    }
    if (axis === "y") {
      if (align === "start") {
        textBaseline = "top";
      } else if (align === "end") {
        textBaseline = "bottom";
      }
    }
    const labelSizes = this._getLabelSizes();
    for (i = 0, ilen = ticks.length; i < ilen; ++i) {
      tick = ticks[i];
      label = tick.label;
      const optsAtIndex = optionTicks.setContext(this.getContext(i));
      pixel = this.getPixelForTick(i) + optionTicks.labelOffset;
      font = this._resolveTickFontOptions(i);
      lineHeight = font.lineHeight;
      lineCount = isArray(label) ? label.length : 1;
      const halfCount = lineCount / 2;
      const color2 = optsAtIndex.color;
      const strokeColor = optsAtIndex.textStrokeColor;
      const strokeWidth = optsAtIndex.textStrokeWidth;
      let tickTextAlign = textAlign;
      if (isHorizontal) {
        x = pixel;
        if (textAlign === "inner") {
          if (i === ilen - 1) {
            tickTextAlign = !this.options.reverse ? "right" : "left";
          } else if (i === 0) {
            tickTextAlign = !this.options.reverse ? "left" : "right";
          } else {
            tickTextAlign = "center";
          }
        }
        if (position === "top") {
          if (crossAlign === "near" || rotation !== 0) {
            textOffset = -lineCount * lineHeight + lineHeight / 2;
          } else if (crossAlign === "center") {
            textOffset = -labelSizes.highest.height / 2 - halfCount * lineHeight + lineHeight;
          } else {
            textOffset = -labelSizes.highest.height + lineHeight / 2;
          }
        } else {
          if (crossAlign === "near" || rotation !== 0) {
            textOffset = lineHeight / 2;
          } else if (crossAlign === "center") {
            textOffset = labelSizes.highest.height / 2 - halfCount * lineHeight;
          } else {
            textOffset = labelSizes.highest.height - lineCount * lineHeight;
          }
        }
        if (mirror) {
          textOffset *= -1;
        }
        if (rotation !== 0 && !optsAtIndex.showLabelBackdrop) {
          x += lineHeight / 2 * Math.sin(rotation);
        }
      } else {
        y = pixel;
        textOffset = (1 - lineCount) * lineHeight / 2;
      }
      let backdrop;
      if (optsAtIndex.showLabelBackdrop) {
        const labelPadding = toPadding(optsAtIndex.backdropPadding);
        const height = labelSizes.heights[i];
        const width = labelSizes.widths[i];
        let top = textOffset - labelPadding.top;
        let left = 0 - labelPadding.left;
        switch (textBaseline) {
          case "middle":
            top -= height / 2;
            break;
          case "bottom":
            top -= height;
            break;
        }
        switch (textAlign) {
          case "center":
            left -= width / 2;
            break;
          case "right":
            left -= width;
            break;
          case "inner":
            if (i === ilen - 1) {
              left -= width;
            } else if (i > 0) {
              left -= width / 2;
            }
            break;
        }
        backdrop = {
          left,
          top,
          width: width + labelPadding.width,
          height: height + labelPadding.height,
          color: optsAtIndex.backdropColor
        };
      }
      items.push({
        label,
        font,
        textOffset,
        options: {
          rotation,
          color: color2,
          strokeColor,
          strokeWidth,
          textAlign: tickTextAlign,
          textBaseline,
          translation: [x, y],
          backdrop
        }
      });
    }
    return items;
  }
  _getXAxisLabelAlignment() {
    const {
      position,
      ticks
    } = this.options;
    const rotation = -toRadians(this.labelRotation);
    if (rotation) {
      return position === "top" ? "left" : "right";
    }
    let align = "center";
    if (ticks.align === "start") {
      align = "left";
    } else if (ticks.align === "end") {
      align = "right";
    } else if (ticks.align === "inner") {
      align = "inner";
    }
    return align;
  }
  _getYAxisLabelAlignment(tl) {
    const {
      position,
      ticks: {
        crossAlign,
        mirror,
        padding
      }
    } = this.options;
    const labelSizes = this._getLabelSizes();
    const tickAndPadding = tl + padding;
    const widest = labelSizes.widest.width;
    let textAlign;
    let x;
    if (position === "left") {
      if (mirror) {
        x = this.right + padding;
        if (crossAlign === "near") {
          textAlign = "left";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x += widest / 2;
        } else {
          textAlign = "right";
          x += widest;
        }
      } else {
        x = this.right - tickAndPadding;
        if (crossAlign === "near") {
          textAlign = "right";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x -= widest / 2;
        } else {
          textAlign = "left";
          x = this.left;
        }
      }
    } else if (position === "right") {
      if (mirror) {
        x = this.left + padding;
        if (crossAlign === "near") {
          textAlign = "right";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x -= widest / 2;
        } else {
          textAlign = "left";
          x -= widest;
        }
      } else {
        x = this.left + tickAndPadding;
        if (crossAlign === "near") {
          textAlign = "left";
        } else if (crossAlign === "center") {
          textAlign = "center";
          x += widest / 2;
        } else {
          textAlign = "right";
          x = this.right;
        }
      }
    } else {
      textAlign = "right";
    }
    return {
      textAlign,
      x
    };
  }
  _computeLabelArea() {
    if (this.options.ticks.mirror) {
      return;
    }
    const chart = this.chart;
    const position = this.options.position;
    if (position === "left" || position === "right") {
      return {
        top: 0,
        left: this.left,
        bottom: chart.height,
        right: this.right
      };
    }
    if (position === "top" || position === "bottom") {
      return {
        top: this.top,
        left: 0,
        bottom: this.bottom,
        right: chart.width
      };
    }
  }
  drawBackground() {
    const {
      ctx,
      options: {
        backgroundColor
      },
      left,
      top,
      width,
      height
    } = this;
    if (backgroundColor) {
      ctx.save();
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(left, top, width, height);
      ctx.restore();
    }
  }
  getLineWidthForValue(value) {
    const grid = this.options.grid;
    if (!this._isVisible() || !grid.display) {
      return 0;
    }
    const ticks = this.ticks;
    const index2 = ticks.findIndex((t) => t.value === value);
    if (index2 >= 0) {
      const opts = grid.setContext(this.getContext(index2));
      return opts.lineWidth;
    }
    return 0;
  }
  drawGrid(chartArea) {
    const grid = this.options.grid;
    const ctx = this.ctx;
    const items = this._gridLineItems || (this._gridLineItems = this._computeGridLineItems(chartArea));
    let i, ilen;
    const drawLine = (p1, p2, style) => {
      if (!style.width || !style.color) {
        return;
      }
      ctx.save();
      ctx.lineWidth = style.width;
      ctx.strokeStyle = style.color;
      ctx.setLineDash(style.borderDash || []);
      ctx.lineDashOffset = style.borderDashOffset;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.restore();
    };
    if (grid.display) {
      for (i = 0, ilen = items.length; i < ilen; ++i) {
        const item = items[i];
        if (grid.drawOnChartArea) {
          drawLine({
            x: item.x1,
            y: item.y1
          }, {
            x: item.x2,
            y: item.y2
          }, item);
        }
        if (grid.drawTicks) {
          drawLine({
            x: item.tx1,
            y: item.ty1
          }, {
            x: item.tx2,
            y: item.ty2
          }, {
            color: item.tickColor,
            width: item.tickWidth,
            borderDash: item.tickBorderDash,
            borderDashOffset: item.tickBorderDashOffset
          });
        }
      }
    }
  }
  drawBorder() {
    const {
      chart,
      ctx,
      options: {
        border,
        grid
      }
    } = this;
    const borderOpts = border.setContext(this.getContext());
    const axisWidth = border.display ? borderOpts.width : 0;
    if (!axisWidth) {
      return;
    }
    const lastLineWidth = grid.setContext(this.getContext(0)).lineWidth;
    const borderValue = this._borderValue;
    let x1, x2, y1, y2;
    if (this.isHorizontal()) {
      x1 = _alignPixel(chart, this.left, axisWidth) - axisWidth / 2;
      x2 = _alignPixel(chart, this.right, lastLineWidth) + lastLineWidth / 2;
      y1 = y2 = borderValue;
    } else {
      y1 = _alignPixel(chart, this.top, axisWidth) - axisWidth / 2;
      y2 = _alignPixel(chart, this.bottom, lastLineWidth) + lastLineWidth / 2;
      x1 = x2 = borderValue;
    }
    ctx.save();
    ctx.lineWidth = borderOpts.width;
    ctx.strokeStyle = borderOpts.color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  drawLabels(chartArea) {
    const optionTicks = this.options.ticks;
    if (!optionTicks.display) {
      return;
    }
    const ctx = this.ctx;
    const area = this._computeLabelArea();
    if (area) {
      clipArea(ctx, area);
    }
    const items = this.getLabelItems(chartArea);
    for (const item of items) {
      const renderTextOptions = item.options;
      const tickFont = item.font;
      const label = item.label;
      const y = item.textOffset;
      renderText(ctx, label, 0, y, tickFont, renderTextOptions);
    }
    if (area) {
      unclipArea(ctx);
    }
  }
  drawTitle() {
    const {
      ctx,
      options: {
        position,
        title,
        reverse
      }
    } = this;
    if (!title.display) {
      return;
    }
    const font = toFont(title.font);
    const padding = toPadding(title.padding);
    const align = title.align;
    let offset = font.lineHeight / 2;
    if (position === "bottom" || position === "center" || isObject(position)) {
      offset += padding.bottom;
      if (isArray(title.text)) {
        offset += font.lineHeight * (title.text.length - 1);
      }
    } else {
      offset += padding.top;
    }
    const {
      titleX,
      titleY,
      maxWidth,
      rotation
    } = titleArgs(this, offset, position, align);
    renderText(ctx, title.text, 0, 0, font, {
      color: title.color,
      maxWidth,
      rotation,
      textAlign: titleAlign(align, position, reverse),
      textBaseline: "middle",
      translation: [titleX, titleY]
    });
  }
  draw(chartArea) {
    if (!this._isVisible()) {
      return;
    }
    this.drawBackground();
    this.drawGrid(chartArea);
    this.drawBorder();
    this.drawTitle();
    this.drawLabels(chartArea);
  }
  _layers() {
    const opts = this.options;
    const tz = opts.ticks && opts.ticks.z || 0;
    const gz = valueOrDefault(opts.grid && opts.grid.z, -1);
    const bz = valueOrDefault(opts.border && opts.border.z, 0);
    if (!this._isVisible() || this.draw !== _Scale.prototype.draw) {
      return [{
        z: tz,
        draw: (chartArea) => {
          this.draw(chartArea);
        }
      }];
    }
    return [{
      z: gz,
      draw: (chartArea) => {
        this.drawBackground();
        this.drawGrid(chartArea);
        this.drawTitle();
      }
    }, {
      z: bz,
      draw: () => {
        this.drawBorder();
      }
    }, {
      z: tz,
      draw: (chartArea) => {
        this.drawLabels(chartArea);
      }
    }];
  }
  getMatchingVisibleMetas(type) {
    const metas = this.chart.getSortedVisibleDatasetMetas();
    const axisID = this.axis + "AxisID";
    const result = [];
    let i, ilen;
    for (i = 0, ilen = metas.length; i < ilen; ++i) {
      const meta = metas[i];
      if (meta[axisID] === this.id && (!type || meta.type === type)) {
        result.push(meta);
      }
    }
    return result;
  }
  _resolveTickFontOptions(index2) {
    const opts = this.options.ticks.setContext(this.getContext(index2));
    return toFont(opts.font);
  }
  _maxDigits() {
    const fontSize = this._resolveTickFontOptions(0).lineHeight;
    return (this.isHorizontal() ? this.width : this.height) / fontSize;
  }
};
var TypedRegistry = class {
  constructor(type, scope, override) {
    this.type = type;
    this.scope = scope;
    this.override = override;
    this.items = /* @__PURE__ */ Object.create(null);
  }
  isForType(type) {
    return Object.prototype.isPrototypeOf.call(this.type.prototype, type.prototype);
  }
  register(item) {
    const proto = Object.getPrototypeOf(item);
    let parentScope;
    if (isIChartComponent(proto)) {
      parentScope = this.register(proto);
    }
    const items = this.items;
    const id = item.id;
    const scope = this.scope + "." + id;
    if (!id) {
      throw new Error("class does not have id: " + item);
    }
    if (id in items) {
      return scope;
    }
    items[id] = item;
    registerDefaults(item, scope, parentScope);
    if (this.override) {
      defaults.override(item.id, item.overrides);
    }
    return scope;
  }
  get(id) {
    return this.items[id];
  }
  unregister(item) {
    const items = this.items;
    const id = item.id;
    const scope = this.scope;
    if (id in items) {
      delete items[id];
    }
    if (scope && id in defaults[scope]) {
      delete defaults[scope][id];
      if (this.override) {
        delete overrides[id];
      }
    }
  }
};
function registerDefaults(item, scope, parentScope) {
  const itemDefaults = merge(/* @__PURE__ */ Object.create(null), [parentScope ? defaults.get(parentScope) : {}, defaults.get(scope), item.defaults]);
  defaults.set(scope, itemDefaults);
  if (item.defaultRoutes) {
    routeDefaults(scope, item.defaultRoutes);
  }
  if (item.descriptors) {
    defaults.describe(scope, item.descriptors);
  }
}
function routeDefaults(scope, routes2) {
  Object.keys(routes2).forEach((property) => {
    const propertyParts = property.split(".");
    const sourceName = propertyParts.pop();
    const sourceScope = [scope].concat(propertyParts).join(".");
    const parts = routes2[property].split(".");
    const targetName = parts.pop();
    const targetScope = parts.join(".");
    defaults.route(sourceScope, sourceName, targetScope, targetName);
  });
}
function isIChartComponent(proto) {
  return "id" in proto && "defaults" in proto;
}
var Registry = class {
  constructor() {
    this.controllers = new TypedRegistry(DatasetController, "datasets", true);
    this.elements = new TypedRegistry(Element, "elements");
    this.plugins = new TypedRegistry(Object, "plugins");
    this.scales = new TypedRegistry(Scale, "scales");
    this._typedRegistries = [this.controllers, this.scales, this.elements];
  }
  add(...args) {
    this._each("register", args);
  }
  remove(...args) {
    this._each("unregister", args);
  }
  addControllers(...args) {
    this._each("register", args, this.controllers);
  }
  addElements(...args) {
    this._each("register", args, this.elements);
  }
  addPlugins(...args) {
    this._each("register", args, this.plugins);
  }
  addScales(...args) {
    this._each("register", args, this.scales);
  }
  getController(id) {
    return this._get(id, this.controllers, "controller");
  }
  getElement(id) {
    return this._get(id, this.elements, "element");
  }
  getPlugin(id) {
    return this._get(id, this.plugins, "plugin");
  }
  getScale(id) {
    return this._get(id, this.scales, "scale");
  }
  removeControllers(...args) {
    this._each("unregister", args, this.controllers);
  }
  removeElements(...args) {
    this._each("unregister", args, this.elements);
  }
  removePlugins(...args) {
    this._each("unregister", args, this.plugins);
  }
  removeScales(...args) {
    this._each("unregister", args, this.scales);
  }
  _each(method, args, typedRegistry) {
    [...args].forEach((arg) => {
      const reg = typedRegistry || this._getRegistryForType(arg);
      if (typedRegistry || reg.isForType(arg) || reg === this.plugins && arg.id) {
        this._exec(method, reg, arg);
      } else {
        each(arg, (item) => {
          const itemReg = typedRegistry || this._getRegistryForType(item);
          this._exec(method, itemReg, item);
        });
      }
    });
  }
  _exec(method, registry2, component) {
    const camelMethod = _capitalize(method);
    callback(component["before" + camelMethod], [], component);
    registry2[method](component);
    callback(component["after" + camelMethod], [], component);
  }
  _getRegistryForType(type) {
    for (let i = 0; i < this._typedRegistries.length; i++) {
      const reg = this._typedRegistries[i];
      if (reg.isForType(type)) {
        return reg;
      }
    }
    return this.plugins;
  }
  _get(id, typedRegistry, type) {
    const item = typedRegistry.get(id);
    if (item === void 0) {
      throw new Error('"' + id + '" is not a registered ' + type + ".");
    }
    return item;
  }
};
var registry = /* @__PURE__ */ new Registry();
var PluginService = class {
  constructor() {
    this._init = [];
  }
  notify(chart, hook, args, filter) {
    if (hook === "beforeInit") {
      this._init = this._createDescriptors(chart, true);
      this._notify(this._init, chart, "install");
    }
    const descriptors2 = filter ? this._descriptors(chart).filter(filter) : this._descriptors(chart);
    const result = this._notify(descriptors2, chart, hook, args);
    if (hook === "afterDestroy") {
      this._notify(descriptors2, chart, "stop");
      this._notify(this._init, chart, "uninstall");
    }
    return result;
  }
  _notify(descriptors2, chart, hook, args) {
    args = args || {};
    for (const descriptor of descriptors2) {
      const plugin = descriptor.plugin;
      const method = plugin[hook];
      const params = [chart, args, descriptor.options];
      if (callback(method, params, plugin) === false && args.cancelable) {
        return false;
      }
    }
    return true;
  }
  invalidate() {
    if (!isNullOrUndef(this._cache)) {
      this._oldCache = this._cache;
      this._cache = void 0;
    }
  }
  _descriptors(chart) {
    if (this._cache) {
      return this._cache;
    }
    const descriptors2 = this._cache = this._createDescriptors(chart);
    this._notifyStateChanges(chart);
    return descriptors2;
  }
  _createDescriptors(chart, all) {
    const config = chart && chart.config;
    const options = valueOrDefault(config.options && config.options.plugins, {});
    const plugins2 = allPlugins(config);
    return options === false && !all ? [] : createDescriptors(chart, plugins2, options, all);
  }
  _notifyStateChanges(chart) {
    const previousDescriptors = this._oldCache || [];
    const descriptors2 = this._cache;
    const diff = (a, b) => a.filter((x) => !b.some((y) => x.plugin.id === y.plugin.id));
    this._notify(diff(previousDescriptors, descriptors2), chart, "stop");
    this._notify(diff(descriptors2, previousDescriptors), chart, "start");
  }
};
function allPlugins(config) {
  const localIds = {};
  const plugins2 = [];
  const keys = Object.keys(registry.plugins.items);
  for (let i = 0; i < keys.length; i++) {
    plugins2.push(registry.getPlugin(keys[i]));
  }
  const local = config.plugins || [];
  for (let i = 0; i < local.length; i++) {
    const plugin = local[i];
    if (plugins2.indexOf(plugin) === -1) {
      plugins2.push(plugin);
      localIds[plugin.id] = true;
    }
  }
  return {
    plugins: plugins2,
    localIds
  };
}
function getOpts(options, all) {
  if (!all && options === false) {
    return null;
  }
  if (options === true) {
    return {};
  }
  return options;
}
function createDescriptors(chart, {
  plugins: plugins2,
  localIds
}, options, all) {
  const result = [];
  const context = chart.getContext();
  for (const plugin of plugins2) {
    const id = plugin.id;
    const opts = getOpts(options[id], all);
    if (opts === null) {
      continue;
    }
    result.push({
      plugin,
      options: pluginOpts(chart.config, {
        plugin,
        local: localIds[id]
      }, opts, context)
    });
  }
  return result;
}
function pluginOpts(config, {
  plugin,
  local
}, opts, context) {
  const keys = config.pluginScopeKeys(plugin);
  const scopes = config.getOptionScopes(opts, keys);
  if (local && plugin.defaults) {
    scopes.push(plugin.defaults);
  }
  return config.createResolver(scopes, context, [""], {
    scriptable: false,
    indexable: false,
    allKeys: true
  });
}
function getIndexAxis(type, options) {
  const datasetDefaults = defaults.datasets[type] || {};
  const datasetOptions = (options.datasets || {})[type] || {};
  return datasetOptions.indexAxis || options.indexAxis || datasetDefaults.indexAxis || "x";
}
function getAxisFromDefaultScaleID(id, indexAxis) {
  let axis = id;
  if (id === "_index_") {
    axis = indexAxis;
  } else if (id === "_value_") {
    axis = indexAxis === "x" ? "y" : "x";
  }
  return axis;
}
function getDefaultScaleIDFromAxis(axis, indexAxis) {
  return axis === indexAxis ? "_index_" : "_value_";
}
function idMatchesAxis(id) {
  if (id === "x" || id === "y" || id === "r") {
    return id;
  }
}
function axisFromPosition(position) {
  if (position === "top" || position === "bottom") {
    return "x";
  }
  if (position === "left" || position === "right") {
    return "y";
  }
}
function determineAxis(id, ...scaleOptions) {
  if (idMatchesAxis(id)) {
    return id;
  }
  for (const opts of scaleOptions) {
    const axis = opts.axis || axisFromPosition(opts.position) || id.length > 1 && idMatchesAxis(id[0].toLowerCase());
    if (axis) {
      return axis;
    }
  }
  throw new Error(`Cannot determine type of '${id}' axis. Please provide 'axis' or 'position' option.`);
}
function getAxisFromDataset(id, axis, dataset) {
  if (dataset[axis + "AxisID"] === id) {
    return {
      axis
    };
  }
}
function retrieveAxisFromDatasets(id, config) {
  if (config.data && config.data.datasets) {
    const boundDs = config.data.datasets.filter((d) => d.xAxisID === id || d.yAxisID === id);
    if (boundDs.length) {
      return getAxisFromDataset(id, "x", boundDs[0]) || getAxisFromDataset(id, "y", boundDs[0]);
    }
  }
  return {};
}
function mergeScaleConfig(config, options) {
  const chartDefaults = overrides[config.type] || {
    scales: {}
  };
  const configScales = options.scales || {};
  const chartIndexAxis = getIndexAxis(config.type, options);
  const scales2 = /* @__PURE__ */ Object.create(null);
  Object.keys(configScales).forEach((id) => {
    const scaleConf = configScales[id];
    if (!isObject(scaleConf)) {
      return console.error(`Invalid scale configuration for scale: ${id}`);
    }
    if (scaleConf._proxy) {
      return console.warn(`Ignoring resolver passed as options for scale: ${id}`);
    }
    const axis = determineAxis(id, scaleConf, retrieveAxisFromDatasets(id, config), defaults.scales[scaleConf.type]);
    const defaultId = getDefaultScaleIDFromAxis(axis, chartIndexAxis);
    const defaultScaleOptions = chartDefaults.scales || {};
    scales2[id] = mergeIf(/* @__PURE__ */ Object.create(null), [{
      axis
    }, scaleConf, defaultScaleOptions[axis], defaultScaleOptions[defaultId]]);
  });
  config.data.datasets.forEach((dataset) => {
    const type = dataset.type || config.type;
    const indexAxis = dataset.indexAxis || getIndexAxis(type, options);
    const datasetDefaults = overrides[type] || {};
    const defaultScaleOptions = datasetDefaults.scales || {};
    Object.keys(defaultScaleOptions).forEach((defaultID) => {
      const axis = getAxisFromDefaultScaleID(defaultID, indexAxis);
      const id = dataset[axis + "AxisID"] || axis;
      scales2[id] = scales2[id] || /* @__PURE__ */ Object.create(null);
      mergeIf(scales2[id], [{
        axis
      }, configScales[id], defaultScaleOptions[defaultID]]);
    });
  });
  Object.keys(scales2).forEach((key) => {
    const scale = scales2[key];
    mergeIf(scale, [defaults.scales[scale.type], defaults.scale]);
  });
  return scales2;
}
function initOptions(config) {
  const options = config.options || (config.options = {});
  options.plugins = valueOrDefault(options.plugins, {});
  options.scales = mergeScaleConfig(config, options);
}
function initData(data) {
  data = data || {};
  data.datasets = data.datasets || [];
  data.labels = data.labels || [];
  return data;
}
function initConfig(config) {
  config = config || {};
  config.data = initData(config.data);
  initOptions(config);
  return config;
}
var keyCache = /* @__PURE__ */ new Map();
var keysCached = /* @__PURE__ */ new Set();
function cachedKeys(cacheKey, generate) {
  let keys = keyCache.get(cacheKey);
  if (!keys) {
    keys = generate();
    keyCache.set(cacheKey, keys);
    keysCached.add(keys);
  }
  return keys;
}
var addIfFound = (set2, obj, key) => {
  const opts = resolveObjectKey(obj, key);
  if (opts !== void 0) {
    set2.add(opts);
  }
};
var Config = class {
  constructor(config) {
    this._config = initConfig(config);
    this._scopeCache = /* @__PURE__ */ new Map();
    this._resolverCache = /* @__PURE__ */ new Map();
  }
  get platform() {
    return this._config.platform;
  }
  get type() {
    return this._config.type;
  }
  set type(type) {
    this._config.type = type;
  }
  get data() {
    return this._config.data;
  }
  set data(data) {
    this._config.data = initData(data);
  }
  get options() {
    return this._config.options;
  }
  set options(options) {
    this._config.options = options;
  }
  get plugins() {
    return this._config.plugins;
  }
  update() {
    const config = this._config;
    this.clearCache();
    initOptions(config);
  }
  clearCache() {
    this._scopeCache.clear();
    this._resolverCache.clear();
  }
  datasetScopeKeys(datasetType) {
    return cachedKeys(datasetType, () => [[`datasets.${datasetType}`, ""]]);
  }
  datasetAnimationScopeKeys(datasetType, transition) {
    return cachedKeys(`${datasetType}.transition.${transition}`, () => [[`datasets.${datasetType}.transitions.${transition}`, `transitions.${transition}`], [`datasets.${datasetType}`, ""]]);
  }
  datasetElementScopeKeys(datasetType, elementType) {
    return cachedKeys(`${datasetType}-${elementType}`, () => [[`datasets.${datasetType}.elements.${elementType}`, `datasets.${datasetType}`, `elements.${elementType}`, ""]]);
  }
  pluginScopeKeys(plugin) {
    const id = plugin.id;
    const type = this.type;
    return cachedKeys(`${type}-plugin-${id}`, () => [[`plugins.${id}`, ...plugin.additionalOptionScopes || []]]);
  }
  _cachedScopes(mainScope, resetCache) {
    const _scopeCache = this._scopeCache;
    let cache = _scopeCache.get(mainScope);
    if (!cache || resetCache) {
      cache = /* @__PURE__ */ new Map();
      _scopeCache.set(mainScope, cache);
    }
    return cache;
  }
  getOptionScopes(mainScope, keyLists, resetCache) {
    const {
      options,
      type
    } = this;
    const cache = this._cachedScopes(mainScope, resetCache);
    const cached = cache.get(keyLists);
    if (cached) {
      return cached;
    }
    const scopes = /* @__PURE__ */ new Set();
    keyLists.forEach((keys) => {
      if (mainScope) {
        scopes.add(mainScope);
        keys.forEach((key) => addIfFound(scopes, mainScope, key));
      }
      keys.forEach((key) => addIfFound(scopes, options, key));
      keys.forEach((key) => addIfFound(scopes, overrides[type] || {}, key));
      keys.forEach((key) => addIfFound(scopes, defaults, key));
      keys.forEach((key) => addIfFound(scopes, descriptors, key));
    });
    const array = Array.from(scopes);
    if (array.length === 0) {
      array.push(/* @__PURE__ */ Object.create(null));
    }
    if (keysCached.has(keyLists)) {
      cache.set(keyLists, array);
    }
    return array;
  }
  chartOptionScopes() {
    const {
      options,
      type
    } = this;
    return [options, overrides[type] || {}, defaults.datasets[type] || {}, {
      type
    }, defaults, descriptors];
  }
  resolveNamedOptions(scopes, names2, context, prefixes = [""]) {
    const result = {
      $shared: true
    };
    const {
      resolver,
      subPrefixes
    } = getResolver(this._resolverCache, scopes, prefixes);
    let options = resolver;
    if (needContext(resolver, names2)) {
      result.$shared = false;
      context = isFunction(context) ? context() : context;
      const subResolver = this.createResolver(scopes, context, subPrefixes);
      options = _attachContext(resolver, context, subResolver);
    }
    for (const prop of names2) {
      result[prop] = options[prop];
    }
    return result;
  }
  createResolver(scopes, context, prefixes = [""], descriptorDefaults) {
    const {
      resolver
    } = getResolver(this._resolverCache, scopes, prefixes);
    return isObject(context) ? _attachContext(resolver, context, void 0, descriptorDefaults) : resolver;
  }
};
function getResolver(resolverCache, scopes, prefixes) {
  let cache = resolverCache.get(scopes);
  if (!cache) {
    cache = /* @__PURE__ */ new Map();
    resolverCache.set(scopes, cache);
  }
  const cacheKey = prefixes.join();
  let cached = cache.get(cacheKey);
  if (!cached) {
    const resolver = _createResolver(scopes, prefixes);
    cached = {
      resolver,
      subPrefixes: prefixes.filter((p) => !p.toLowerCase().includes("hover"))
    };
    cache.set(cacheKey, cached);
  }
  return cached;
}
var hasFunction = (value) => isObject(value) && Object.getOwnPropertyNames(value).some((key) => isFunction(value[key]));
function needContext(proxy, names2) {
  const {
    isScriptable,
    isIndexable
  } = _descriptors(proxy);
  for (const prop of names2) {
    const scriptable = isScriptable(prop);
    const indexable = isIndexable(prop);
    const value = (indexable || scriptable) && proxy[prop];
    if (scriptable && (isFunction(value) || hasFunction(value)) || indexable && isArray(value)) {
      return true;
    }
  }
  return false;
}
var version = "4.4.9";
var KNOWN_POSITIONS = ["top", "bottom", "left", "right", "chartArea"];
function positionIsHorizontal(position, axis) {
  return position === "top" || position === "bottom" || KNOWN_POSITIONS.indexOf(position) === -1 && axis === "x";
}
function compare2Level(l1, l2) {
  return function(a, b) {
    return a[l1] === b[l1] ? a[l2] - b[l2] : a[l1] - b[l1];
  };
}
function onAnimationsComplete(context) {
  const chart = context.chart;
  const animationOptions = chart.options.animation;
  chart.notifyPlugins("afterRender");
  callback(animationOptions && animationOptions.onComplete, [context], chart);
}
function onAnimationProgress(context) {
  const chart = context.chart;
  const animationOptions = chart.options.animation;
  callback(animationOptions && animationOptions.onProgress, [context], chart);
}
function getCanvas(item) {
  if (_isDomSupported() && typeof item === "string") {
    item = document.getElementById(item);
  } else if (item && item.length) {
    item = item[0];
  }
  if (item && item.canvas) {
    item = item.canvas;
  }
  return item;
}
var instances = {};
var getChart = (key) => {
  const canvas = getCanvas(key);
  return Object.values(instances).filter((c) => c.canvas === canvas).pop();
};
function moveNumericKeys(obj, start, move) {
  const keys = Object.keys(obj);
  for (const key of keys) {
    const intKey = +key;
    if (intKey >= start) {
      const value = obj[key];
      delete obj[key];
      if (move > 0 || intKey > start) {
        obj[intKey + move] = value;
      }
    }
  }
}
function determineLastEvent(e, lastEvent, inChartArea, isClick) {
  if (!inChartArea || e.type === "mouseout") {
    return null;
  }
  if (isClick) {
    return lastEvent;
  }
  return e;
}
var Chart = class {
  static defaults = defaults;
  static instances = instances;
  static overrides = overrides;
  static registry = registry;
  static version = version;
  static getChart = getChart;
  static register(...items) {
    registry.add(...items);
    invalidatePlugins();
  }
  static unregister(...items) {
    registry.remove(...items);
    invalidatePlugins();
  }
  constructor(item, userConfig) {
    const config = this.config = new Config(userConfig);
    const initialCanvas = getCanvas(item);
    const existingChart = getChart(initialCanvas);
    if (existingChart) {
      throw new Error("Canvas is already in use. Chart with ID '" + existingChart.id + "' must be destroyed before the canvas with ID '" + existingChart.canvas.id + "' can be reused.");
    }
    const options = config.createResolver(config.chartOptionScopes(), this.getContext());
    this.platform = new (config.platform || _detectPlatform(initialCanvas))();
    this.platform.updateConfig(config);
    const context = this.platform.acquireContext(initialCanvas, options.aspectRatio);
    const canvas = context && context.canvas;
    const height = canvas && canvas.height;
    const width = canvas && canvas.width;
    this.id = uid();
    this.ctx = context;
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    this._options = options;
    this._aspectRatio = this.aspectRatio;
    this._layers = [];
    this._metasets = [];
    this._stacks = void 0;
    this.boxes = [];
    this.currentDevicePixelRatio = void 0;
    this.chartArea = void 0;
    this._active = [];
    this._lastEvent = void 0;
    this._listeners = {};
    this._responsiveListeners = void 0;
    this._sortedMetasets = [];
    this.scales = {};
    this._plugins = new PluginService();
    this.$proxies = {};
    this._hiddenIndices = {};
    this.attached = false;
    this._animationsDisabled = void 0;
    this.$context = void 0;
    this._doResize = debounce((mode) => this.update(mode), options.resizeDelay || 0);
    this._dataChanges = [];
    instances[this.id] = this;
    if (!context || !canvas) {
      console.error("Failed to create chart: can't acquire context from the given item");
      return;
    }
    animator.listen(this, "complete", onAnimationsComplete);
    animator.listen(this, "progress", onAnimationProgress);
    this._initialize();
    if (this.attached) {
      this.update();
    }
  }
  get aspectRatio() {
    const {
      options: {
        aspectRatio,
        maintainAspectRatio
      },
      width,
      height,
      _aspectRatio
    } = this;
    if (!isNullOrUndef(aspectRatio)) {
      return aspectRatio;
    }
    if (maintainAspectRatio && _aspectRatio) {
      return _aspectRatio;
    }
    return height ? width / height : null;
  }
  get data() {
    return this.config.data;
  }
  set data(data) {
    this.config.data = data;
  }
  get options() {
    return this._options;
  }
  set options(options) {
    this.config.options = options;
  }
  get registry() {
    return registry;
  }
  _initialize() {
    this.notifyPlugins("beforeInit");
    if (this.options.responsive) {
      this.resize();
    } else {
      retinaScale(this, this.options.devicePixelRatio);
    }
    this.bindEvents();
    this.notifyPlugins("afterInit");
    return this;
  }
  clear() {
    clearCanvas(this.canvas, this.ctx);
    return this;
  }
  stop() {
    animator.stop(this);
    return this;
  }
  resize(width, height) {
    if (!animator.running(this)) {
      this._resize(width, height);
    } else {
      this._resizeBeforeDraw = {
        width,
        height
      };
    }
  }
  _resize(width, height) {
    const options = this.options;
    const canvas = this.canvas;
    const aspectRatio = options.maintainAspectRatio && this.aspectRatio;
    const newSize = this.platform.getMaximumSize(canvas, width, height, aspectRatio);
    const newRatio = options.devicePixelRatio || this.platform.getDevicePixelRatio();
    const mode = this.width ? "resize" : "attach";
    this.width = newSize.width;
    this.height = newSize.height;
    this._aspectRatio = this.aspectRatio;
    if (!retinaScale(this, newRatio, true)) {
      return;
    }
    this.notifyPlugins("resize", {
      size: newSize
    });
    callback(options.onResize, [this, newSize], this);
    if (this.attached) {
      if (this._doResize(mode)) {
        this.render();
      }
    }
  }
  ensureScalesHaveIDs() {
    const options = this.options;
    const scalesOptions = options.scales || {};
    each(scalesOptions, (axisOptions, axisID) => {
      axisOptions.id = axisID;
    });
  }
  buildOrUpdateScales() {
    const options = this.options;
    const scaleOpts = options.scales;
    const scales2 = this.scales;
    const updated = Object.keys(scales2).reduce((obj, id) => {
      obj[id] = false;
      return obj;
    }, {});
    let items = [];
    if (scaleOpts) {
      items = items.concat(Object.keys(scaleOpts).map((id) => {
        const scaleOptions = scaleOpts[id];
        const axis = determineAxis(id, scaleOptions);
        const isRadial = axis === "r";
        const isHorizontal = axis === "x";
        return {
          options: scaleOptions,
          dposition: isRadial ? "chartArea" : isHorizontal ? "bottom" : "left",
          dtype: isRadial ? "radialLinear" : isHorizontal ? "category" : "linear"
        };
      }));
    }
    each(items, (item) => {
      const scaleOptions = item.options;
      const id = scaleOptions.id;
      const axis = determineAxis(id, scaleOptions);
      const scaleType = valueOrDefault(scaleOptions.type, item.dtype);
      if (scaleOptions.position === void 0 || positionIsHorizontal(scaleOptions.position, axis) !== positionIsHorizontal(item.dposition)) {
        scaleOptions.position = item.dposition;
      }
      updated[id] = true;
      let scale = null;
      if (id in scales2 && scales2[id].type === scaleType) {
        scale = scales2[id];
      } else {
        const scaleClass = registry.getScale(scaleType);
        scale = new scaleClass({
          id,
          type: scaleType,
          ctx: this.ctx,
          chart: this
        });
        scales2[scale.id] = scale;
      }
      scale.init(scaleOptions, options);
    });
    each(updated, (hasUpdated, id) => {
      if (!hasUpdated) {
        delete scales2[id];
      }
    });
    each(scales2, (scale) => {
      layouts.configure(this, scale, scale.options);
      layouts.addBox(this, scale);
    });
  }
  _updateMetasets() {
    const metasets = this._metasets;
    const numData = this.data.datasets.length;
    const numMeta = metasets.length;
    metasets.sort((a, b) => a.index - b.index);
    if (numMeta > numData) {
      for (let i = numData; i < numMeta; ++i) {
        this._destroyDatasetMeta(i);
      }
      metasets.splice(numData, numMeta - numData);
    }
    this._sortedMetasets = metasets.slice(0).sort(compare2Level("order", "index"));
  }
  _removeUnreferencedMetasets() {
    const {
      _metasets: metasets,
      data: {
        datasets
      }
    } = this;
    if (metasets.length > datasets.length) {
      delete this._stacks;
    }
    metasets.forEach((meta, index2) => {
      if (datasets.filter((x) => x === meta._dataset).length === 0) {
        this._destroyDatasetMeta(index2);
      }
    });
  }
  buildOrUpdateControllers() {
    const newControllers = [];
    const datasets = this.data.datasets;
    let i, ilen;
    this._removeUnreferencedMetasets();
    for (i = 0, ilen = datasets.length; i < ilen; i++) {
      const dataset = datasets[i];
      let meta = this.getDatasetMeta(i);
      const type = dataset.type || this.config.type;
      if (meta.type && meta.type !== type) {
        this._destroyDatasetMeta(i);
        meta = this.getDatasetMeta(i);
      }
      meta.type = type;
      meta.indexAxis = dataset.indexAxis || getIndexAxis(type, this.options);
      meta.order = dataset.order || 0;
      meta.index = i;
      meta.label = "" + dataset.label;
      meta.visible = this.isDatasetVisible(i);
      if (meta.controller) {
        meta.controller.updateIndex(i);
        meta.controller.linkScales();
      } else {
        const ControllerClass = registry.getController(type);
        const {
          datasetElementType,
          dataElementType
        } = defaults.datasets[type];
        Object.assign(ControllerClass, {
          dataElementType: registry.getElement(dataElementType),
          datasetElementType: datasetElementType && registry.getElement(datasetElementType)
        });
        meta.controller = new ControllerClass(this, i);
        newControllers.push(meta.controller);
      }
    }
    this._updateMetasets();
    return newControllers;
  }
  _resetElements() {
    each(this.data.datasets, (dataset, datasetIndex) => {
      this.getDatasetMeta(datasetIndex).controller.reset();
    }, this);
  }
  reset() {
    this._resetElements();
    this.notifyPlugins("reset");
  }
  update(mode) {
    const config = this.config;
    config.update();
    const options = this._options = config.createResolver(config.chartOptionScopes(), this.getContext());
    const animsDisabled = this._animationsDisabled = !options.animation;
    this._updateScales();
    this._checkEventBindings();
    this._updateHiddenIndices();
    this._plugins.invalidate();
    if (this.notifyPlugins("beforeUpdate", {
      mode,
      cancelable: true
    }) === false) {
      return;
    }
    const newControllers = this.buildOrUpdateControllers();
    this.notifyPlugins("beforeElementsUpdate");
    let minPadding = 0;
    for (let i = 0, ilen = this.data.datasets.length; i < ilen; i++) {
      const {
        controller
      } = this.getDatasetMeta(i);
      const reset = !animsDisabled && newControllers.indexOf(controller) === -1;
      controller.buildOrUpdateElements(reset);
      minPadding = Math.max(+controller.getMaxOverflow(), minPadding);
    }
    minPadding = this._minPadding = options.layout.autoPadding ? minPadding : 0;
    this._updateLayout(minPadding);
    if (!animsDisabled) {
      each(newControllers, (controller) => {
        controller.reset();
      });
    }
    this._updateDatasets(mode);
    this.notifyPlugins("afterUpdate", {
      mode
    });
    this._layers.sort(compare2Level("z", "_idx"));
    const {
      _active,
      _lastEvent
    } = this;
    if (_lastEvent) {
      this._eventHandler(_lastEvent, true);
    } else if (_active.length) {
      this._updateHoverStyles(_active, _active, true);
    }
    this.render();
  }
  _updateScales() {
    each(this.scales, (scale) => {
      layouts.removeBox(this, scale);
    });
    this.ensureScalesHaveIDs();
    this.buildOrUpdateScales();
  }
  _checkEventBindings() {
    const options = this.options;
    const existingEvents = new Set(Object.keys(this._listeners));
    const newEvents = new Set(options.events);
    if (!setsEqual(existingEvents, newEvents) || !!this._responsiveListeners !== options.responsive) {
      this.unbindEvents();
      this.bindEvents();
    }
  }
  _updateHiddenIndices() {
    const {
      _hiddenIndices
    } = this;
    const changes = this._getUniformDataChanges() || [];
    for (const {
      method,
      start,
      count
    } of changes) {
      const move = method === "_removeElements" ? -count : count;
      moveNumericKeys(_hiddenIndices, start, move);
    }
  }
  _getUniformDataChanges() {
    const _dataChanges = this._dataChanges;
    if (!_dataChanges || !_dataChanges.length) {
      return;
    }
    this._dataChanges = [];
    const datasetCount = this.data.datasets.length;
    const makeSet = (idx) => new Set(_dataChanges.filter((c) => c[0] === idx).map((c, i) => i + "," + c.splice(1).join(",")));
    const changeSet = makeSet(0);
    for (let i = 1; i < datasetCount; i++) {
      if (!setsEqual(changeSet, makeSet(i))) {
        return;
      }
    }
    return Array.from(changeSet).map((c) => c.split(",")).map((a) => ({
      method: a[1],
      start: +a[2],
      count: +a[3]
    }));
  }
  _updateLayout(minPadding) {
    if (this.notifyPlugins("beforeLayout", {
      cancelable: true
    }) === false) {
      return;
    }
    layouts.update(this, this.width, this.height, minPadding);
    const area = this.chartArea;
    const noArea = area.width <= 0 || area.height <= 0;
    this._layers = [];
    each(this.boxes, (box) => {
      if (noArea && box.position === "chartArea") {
        return;
      }
      if (box.configure) {
        box.configure();
      }
      this._layers.push(...box._layers());
    }, this);
    this._layers.forEach((item, index2) => {
      item._idx = index2;
    });
    this.notifyPlugins("afterLayout");
  }
  _updateDatasets(mode) {
    if (this.notifyPlugins("beforeDatasetsUpdate", {
      mode,
      cancelable: true
    }) === false) {
      return;
    }
    for (let i = 0, ilen = this.data.datasets.length; i < ilen; ++i) {
      this.getDatasetMeta(i).controller.configure();
    }
    for (let i = 0, ilen = this.data.datasets.length; i < ilen; ++i) {
      this._updateDataset(i, isFunction(mode) ? mode({
        datasetIndex: i
      }) : mode);
    }
    this.notifyPlugins("afterDatasetsUpdate", {
      mode
    });
  }
  _updateDataset(index2, mode) {
    const meta = this.getDatasetMeta(index2);
    const args = {
      meta,
      index: index2,
      mode,
      cancelable: true
    };
    if (this.notifyPlugins("beforeDatasetUpdate", args) === false) {
      return;
    }
    meta.controller._update(mode);
    args.cancelable = false;
    this.notifyPlugins("afterDatasetUpdate", args);
  }
  render() {
    if (this.notifyPlugins("beforeRender", {
      cancelable: true
    }) === false) {
      return;
    }
    if (animator.has(this)) {
      if (this.attached && !animator.running(this)) {
        animator.start(this);
      }
    } else {
      this.draw();
      onAnimationsComplete({
        chart: this
      });
    }
  }
  draw() {
    let i;
    if (this._resizeBeforeDraw) {
      const {
        width,
        height
      } = this._resizeBeforeDraw;
      this._resizeBeforeDraw = null;
      this._resize(width, height);
    }
    this.clear();
    if (this.width <= 0 || this.height <= 0) {
      return;
    }
    if (this.notifyPlugins("beforeDraw", {
      cancelable: true
    }) === false) {
      return;
    }
    const layers = this._layers;
    for (i = 0; i < layers.length && layers[i].z <= 0; ++i) {
      layers[i].draw(this.chartArea);
    }
    this._drawDatasets();
    for (; i < layers.length; ++i) {
      layers[i].draw(this.chartArea);
    }
    this.notifyPlugins("afterDraw");
  }
  _getSortedDatasetMetas(filterVisible) {
    const metasets = this._sortedMetasets;
    const result = [];
    let i, ilen;
    for (i = 0, ilen = metasets.length; i < ilen; ++i) {
      const meta = metasets[i];
      if (!filterVisible || meta.visible) {
        result.push(meta);
      }
    }
    return result;
  }
  getSortedVisibleDatasetMetas() {
    return this._getSortedDatasetMetas(true);
  }
  _drawDatasets() {
    if (this.notifyPlugins("beforeDatasetsDraw", {
      cancelable: true
    }) === false) {
      return;
    }
    const metasets = this.getSortedVisibleDatasetMetas();
    for (let i = metasets.length - 1; i >= 0; --i) {
      this._drawDataset(metasets[i]);
    }
    this.notifyPlugins("afterDatasetsDraw");
  }
  _drawDataset(meta) {
    const ctx = this.ctx;
    const args = {
      meta,
      index: meta.index,
      cancelable: true
    };
    const clip = getDatasetClipArea(this, meta);
    if (this.notifyPlugins("beforeDatasetDraw", args) === false) {
      return;
    }
    if (clip) {
      clipArea(ctx, clip);
    }
    meta.controller.draw();
    if (clip) {
      unclipArea(ctx);
    }
    args.cancelable = false;
    this.notifyPlugins("afterDatasetDraw", args);
  }
  isPointInArea(point) {
    return _isPointInArea(point, this.chartArea, this._minPadding);
  }
  getElementsAtEventForMode(e, mode, options, useFinalPosition) {
    const method = Interaction.modes[mode];
    if (typeof method === "function") {
      return method(this, e, options, useFinalPosition);
    }
    return [];
  }
  getDatasetMeta(datasetIndex) {
    const dataset = this.data.datasets[datasetIndex];
    const metasets = this._metasets;
    let meta = metasets.filter((x) => x && x._dataset === dataset).pop();
    if (!meta) {
      meta = {
        type: null,
        data: [],
        dataset: null,
        controller: null,
        hidden: null,
        xAxisID: null,
        yAxisID: null,
        order: dataset && dataset.order || 0,
        index: datasetIndex,
        _dataset: dataset,
        _parsed: [],
        _sorted: false
      };
      metasets.push(meta);
    }
    return meta;
  }
  getContext() {
    return this.$context || (this.$context = createContext(null, {
      chart: this,
      type: "chart"
    }));
  }
  getVisibleDatasetCount() {
    return this.getSortedVisibleDatasetMetas().length;
  }
  isDatasetVisible(datasetIndex) {
    const dataset = this.data.datasets[datasetIndex];
    if (!dataset) {
      return false;
    }
    const meta = this.getDatasetMeta(datasetIndex);
    return typeof meta.hidden === "boolean" ? !meta.hidden : !dataset.hidden;
  }
  setDatasetVisibility(datasetIndex, visible) {
    const meta = this.getDatasetMeta(datasetIndex);
    meta.hidden = !visible;
  }
  toggleDataVisibility(index2) {
    this._hiddenIndices[index2] = !this._hiddenIndices[index2];
  }
  getDataVisibility(index2) {
    return !this._hiddenIndices[index2];
  }
  _updateVisibility(datasetIndex, dataIndex, visible) {
    const mode = visible ? "show" : "hide";
    const meta = this.getDatasetMeta(datasetIndex);
    const anims = meta.controller._resolveAnimations(void 0, mode);
    if (defined(dataIndex)) {
      meta.data[dataIndex].hidden = !visible;
      this.update();
    } else {
      this.setDatasetVisibility(datasetIndex, visible);
      anims.update(meta, {
        visible
      });
      this.update((ctx) => ctx.datasetIndex === datasetIndex ? mode : void 0);
    }
  }
  hide(datasetIndex, dataIndex) {
    this._updateVisibility(datasetIndex, dataIndex, false);
  }
  show(datasetIndex, dataIndex) {
    this._updateVisibility(datasetIndex, dataIndex, true);
  }
  _destroyDatasetMeta(datasetIndex) {
    const meta = this._metasets[datasetIndex];
    if (meta && meta.controller) {
      meta.controller._destroy();
    }
    delete this._metasets[datasetIndex];
  }
  _stop() {
    let i, ilen;
    this.stop();
    animator.remove(this);
    for (i = 0, ilen = this.data.datasets.length; i < ilen; ++i) {
      this._destroyDatasetMeta(i);
    }
  }
  destroy() {
    this.notifyPlugins("beforeDestroy");
    const {
      canvas,
      ctx
    } = this;
    this._stop();
    this.config.clearCache();
    if (canvas) {
      this.unbindEvents();
      clearCanvas(canvas, ctx);
      this.platform.releaseContext(ctx);
      this.canvas = null;
      this.ctx = null;
    }
    delete instances[this.id];
    this.notifyPlugins("afterDestroy");
  }
  toBase64Image(...args) {
    return this.canvas.toDataURL(...args);
  }
  bindEvents() {
    this.bindUserEvents();
    if (this.options.responsive) {
      this.bindResponsiveEvents();
    } else {
      this.attached = true;
    }
  }
  bindUserEvents() {
    const listeners = this._listeners;
    const platform = this.platform;
    const _add = (type, listener2) => {
      platform.addEventListener(this, type, listener2);
      listeners[type] = listener2;
    };
    const listener = (e, x, y) => {
      e.offsetX = x;
      e.offsetY = y;
      this._eventHandler(e);
    };
    each(this.options.events, (type) => _add(type, listener));
  }
  bindResponsiveEvents() {
    if (!this._responsiveListeners) {
      this._responsiveListeners = {};
    }
    const listeners = this._responsiveListeners;
    const platform = this.platform;
    const _add = (type, listener2) => {
      platform.addEventListener(this, type, listener2);
      listeners[type] = listener2;
    };
    const _remove = (type, listener2) => {
      if (listeners[type]) {
        platform.removeEventListener(this, type, listener2);
        delete listeners[type];
      }
    };
    const listener = (width, height) => {
      if (this.canvas) {
        this.resize(width, height);
      }
    };
    let detached;
    const attached = () => {
      _remove("attach", attached);
      this.attached = true;
      this.resize();
      _add("resize", listener);
      _add("detach", detached);
    };
    detached = () => {
      this.attached = false;
      _remove("resize", listener);
      this._stop();
      this._resize(0, 0);
      _add("attach", attached);
    };
    if (platform.isAttached(this.canvas)) {
      attached();
    } else {
      detached();
    }
  }
  unbindEvents() {
    each(this._listeners, (listener, type) => {
      this.platform.removeEventListener(this, type, listener);
    });
    this._listeners = {};
    each(this._responsiveListeners, (listener, type) => {
      this.platform.removeEventListener(this, type, listener);
    });
    this._responsiveListeners = void 0;
  }
  updateHoverStyle(items, mode, enabled) {
    const prefix = enabled ? "set" : "remove";
    let meta, item, i, ilen;
    if (mode === "dataset") {
      meta = this.getDatasetMeta(items[0].datasetIndex);
      meta.controller["_" + prefix + "DatasetHoverStyle"]();
    }
    for (i = 0, ilen = items.length; i < ilen; ++i) {
      item = items[i];
      const controller = item && this.getDatasetMeta(item.datasetIndex).controller;
      if (controller) {
        controller[prefix + "HoverStyle"](item.element, item.datasetIndex, item.index);
      }
    }
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(activeElements) {
    const lastActive = this._active || [];
    const active = activeElements.map(({
      datasetIndex,
      index: index2
    }) => {
      const meta = this.getDatasetMeta(datasetIndex);
      if (!meta) {
        throw new Error("No dataset found at index " + datasetIndex);
      }
      return {
        datasetIndex,
        element: meta.data[index2],
        index: index2
      };
    });
    const changed = !_elementsEqual(active, lastActive);
    if (changed) {
      this._active = active;
      this._lastEvent = null;
      this._updateHoverStyles(active, lastActive);
    }
  }
  notifyPlugins(hook, args, filter) {
    return this._plugins.notify(this, hook, args, filter);
  }
  isPluginEnabled(pluginId) {
    return this._plugins._cache.filter((p) => p.plugin.id === pluginId).length === 1;
  }
  _updateHoverStyles(active, lastActive, replay) {
    const hoverOptions = this.options.hover;
    const diff = (a, b) => a.filter((x) => !b.some((y) => x.datasetIndex === y.datasetIndex && x.index === y.index));
    const deactivated = diff(lastActive, active);
    const activated = replay ? active : diff(active, lastActive);
    if (deactivated.length) {
      this.updateHoverStyle(deactivated, hoverOptions.mode, false);
    }
    if (activated.length && hoverOptions.mode) {
      this.updateHoverStyle(activated, hoverOptions.mode, true);
    }
  }
  _eventHandler(e, replay) {
    const args = {
      event: e,
      replay,
      cancelable: true,
      inChartArea: this.isPointInArea(e)
    };
    const eventFilter = (plugin) => (plugin.options.events || this.options.events).includes(e.native.type);
    if (this.notifyPlugins("beforeEvent", args, eventFilter) === false) {
      return;
    }
    const changed = this._handleEvent(e, replay, args.inChartArea);
    args.cancelable = false;
    this.notifyPlugins("afterEvent", args, eventFilter);
    if (changed || args.changed) {
      this.render();
    }
    return this;
  }
  _handleEvent(e, replay, inChartArea) {
    const {
      _active: lastActive = [],
      options
    } = this;
    const useFinalPosition = replay;
    const active = this._getActiveElements(e, lastActive, inChartArea, useFinalPosition);
    const isClick = _isClickEvent(e);
    const lastEvent = determineLastEvent(e, this._lastEvent, inChartArea, isClick);
    if (inChartArea) {
      this._lastEvent = null;
      callback(options.onHover, [e, active, this], this);
      if (isClick) {
        callback(options.onClick, [e, active, this], this);
      }
    }
    const changed = !_elementsEqual(active, lastActive);
    if (changed || replay) {
      this._active = active;
      this._updateHoverStyles(active, lastActive, replay);
    }
    this._lastEvent = lastEvent;
    return changed;
  }
  _getActiveElements(e, lastActive, inChartArea, useFinalPosition) {
    if (e.type === "mouseout") {
      return [];
    }
    if (!inChartArea) {
      return lastActive;
    }
    const hoverOptions = this.options.hover;
    return this.getElementsAtEventForMode(e, hoverOptions.mode, hoverOptions, useFinalPosition);
  }
};
function invalidatePlugins() {
  return each(Chart.instances, (chart) => chart._plugins.invalidate());
}
function clipArc(ctx, element, endAngle) {
  const {
    startAngle,
    pixelMargin,
    x,
    y,
    outerRadius,
    innerRadius
  } = element;
  let angleMargin = pixelMargin / outerRadius;
  ctx.beginPath();
  ctx.arc(x, y, outerRadius, startAngle - angleMargin, endAngle + angleMargin);
  if (innerRadius > pixelMargin) {
    angleMargin = pixelMargin / innerRadius;
    ctx.arc(x, y, innerRadius, endAngle + angleMargin, startAngle - angleMargin, true);
  } else {
    ctx.arc(x, y, pixelMargin, endAngle + HALF_PI, startAngle - HALF_PI);
  }
  ctx.closePath();
  ctx.clip();
}
function toRadiusCorners(value) {
  return _readValueToProps(value, ["outerStart", "outerEnd", "innerStart", "innerEnd"]);
}
function parseBorderRadius$1(arc, innerRadius, outerRadius, angleDelta) {
  const o = toRadiusCorners(arc.options.borderRadius);
  const halfThickness = (outerRadius - innerRadius) / 2;
  const innerLimit = Math.min(halfThickness, angleDelta * innerRadius / 2);
  const computeOuterLimit = (val) => {
    const outerArcLimit = (outerRadius - Math.min(halfThickness, val)) * angleDelta / 2;
    return _limitValue(val, 0, Math.min(halfThickness, outerArcLimit));
  };
  return {
    outerStart: computeOuterLimit(o.outerStart),
    outerEnd: computeOuterLimit(o.outerEnd),
    innerStart: _limitValue(o.innerStart, 0, innerLimit),
    innerEnd: _limitValue(o.innerEnd, 0, innerLimit)
  };
}
function rThetaToXY(r, theta, x, y) {
  return {
    x: x + r * Math.cos(theta),
    y: y + r * Math.sin(theta)
  };
}
function pathArc(ctx, element, offset, spacing, end, circular) {
  const {
    x,
    y,
    startAngle: start,
    pixelMargin,
    innerRadius: innerR
  } = element;
  const outerRadius = Math.max(element.outerRadius + spacing + offset - pixelMargin, 0);
  const innerRadius = innerR > 0 ? innerR + spacing + offset + pixelMargin : 0;
  let spacingOffset = 0;
  const alpha2 = end - start;
  if (spacing) {
    const noSpacingInnerRadius = innerR > 0 ? innerR - spacing : 0;
    const noSpacingOuterRadius = outerRadius > 0 ? outerRadius - spacing : 0;
    const avNogSpacingRadius = (noSpacingInnerRadius + noSpacingOuterRadius) / 2;
    const adjustedAngle = avNogSpacingRadius !== 0 ? alpha2 * avNogSpacingRadius / (avNogSpacingRadius + spacing) : alpha2;
    spacingOffset = (alpha2 - adjustedAngle) / 2;
  }
  const beta = Math.max(1e-3, alpha2 * outerRadius - offset / PI) / outerRadius;
  const angleOffset = (alpha2 - beta) / 2;
  const startAngle = start + angleOffset + spacingOffset;
  const endAngle = end - angleOffset - spacingOffset;
  const {
    outerStart,
    outerEnd,
    innerStart,
    innerEnd
  } = parseBorderRadius$1(element, innerRadius, outerRadius, endAngle - startAngle);
  const outerStartAdjustedRadius = outerRadius - outerStart;
  const outerEndAdjustedRadius = outerRadius - outerEnd;
  const outerStartAdjustedAngle = startAngle + outerStart / outerStartAdjustedRadius;
  const outerEndAdjustedAngle = endAngle - outerEnd / outerEndAdjustedRadius;
  const innerStartAdjustedRadius = innerRadius + innerStart;
  const innerEndAdjustedRadius = innerRadius + innerEnd;
  const innerStartAdjustedAngle = startAngle + innerStart / innerStartAdjustedRadius;
  const innerEndAdjustedAngle = endAngle - innerEnd / innerEndAdjustedRadius;
  ctx.beginPath();
  if (circular) {
    const outerMidAdjustedAngle = (outerStartAdjustedAngle + outerEndAdjustedAngle) / 2;
    ctx.arc(x, y, outerRadius, outerStartAdjustedAngle, outerMidAdjustedAngle);
    ctx.arc(x, y, outerRadius, outerMidAdjustedAngle, outerEndAdjustedAngle);
    if (outerEnd > 0) {
      const pCenter = rThetaToXY(outerEndAdjustedRadius, outerEndAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, outerEnd, outerEndAdjustedAngle, endAngle + HALF_PI);
    }
    const p4 = rThetaToXY(innerEndAdjustedRadius, endAngle, x, y);
    ctx.lineTo(p4.x, p4.y);
    if (innerEnd > 0) {
      const pCenter = rThetaToXY(innerEndAdjustedRadius, innerEndAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, innerEnd, endAngle + HALF_PI, innerEndAdjustedAngle + Math.PI);
    }
    const innerMidAdjustedAngle = (endAngle - innerEnd / innerRadius + (startAngle + innerStart / innerRadius)) / 2;
    ctx.arc(x, y, innerRadius, endAngle - innerEnd / innerRadius, innerMidAdjustedAngle, true);
    ctx.arc(x, y, innerRadius, innerMidAdjustedAngle, startAngle + innerStart / innerRadius, true);
    if (innerStart > 0) {
      const pCenter = rThetaToXY(innerStartAdjustedRadius, innerStartAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, innerStart, innerStartAdjustedAngle + Math.PI, startAngle - HALF_PI);
    }
    const p8 = rThetaToXY(outerStartAdjustedRadius, startAngle, x, y);
    ctx.lineTo(p8.x, p8.y);
    if (outerStart > 0) {
      const pCenter = rThetaToXY(outerStartAdjustedRadius, outerStartAdjustedAngle, x, y);
      ctx.arc(pCenter.x, pCenter.y, outerStart, startAngle - HALF_PI, outerStartAdjustedAngle);
    }
  } else {
    ctx.moveTo(x, y);
    const outerStartX = Math.cos(outerStartAdjustedAngle) * outerRadius + x;
    const outerStartY = Math.sin(outerStartAdjustedAngle) * outerRadius + y;
    ctx.lineTo(outerStartX, outerStartY);
    const outerEndX = Math.cos(outerEndAdjustedAngle) * outerRadius + x;
    const outerEndY = Math.sin(outerEndAdjustedAngle) * outerRadius + y;
    ctx.lineTo(outerEndX, outerEndY);
  }
  ctx.closePath();
}
function drawArc(ctx, element, offset, spacing, circular) {
  const {
    fullCircles,
    startAngle,
    circumference
  } = element;
  let endAngle = element.endAngle;
  if (fullCircles) {
    pathArc(ctx, element, offset, spacing, endAngle, circular);
    for (let i = 0; i < fullCircles; ++i) {
      ctx.fill();
    }
    if (!isNaN(circumference)) {
      endAngle = startAngle + (circumference % TAU || TAU);
    }
  }
  pathArc(ctx, element, offset, spacing, endAngle, circular);
  ctx.fill();
  return endAngle;
}
function drawBorder(ctx, element, offset, spacing, circular) {
  const {
    fullCircles,
    startAngle,
    circumference,
    options
  } = element;
  const {
    borderWidth,
    borderJoinStyle,
    borderDash,
    borderDashOffset
  } = options;
  const inner = options.borderAlign === "inner";
  if (!borderWidth) {
    return;
  }
  ctx.setLineDash(borderDash || []);
  ctx.lineDashOffset = borderDashOffset;
  if (inner) {
    ctx.lineWidth = borderWidth * 2;
    ctx.lineJoin = borderJoinStyle || "round";
  } else {
    ctx.lineWidth = borderWidth;
    ctx.lineJoin = borderJoinStyle || "bevel";
  }
  let endAngle = element.endAngle;
  if (fullCircles) {
    pathArc(ctx, element, offset, spacing, endAngle, circular);
    for (let i = 0; i < fullCircles; ++i) {
      ctx.stroke();
    }
    if (!isNaN(circumference)) {
      endAngle = startAngle + (circumference % TAU || TAU);
    }
  }
  if (inner) {
    clipArc(ctx, element, endAngle);
  }
  if (!fullCircles) {
    pathArc(ctx, element, offset, spacing, endAngle, circular);
    ctx.stroke();
  }
}
var ArcElement = class extends Element {
  static id = "arc";
  static defaults = {
    borderAlign: "center",
    borderColor: "#fff",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: void 0,
    borderRadius: 0,
    borderWidth: 2,
    offset: 0,
    spacing: 0,
    angle: void 0,
    circular: true
  };
  static defaultRoutes = {
    backgroundColor: "backgroundColor"
  };
  static descriptors = {
    _scriptable: true,
    _indexable: (name) => name !== "borderDash"
  };
  circumference;
  endAngle;
  fullCircles;
  innerRadius;
  outerRadius;
  pixelMargin;
  startAngle;
  constructor(cfg) {
    super();
    this.options = void 0;
    this.circumference = void 0;
    this.startAngle = void 0;
    this.endAngle = void 0;
    this.innerRadius = void 0;
    this.outerRadius = void 0;
    this.pixelMargin = 0;
    this.fullCircles = 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  inRange(chartX, chartY, useFinalPosition) {
    const point = this.getProps(["x", "y"], useFinalPosition);
    const {
      angle,
      distance
    } = getAngleFromPoint(point, {
      x: chartX,
      y: chartY
    });
    const {
      startAngle,
      endAngle,
      innerRadius,
      outerRadius,
      circumference
    } = this.getProps(["startAngle", "endAngle", "innerRadius", "outerRadius", "circumference"], useFinalPosition);
    const rAdjust = (this.options.spacing + this.options.borderWidth) / 2;
    const _circumference = valueOrDefault(circumference, endAngle - startAngle);
    const nonZeroBetween = _angleBetween(angle, startAngle, endAngle) && startAngle !== endAngle;
    const betweenAngles = _circumference >= TAU || nonZeroBetween;
    const withinRadius = _isBetween(distance, innerRadius + rAdjust, outerRadius + rAdjust);
    return betweenAngles && withinRadius;
  }
  getCenterPoint(useFinalPosition) {
    const {
      x,
      y,
      startAngle,
      endAngle,
      innerRadius,
      outerRadius
    } = this.getProps(["x", "y", "startAngle", "endAngle", "innerRadius", "outerRadius"], useFinalPosition);
    const {
      offset,
      spacing
    } = this.options;
    const halfAngle = (startAngle + endAngle) / 2;
    const halfRadius = (innerRadius + outerRadius + spacing + offset) / 2;
    return {
      x: x + Math.cos(halfAngle) * halfRadius,
      y: y + Math.sin(halfAngle) * halfRadius
    };
  }
  tooltipPosition(useFinalPosition) {
    return this.getCenterPoint(useFinalPosition);
  }
  draw(ctx) {
    const {
      options,
      circumference
    } = this;
    const offset = (options.offset || 0) / 4;
    const spacing = (options.spacing || 0) / 2;
    const circular = options.circular;
    this.pixelMargin = options.borderAlign === "inner" ? 0.33 : 0;
    this.fullCircles = circumference > TAU ? Math.floor(circumference / TAU) : 0;
    if (circumference === 0 || this.innerRadius < 0 || this.outerRadius < 0) {
      return;
    }
    ctx.save();
    const halfAngle = (this.startAngle + this.endAngle) / 2;
    ctx.translate(Math.cos(halfAngle) * offset, Math.sin(halfAngle) * offset);
    const fix = 1 - Math.sin(Math.min(PI, circumference || 0));
    const radiusOffset = offset * fix;
    ctx.fillStyle = options.backgroundColor;
    ctx.strokeStyle = options.borderColor;
    drawArc(ctx, this, radiusOffset, spacing, circular);
    drawBorder(ctx, this, radiusOffset, spacing, circular);
    ctx.restore();
  }
};
function setStyle(ctx, options, style = options) {
  ctx.lineCap = valueOrDefault(style.borderCapStyle, options.borderCapStyle);
  ctx.setLineDash(valueOrDefault(style.borderDash, options.borderDash));
  ctx.lineDashOffset = valueOrDefault(style.borderDashOffset, options.borderDashOffset);
  ctx.lineJoin = valueOrDefault(style.borderJoinStyle, options.borderJoinStyle);
  ctx.lineWidth = valueOrDefault(style.borderWidth, options.borderWidth);
  ctx.strokeStyle = valueOrDefault(style.borderColor, options.borderColor);
}
function lineTo(ctx, previous, target) {
  ctx.lineTo(target.x, target.y);
}
function getLineMethod(options) {
  if (options.stepped) {
    return _steppedLineTo;
  }
  if (options.tension || options.cubicInterpolationMode === "monotone") {
    return _bezierCurveTo;
  }
  return lineTo;
}
function pathVars(points, segment, params = {}) {
  const count = points.length;
  const {
    start: paramsStart = 0,
    end: paramsEnd = count - 1
  } = params;
  const {
    start: segmentStart,
    end: segmentEnd
  } = segment;
  const start = Math.max(paramsStart, segmentStart);
  const end = Math.min(paramsEnd, segmentEnd);
  const outside = paramsStart < segmentStart && paramsEnd < segmentStart || paramsStart > segmentEnd && paramsEnd > segmentEnd;
  return {
    count,
    start,
    loop: segment.loop,
    ilen: end < start && !outside ? count + end - start : end - start
  };
}
function pathSegment(ctx, line, segment, params) {
  const {
    points,
    options
  } = line;
  const {
    count,
    start,
    loop,
    ilen
  } = pathVars(points, segment, params);
  const lineMethod = getLineMethod(options);
  let {
    move = true,
    reverse
  } = params || {};
  let i, point, prev;
  for (i = 0; i <= ilen; ++i) {
    point = points[(start + (reverse ? ilen - i : i)) % count];
    if (point.skip) {
      continue;
    } else if (move) {
      ctx.moveTo(point.x, point.y);
      move = false;
    } else {
      lineMethod(ctx, prev, point, reverse, options.stepped);
    }
    prev = point;
  }
  if (loop) {
    point = points[(start + (reverse ? ilen : 0)) % count];
    lineMethod(ctx, prev, point, reverse, options.stepped);
  }
  return !!loop;
}
function fastPathSegment(ctx, line, segment, params) {
  const points = line.points;
  const {
    count,
    start,
    ilen
  } = pathVars(points, segment, params);
  const {
    move = true,
    reverse
  } = params || {};
  let avgX = 0;
  let countX = 0;
  let i, point, prevX, minY, maxY, lastY;
  const pointIndex = (index2) => (start + (reverse ? ilen - index2 : index2)) % count;
  const drawX = () => {
    if (minY !== maxY) {
      ctx.lineTo(avgX, maxY);
      ctx.lineTo(avgX, minY);
      ctx.lineTo(avgX, lastY);
    }
  };
  if (move) {
    point = points[pointIndex(0)];
    ctx.moveTo(point.x, point.y);
  }
  for (i = 0; i <= ilen; ++i) {
    point = points[pointIndex(i)];
    if (point.skip) {
      continue;
    }
    const x = point.x;
    const y = point.y;
    const truncX = x | 0;
    if (truncX === prevX) {
      if (y < minY) {
        minY = y;
      } else if (y > maxY) {
        maxY = y;
      }
      avgX = (countX * avgX + x) / ++countX;
    } else {
      drawX();
      ctx.lineTo(x, y);
      prevX = truncX;
      countX = 0;
      minY = maxY = y;
    }
    lastY = y;
  }
  drawX();
}
function _getSegmentMethod(line) {
  const opts = line.options;
  const borderDash = opts.borderDash && opts.borderDash.length;
  const useFastPath = !line._decimated && !line._loop && !opts.tension && opts.cubicInterpolationMode !== "monotone" && !opts.stepped && !borderDash;
  return useFastPath ? fastPathSegment : pathSegment;
}
function _getInterpolationMethod(options) {
  if (options.stepped) {
    return _steppedInterpolation;
  }
  if (options.tension || options.cubicInterpolationMode === "monotone") {
    return _bezierInterpolation;
  }
  return _pointInLine;
}
function strokePathWithCache(ctx, line, start, count) {
  let path = line._path;
  if (!path) {
    path = line._path = new Path2D();
    if (line.path(path, start, count)) {
      path.closePath();
    }
  }
  setStyle(ctx, line.options);
  ctx.stroke(path);
}
function strokePathDirect(ctx, line, start, count) {
  const {
    segments,
    options
  } = line;
  const segmentMethod = _getSegmentMethod(line);
  for (const segment of segments) {
    setStyle(ctx, options, segment.style);
    ctx.beginPath();
    if (segmentMethod(ctx, line, segment, {
      start,
      end: start + count - 1
    })) {
      ctx.closePath();
    }
    ctx.stroke();
  }
}
var usePath2D = typeof Path2D === "function";
function draw(ctx, line, start, count) {
  if (usePath2D && !line.options.segment) {
    strokePathWithCache(ctx, line, start, count);
  } else {
    strokePathDirect(ctx, line, start, count);
  }
}
var LineElement = class extends Element {
  static id = "line";
  static defaults = {
    borderCapStyle: "butt",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: "miter",
    borderWidth: 3,
    capBezierPoints: true,
    cubicInterpolationMode: "default",
    fill: false,
    spanGaps: false,
    stepped: false,
    tension: 0
  };
  static defaultRoutes = {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor"
  };
  static descriptors = {
    _scriptable: true,
    _indexable: (name) => name !== "borderDash" && name !== "fill"
  };
  constructor(cfg) {
    super();
    this.animated = true;
    this.options = void 0;
    this._chart = void 0;
    this._loop = void 0;
    this._fullLoop = void 0;
    this._path = void 0;
    this._points = void 0;
    this._segments = void 0;
    this._decimated = false;
    this._pointsUpdated = false;
    this._datasetIndex = void 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  updateControlPoints(chartArea, indexAxis) {
    const options = this.options;
    if ((options.tension || options.cubicInterpolationMode === "monotone") && !options.stepped && !this._pointsUpdated) {
      const loop = options.spanGaps ? this._loop : this._fullLoop;
      _updateBezierControlPoints(this._points, options, chartArea, loop, indexAxis);
      this._pointsUpdated = true;
    }
  }
  set points(points) {
    this._points = points;
    delete this._segments;
    delete this._path;
    this._pointsUpdated = false;
  }
  get points() {
    return this._points;
  }
  get segments() {
    return this._segments || (this._segments = _computeSegments(this, this.options.segment));
  }
  first() {
    const segments = this.segments;
    const points = this.points;
    return segments.length && points[segments[0].start];
  }
  last() {
    const segments = this.segments;
    const points = this.points;
    const count = segments.length;
    return count && points[segments[count - 1].end];
  }
  interpolate(point, property) {
    const options = this.options;
    const value = point[property];
    const points = this.points;
    const segments = _boundSegments(this, {
      property,
      start: value,
      end: value
    });
    if (!segments.length) {
      return;
    }
    const result = [];
    const _interpolate = _getInterpolationMethod(options);
    let i, ilen;
    for (i = 0, ilen = segments.length; i < ilen; ++i) {
      const {
        start,
        end
      } = segments[i];
      const p1 = points[start];
      const p2 = points[end];
      if (p1 === p2) {
        result.push(p1);
        continue;
      }
      const t = Math.abs((value - p1[property]) / (p2[property] - p1[property]));
      const interpolated = _interpolate(p1, p2, t, options.stepped);
      interpolated[property] = point[property];
      result.push(interpolated);
    }
    return result.length === 1 ? result[0] : result;
  }
  pathSegment(ctx, segment, params) {
    const segmentMethod = _getSegmentMethod(this);
    return segmentMethod(ctx, this, segment, params);
  }
  path(ctx, start, count) {
    const segments = this.segments;
    const segmentMethod = _getSegmentMethod(this);
    let loop = this._loop;
    start = start || 0;
    count = count || this.points.length - start;
    for (const segment of segments) {
      loop &= segmentMethod(ctx, this, segment, {
        start,
        end: start + count - 1
      });
    }
    return !!loop;
  }
  draw(ctx, chartArea, start, count) {
    const options = this.options || {};
    const points = this.points || [];
    if (points.length && options.borderWidth) {
      ctx.save();
      draw(ctx, this, start, count);
      ctx.restore();
    }
    if (this.animated) {
      this._pointsUpdated = false;
      this._path = void 0;
    }
  }
};
function inRange$1(el, pos, axis, useFinalPosition) {
  const options = el.options;
  const {
    [axis]: value
  } = el.getProps([axis], useFinalPosition);
  return Math.abs(pos - value) < options.radius + options.hitRadius;
}
var PointElement = class extends Element {
  static id = "point";
  parsed;
  skip;
  stop;
  /**
  * @type {any}
  */
  static defaults = {
    borderWidth: 1,
    hitRadius: 1,
    hoverBorderWidth: 1,
    hoverRadius: 4,
    pointStyle: "circle",
    radius: 3,
    rotation: 0
  };
  /**
  * @type {any}
  */
  static defaultRoutes = {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor"
  };
  constructor(cfg) {
    super();
    this.options = void 0;
    this.parsed = void 0;
    this.skip = void 0;
    this.stop = void 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  inRange(mouseX, mouseY, useFinalPosition) {
    const options = this.options;
    const {
      x,
      y
    } = this.getProps(["x", "y"], useFinalPosition);
    return Math.pow(mouseX - x, 2) + Math.pow(mouseY - y, 2) < Math.pow(options.hitRadius + options.radius, 2);
  }
  inXRange(mouseX, useFinalPosition) {
    return inRange$1(this, mouseX, "x", useFinalPosition);
  }
  inYRange(mouseY, useFinalPosition) {
    return inRange$1(this, mouseY, "y", useFinalPosition);
  }
  getCenterPoint(useFinalPosition) {
    const {
      x,
      y
    } = this.getProps(["x", "y"], useFinalPosition);
    return {
      x,
      y
    };
  }
  size(options) {
    options = options || this.options || {};
    let radius = options.radius || 0;
    radius = Math.max(radius, radius && options.hoverRadius || 0);
    const borderWidth = radius && options.borderWidth || 0;
    return (radius + borderWidth) * 2;
  }
  draw(ctx, area) {
    const options = this.options;
    if (this.skip || options.radius < 0.1 || !_isPointInArea(this, area, this.size(options) / 2)) {
      return;
    }
    ctx.strokeStyle = options.borderColor;
    ctx.lineWidth = options.borderWidth;
    ctx.fillStyle = options.backgroundColor;
    drawPoint(ctx, options, this.x, this.y);
  }
  getRange() {
    const options = this.options || {};
    return options.radius + options.hitRadius;
  }
};
function getBarBounds(bar, useFinalPosition) {
  const {
    x,
    y,
    base,
    width,
    height
  } = bar.getProps(["x", "y", "base", "width", "height"], useFinalPosition);
  let left, right, top, bottom, half;
  if (bar.horizontal) {
    half = height / 2;
    left = Math.min(x, base);
    right = Math.max(x, base);
    top = y - half;
    bottom = y + half;
  } else {
    half = width / 2;
    left = x - half;
    right = x + half;
    top = Math.min(y, base);
    bottom = Math.max(y, base);
  }
  return {
    left,
    top,
    right,
    bottom
  };
}
function skipOrLimit(skip2, value, min, max) {
  return skip2 ? 0 : _limitValue(value, min, max);
}
function parseBorderWidth(bar, maxW, maxH) {
  const value = bar.options.borderWidth;
  const skip2 = bar.borderSkipped;
  const o = toTRBL(value);
  return {
    t: skipOrLimit(skip2.top, o.top, 0, maxH),
    r: skipOrLimit(skip2.right, o.right, 0, maxW),
    b: skipOrLimit(skip2.bottom, o.bottom, 0, maxH),
    l: skipOrLimit(skip2.left, o.left, 0, maxW)
  };
}
function parseBorderRadius(bar, maxW, maxH) {
  const {
    enableBorderRadius
  } = bar.getProps(["enableBorderRadius"]);
  const value = bar.options.borderRadius;
  const o = toTRBLCorners(value);
  const maxR = Math.min(maxW, maxH);
  const skip2 = bar.borderSkipped;
  const enableBorder = enableBorderRadius || isObject(value);
  return {
    topLeft: skipOrLimit(!enableBorder || skip2.top || skip2.left, o.topLeft, 0, maxR),
    topRight: skipOrLimit(!enableBorder || skip2.top || skip2.right, o.topRight, 0, maxR),
    bottomLeft: skipOrLimit(!enableBorder || skip2.bottom || skip2.left, o.bottomLeft, 0, maxR),
    bottomRight: skipOrLimit(!enableBorder || skip2.bottom || skip2.right, o.bottomRight, 0, maxR)
  };
}
function boundingRects(bar) {
  const bounds = getBarBounds(bar);
  const width = bounds.right - bounds.left;
  const height = bounds.bottom - bounds.top;
  const border = parseBorderWidth(bar, width / 2, height / 2);
  const radius = parseBorderRadius(bar, width / 2, height / 2);
  return {
    outer: {
      x: bounds.left,
      y: bounds.top,
      w: width,
      h: height,
      radius
    },
    inner: {
      x: bounds.left + border.l,
      y: bounds.top + border.t,
      w: width - border.l - border.r,
      h: height - border.t - border.b,
      radius: {
        topLeft: Math.max(0, radius.topLeft - Math.max(border.t, border.l)),
        topRight: Math.max(0, radius.topRight - Math.max(border.t, border.r)),
        bottomLeft: Math.max(0, radius.bottomLeft - Math.max(border.b, border.l)),
        bottomRight: Math.max(0, radius.bottomRight - Math.max(border.b, border.r))
      }
    }
  };
}
function inRange(bar, x, y, useFinalPosition) {
  const skipX = x === null;
  const skipY = y === null;
  const skipBoth = skipX && skipY;
  const bounds = bar && !skipBoth && getBarBounds(bar, useFinalPosition);
  return bounds && (skipX || _isBetween(x, bounds.left, bounds.right)) && (skipY || _isBetween(y, bounds.top, bounds.bottom));
}
function hasRadius(radius) {
  return radius.topLeft || radius.topRight || radius.bottomLeft || radius.bottomRight;
}
function addNormalRectPath(ctx, rect) {
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
}
function inflateRect(rect, amount, refRect = {}) {
  const x = rect.x !== refRect.x ? -amount : 0;
  const y = rect.y !== refRect.y ? -amount : 0;
  const w = (rect.x + rect.w !== refRect.x + refRect.w ? amount : 0) - x;
  const h = (rect.y + rect.h !== refRect.y + refRect.h ? amount : 0) - y;
  return {
    x: rect.x + x,
    y: rect.y + y,
    w: rect.w + w,
    h: rect.h + h,
    radius: rect.radius
  };
}
var BarElement = class extends Element {
  static id = "bar";
  static defaults = {
    borderSkipped: "start",
    borderWidth: 0,
    borderRadius: 0,
    inflateAmount: "auto",
    pointStyle: void 0
  };
  static defaultRoutes = {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor"
  };
  constructor(cfg) {
    super();
    this.options = void 0;
    this.horizontal = void 0;
    this.base = void 0;
    this.width = void 0;
    this.height = void 0;
    this.inflateAmount = void 0;
    if (cfg) {
      Object.assign(this, cfg);
    }
  }
  draw(ctx) {
    const {
      inflateAmount,
      options: {
        borderColor,
        backgroundColor
      }
    } = this;
    const {
      inner,
      outer
    } = boundingRects(this);
    const addRectPath = hasRadius(outer.radius) ? addRoundedRectPath : addNormalRectPath;
    ctx.save();
    if (outer.w !== inner.w || outer.h !== inner.h) {
      ctx.beginPath();
      addRectPath(ctx, inflateRect(outer, inflateAmount, inner));
      ctx.clip();
      addRectPath(ctx, inflateRect(inner, -inflateAmount, outer));
      ctx.fillStyle = borderColor;
      ctx.fill("evenodd");
    }
    ctx.beginPath();
    addRectPath(ctx, inflateRect(inner, inflateAmount));
    ctx.fillStyle = backgroundColor;
    ctx.fill();
    ctx.restore();
  }
  inRange(mouseX, mouseY, useFinalPosition) {
    return inRange(this, mouseX, mouseY, useFinalPosition);
  }
  inXRange(mouseX, useFinalPosition) {
    return inRange(this, mouseX, null, useFinalPosition);
  }
  inYRange(mouseY, useFinalPosition) {
    return inRange(this, null, mouseY, useFinalPosition);
  }
  getCenterPoint(useFinalPosition) {
    const {
      x,
      y,
      base,
      horizontal
    } = this.getProps(["x", "y", "base", "horizontal"], useFinalPosition);
    return {
      x: horizontal ? (x + base) / 2 : x,
      y: horizontal ? y : (y + base) / 2
    };
  }
  getRange(axis) {
    return axis === "x" ? this.width / 2 : this.height / 2;
  }
};
var elements = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcElement,
  BarElement,
  LineElement,
  PointElement
});
var BORDER_COLORS = [
  "rgb(54, 162, 235)",
  "rgb(255, 99, 132)",
  "rgb(255, 159, 64)",
  "rgb(255, 205, 86)",
  "rgb(75, 192, 192)",
  "rgb(153, 102, 255)",
  "rgb(201, 203, 207)"
  // grey
];
var BACKGROUND_COLORS = /* @__PURE__ */ BORDER_COLORS.map((color2) => color2.replace("rgb(", "rgba(").replace(")", ", 0.5)"));
function getBorderColor(i) {
  return BORDER_COLORS[i % BORDER_COLORS.length];
}
function getBackgroundColor(i) {
  return BACKGROUND_COLORS[i % BACKGROUND_COLORS.length];
}
function colorizeDefaultDataset(dataset, i) {
  dataset.borderColor = getBorderColor(i);
  dataset.backgroundColor = getBackgroundColor(i);
  return ++i;
}
function colorizeDoughnutDataset(dataset, i) {
  dataset.backgroundColor = dataset.data.map(() => getBorderColor(i++));
  return i;
}
function colorizePolarAreaDataset(dataset, i) {
  dataset.backgroundColor = dataset.data.map(() => getBackgroundColor(i++));
  return i;
}
function getColorizer(chart) {
  let i = 0;
  return (dataset, datasetIndex) => {
    const controller = chart.getDatasetMeta(datasetIndex).controller;
    if (controller instanceof DoughnutController) {
      i = colorizeDoughnutDataset(dataset, i);
    } else if (controller instanceof PolarAreaController) {
      i = colorizePolarAreaDataset(dataset, i);
    } else if (controller) {
      i = colorizeDefaultDataset(dataset, i);
    }
  };
}
function containsColorsDefinitions(descriptors2) {
  let k;
  for (k in descriptors2) {
    if (descriptors2[k].borderColor || descriptors2[k].backgroundColor) {
      return true;
    }
  }
  return false;
}
function containsColorsDefinition(descriptor) {
  return descriptor && (descriptor.borderColor || descriptor.backgroundColor);
}
function containsDefaultColorsDefenitions() {
  return defaults.borderColor !== "rgba(0,0,0,0.1)" || defaults.backgroundColor !== "rgba(0,0,0,0.1)";
}
var plugin_colors = {
  id: "colors",
  defaults: {
    enabled: true,
    forceOverride: false
  },
  beforeLayout(chart, _args, options) {
    if (!options.enabled) {
      return;
    }
    const {
      data: {
        datasets
      },
      options: chartOptions
    } = chart.config;
    const {
      elements: elements2
    } = chartOptions;
    const containsColorDefenition = containsColorsDefinitions(datasets) || containsColorsDefinition(chartOptions) || elements2 && containsColorsDefinitions(elements2) || containsDefaultColorsDefenitions();
    if (!options.forceOverride && containsColorDefenition) {
      return;
    }
    const colorizer = getColorizer(chart);
    datasets.forEach(colorizer);
  }
};
function lttbDecimation(data, start, count, availableWidth, options) {
  const samples = options.samples || availableWidth;
  if (samples >= count) {
    return data.slice(start, start + count);
  }
  const decimated = [];
  const bucketWidth = (count - 2) / (samples - 2);
  let sampledIndex = 0;
  const endIndex = start + count - 1;
  let a = start;
  let i, maxAreaPoint, maxArea, area, nextA;
  decimated[sampledIndex++] = data[a];
  for (i = 0; i < samples - 2; i++) {
    let avgX = 0;
    let avgY = 0;
    let j;
    const avgRangeStart = Math.floor((i + 1) * bucketWidth) + 1 + start;
    const avgRangeEnd = Math.min(Math.floor((i + 2) * bucketWidth) + 1, count) + start;
    const avgRangeLength = avgRangeEnd - avgRangeStart;
    for (j = avgRangeStart; j < avgRangeEnd; j++) {
      avgX += data[j].x;
      avgY += data[j].y;
    }
    avgX /= avgRangeLength;
    avgY /= avgRangeLength;
    const rangeOffs = Math.floor(i * bucketWidth) + 1 + start;
    const rangeTo = Math.min(Math.floor((i + 1) * bucketWidth) + 1, count) + start;
    const {
      x: pointAx,
      y: pointAy
    } = data[a];
    maxArea = area = -1;
    for (j = rangeOffs; j < rangeTo; j++) {
      area = 0.5 * Math.abs((pointAx - avgX) * (data[j].y - pointAy) - (pointAx - data[j].x) * (avgY - pointAy));
      if (area > maxArea) {
        maxArea = area;
        maxAreaPoint = data[j];
        nextA = j;
      }
    }
    decimated[sampledIndex++] = maxAreaPoint;
    a = nextA;
  }
  decimated[sampledIndex++] = data[endIndex];
  return decimated;
}
function minMaxDecimation(data, start, count, availableWidth) {
  let avgX = 0;
  let countX = 0;
  let i, point, x, y, prevX, minIndex, maxIndex, startIndex, minY, maxY;
  const decimated = [];
  const endIndex = start + count - 1;
  const xMin = data[start].x;
  const xMax = data[endIndex].x;
  const dx = xMax - xMin;
  for (i = start; i < start + count; ++i) {
    point = data[i];
    x = (point.x - xMin) / dx * availableWidth;
    y = point.y;
    const truncX = x | 0;
    if (truncX === prevX) {
      if (y < minY) {
        minY = y;
        minIndex = i;
      } else if (y > maxY) {
        maxY = y;
        maxIndex = i;
      }
      avgX = (countX * avgX + point.x) / ++countX;
    } else {
      const lastIndex = i - 1;
      if (!isNullOrUndef(minIndex) && !isNullOrUndef(maxIndex)) {
        const intermediateIndex1 = Math.min(minIndex, maxIndex);
        const intermediateIndex2 = Math.max(minIndex, maxIndex);
        if (intermediateIndex1 !== startIndex && intermediateIndex1 !== lastIndex) {
          decimated.push(__spreadProps(__spreadValues({}, data[intermediateIndex1]), {
            x: avgX
          }));
        }
        if (intermediateIndex2 !== startIndex && intermediateIndex2 !== lastIndex) {
          decimated.push(__spreadProps(__spreadValues({}, data[intermediateIndex2]), {
            x: avgX
          }));
        }
      }
      if (i > 0 && lastIndex !== startIndex) {
        decimated.push(data[lastIndex]);
      }
      decimated.push(point);
      prevX = truncX;
      countX = 0;
      minY = maxY = y;
      minIndex = maxIndex = startIndex = i;
    }
  }
  return decimated;
}
function cleanDecimatedDataset(dataset) {
  if (dataset._decimated) {
    const data = dataset._data;
    delete dataset._decimated;
    delete dataset._data;
    Object.defineProperty(dataset, "data", {
      configurable: true,
      enumerable: true,
      writable: true,
      value: data
    });
  }
}
function cleanDecimatedData(chart) {
  chart.data.datasets.forEach((dataset) => {
    cleanDecimatedDataset(dataset);
  });
}
function getStartAndCountOfVisiblePointsSimplified(meta, points) {
  const pointCount = points.length;
  let start = 0;
  let count;
  const {
    iScale
  } = meta;
  const {
    min,
    max,
    minDefined,
    maxDefined
  } = iScale.getUserBounds();
  if (minDefined) {
    start = _limitValue(_lookupByKey(points, iScale.axis, min).lo, 0, pointCount - 1);
  }
  if (maxDefined) {
    count = _limitValue(_lookupByKey(points, iScale.axis, max).hi + 1, start, pointCount) - start;
  } else {
    count = pointCount - start;
  }
  return {
    start,
    count
  };
}
var plugin_decimation = {
  id: "decimation",
  defaults: {
    algorithm: "min-max",
    enabled: false
  },
  beforeElementsUpdate: (chart, args, options) => {
    if (!options.enabled) {
      cleanDecimatedData(chart);
      return;
    }
    const availableWidth = chart.width;
    chart.data.datasets.forEach((dataset, datasetIndex) => {
      const {
        _data,
        indexAxis
      } = dataset;
      const meta = chart.getDatasetMeta(datasetIndex);
      const data = _data || dataset.data;
      if (resolve([indexAxis, chart.options.indexAxis]) === "y") {
        return;
      }
      if (!meta.controller.supportsDecimation) {
        return;
      }
      const xAxis = chart.scales[meta.xAxisID];
      if (xAxis.type !== "linear" && xAxis.type !== "time") {
        return;
      }
      if (chart.options.parsing) {
        return;
      }
      let {
        start,
        count
      } = getStartAndCountOfVisiblePointsSimplified(meta, data);
      const threshold = options.threshold || 4 * availableWidth;
      if (count <= threshold) {
        cleanDecimatedDataset(dataset);
        return;
      }
      if (isNullOrUndef(_data)) {
        dataset._data = data;
        delete dataset.data;
        Object.defineProperty(dataset, "data", {
          configurable: true,
          enumerable: true,
          get: function() {
            return this._decimated;
          },
          set: function(d) {
            this._data = d;
          }
        });
      }
      let decimated;
      switch (options.algorithm) {
        case "lttb":
          decimated = lttbDecimation(data, start, count, availableWidth, options);
          break;
        case "min-max":
          decimated = minMaxDecimation(data, start, count, availableWidth);
          break;
        default:
          throw new Error(`Unsupported decimation algorithm '${options.algorithm}'`);
      }
      dataset._decimated = decimated;
    });
  },
  destroy(chart) {
    cleanDecimatedData(chart);
  }
};
function _segments(line, target, property) {
  const segments = line.segments;
  const points = line.points;
  const tpoints = target.points;
  const parts = [];
  for (const segment of segments) {
    let {
      start,
      end
    } = segment;
    end = _findSegmentEnd(start, end, points);
    const bounds = _getBounds(property, points[start], points[end], segment.loop);
    if (!target.segments) {
      parts.push({
        source: segment,
        target: bounds,
        start: points[start],
        end: points[end]
      });
      continue;
    }
    const targetSegments = _boundSegments(target, bounds);
    for (const tgt of targetSegments) {
      const subBounds = _getBounds(property, tpoints[tgt.start], tpoints[tgt.end], tgt.loop);
      const fillSources = _boundSegment(segment, points, subBounds);
      for (const fillSource of fillSources) {
        parts.push({
          source: fillSource,
          target: tgt,
          start: {
            [property]: _getEdge(bounds, subBounds, "start", Math.max)
          },
          end: {
            [property]: _getEdge(bounds, subBounds, "end", Math.min)
          }
        });
      }
    }
  }
  return parts;
}
function _getBounds(property, first, last, loop) {
  if (loop) {
    return;
  }
  let start = first[property];
  let end = last[property];
  if (property === "angle") {
    start = _normalizeAngle(start);
    end = _normalizeAngle(end);
  }
  return {
    property,
    start,
    end
  };
}
function _pointsFromSegments(boundary, line) {
  const {
    x = null,
    y = null
  } = boundary || {};
  const linePoints = line.points;
  const points = [];
  line.segments.forEach(({
    start,
    end
  }) => {
    end = _findSegmentEnd(start, end, linePoints);
    const first = linePoints[start];
    const last = linePoints[end];
    if (y !== null) {
      points.push({
        x: first.x,
        y
      });
      points.push({
        x: last.x,
        y
      });
    } else if (x !== null) {
      points.push({
        x,
        y: first.y
      });
      points.push({
        x,
        y: last.y
      });
    }
  });
  return points;
}
function _findSegmentEnd(start, end, points) {
  for (; end > start; end--) {
    const point = points[end];
    if (!isNaN(point.x) && !isNaN(point.y)) {
      break;
    }
  }
  return end;
}
function _getEdge(a, b, prop, fn) {
  if (a && b) {
    return fn(a[prop], b[prop]);
  }
  return a ? a[prop] : b ? b[prop] : 0;
}
function _createBoundaryLine(boundary, line) {
  let points = [];
  let _loop = false;
  if (isArray(boundary)) {
    _loop = true;
    points = boundary;
  } else {
    points = _pointsFromSegments(boundary, line);
  }
  return points.length ? new LineElement({
    points,
    options: {
      tension: 0
    },
    _loop,
    _fullLoop: _loop
  }) : null;
}
function _shouldApplyFill(source) {
  return source && source.fill !== false;
}
function _resolveTarget(sources, index2, propagate) {
  const source = sources[index2];
  let fill2 = source.fill;
  const visited = [index2];
  let target;
  if (!propagate) {
    return fill2;
  }
  while (fill2 !== false && visited.indexOf(fill2) === -1) {
    if (!isNumberFinite(fill2)) {
      return fill2;
    }
    target = sources[fill2];
    if (!target) {
      return false;
    }
    if (target.visible) {
      return fill2;
    }
    visited.push(fill2);
    fill2 = target.fill;
  }
  return false;
}
function _decodeFill(line, index2, count) {
  const fill2 = parseFillOption(line);
  if (isObject(fill2)) {
    return isNaN(fill2.value) ? false : fill2;
  }
  let target = parseFloat(fill2);
  if (isNumberFinite(target) && Math.floor(target) === target) {
    return decodeTargetIndex(fill2[0], index2, target, count);
  }
  return ["origin", "start", "end", "stack", "shape"].indexOf(fill2) >= 0 && fill2;
}
function decodeTargetIndex(firstCh, index2, target, count) {
  if (firstCh === "-" || firstCh === "+") {
    target = index2 + target;
  }
  if (target === index2 || target < 0 || target >= count) {
    return false;
  }
  return target;
}
function _getTargetPixel(fill2, scale) {
  let pixel = null;
  if (fill2 === "start") {
    pixel = scale.bottom;
  } else if (fill2 === "end") {
    pixel = scale.top;
  } else if (isObject(fill2)) {
    pixel = scale.getPixelForValue(fill2.value);
  } else if (scale.getBasePixel) {
    pixel = scale.getBasePixel();
  }
  return pixel;
}
function _getTargetValue(fill2, scale, startValue) {
  let value;
  if (fill2 === "start") {
    value = startValue;
  } else if (fill2 === "end") {
    value = scale.options.reverse ? scale.min : scale.max;
  } else if (isObject(fill2)) {
    value = fill2.value;
  } else {
    value = scale.getBaseValue();
  }
  return value;
}
function parseFillOption(line) {
  const options = line.options;
  const fillOption = options.fill;
  let fill2 = valueOrDefault(fillOption && fillOption.target, fillOption);
  if (fill2 === void 0) {
    fill2 = !!options.backgroundColor;
  }
  if (fill2 === false || fill2 === null) {
    return false;
  }
  if (fill2 === true) {
    return "origin";
  }
  return fill2;
}
function _buildStackLine(source) {
  const {
    scale,
    index: index2,
    line
  } = source;
  const points = [];
  const segments = line.segments;
  const sourcePoints = line.points;
  const linesBelow = getLinesBelow(scale, index2);
  linesBelow.push(_createBoundaryLine({
    x: null,
    y: scale.bottom
  }, line));
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    for (let j = segment.start; j <= segment.end; j++) {
      addPointsBelow(points, sourcePoints[j], linesBelow);
    }
  }
  return new LineElement({
    points,
    options: {}
  });
}
function getLinesBelow(scale, index2) {
  const below = [];
  const metas = scale.getMatchingVisibleMetas("line");
  for (let i = 0; i < metas.length; i++) {
    const meta = metas[i];
    if (meta.index === index2) {
      break;
    }
    if (!meta.hidden) {
      below.unshift(meta.dataset);
    }
  }
  return below;
}
function addPointsBelow(points, sourcePoint, linesBelow) {
  const postponed = [];
  for (let j = 0; j < linesBelow.length; j++) {
    const line = linesBelow[j];
    const {
      first,
      last,
      point
    } = findPoint(line, sourcePoint, "x");
    if (!point || first && last) {
      continue;
    }
    if (first) {
      postponed.unshift(point);
    } else {
      points.push(point);
      if (!last) {
        break;
      }
    }
  }
  points.push(...postponed);
}
function findPoint(line, sourcePoint, property) {
  const point = line.interpolate(sourcePoint, property);
  if (!point) {
    return {};
  }
  const pointValue = point[property];
  const segments = line.segments;
  const linePoints = line.points;
  let first = false;
  let last = false;
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    const firstValue = linePoints[segment.start][property];
    const lastValue = linePoints[segment.end][property];
    if (_isBetween(pointValue, firstValue, lastValue)) {
      first = pointValue === firstValue;
      last = pointValue === lastValue;
      break;
    }
  }
  return {
    first,
    last,
    point
  };
}
var simpleArc = class {
  constructor(opts) {
    this.x = opts.x;
    this.y = opts.y;
    this.radius = opts.radius;
  }
  pathSegment(ctx, bounds, opts) {
    const {
      x,
      y,
      radius
    } = this;
    bounds = bounds || {
      start: 0,
      end: TAU
    };
    ctx.arc(x, y, radius, bounds.end, bounds.start, true);
    return !opts.bounds;
  }
  interpolate(point) {
    const {
      x,
      y,
      radius
    } = this;
    const angle = point.angle;
    return {
      x: x + Math.cos(angle) * radius,
      y: y + Math.sin(angle) * radius,
      angle
    };
  }
};
function _getTarget(source) {
  const {
    chart,
    fill: fill2,
    line
  } = source;
  if (isNumberFinite(fill2)) {
    return getLineByIndex(chart, fill2);
  }
  if (fill2 === "stack") {
    return _buildStackLine(source);
  }
  if (fill2 === "shape") {
    return true;
  }
  const boundary = computeBoundary(source);
  if (boundary instanceof simpleArc) {
    return boundary;
  }
  return _createBoundaryLine(boundary, line);
}
function getLineByIndex(chart, index2) {
  const meta = chart.getDatasetMeta(index2);
  const visible = meta && chart.isDatasetVisible(index2);
  return visible ? meta.dataset : null;
}
function computeBoundary(source) {
  const scale = source.scale || {};
  if (scale.getPointPositionForValue) {
    return computeCircularBoundary(source);
  }
  return computeLinearBoundary(source);
}
function computeLinearBoundary(source) {
  const {
    scale = {},
    fill: fill2
  } = source;
  const pixel = _getTargetPixel(fill2, scale);
  if (isNumberFinite(pixel)) {
    const horizontal = scale.isHorizontal();
    return {
      x: horizontal ? pixel : null,
      y: horizontal ? null : pixel
    };
  }
  return null;
}
function computeCircularBoundary(source) {
  const {
    scale,
    fill: fill2
  } = source;
  const options = scale.options;
  const length = scale.getLabels().length;
  const start = options.reverse ? scale.max : scale.min;
  const value = _getTargetValue(fill2, scale, start);
  const target = [];
  if (options.grid.circular) {
    const center = scale.getPointPositionForValue(0, start);
    return new simpleArc({
      x: center.x,
      y: center.y,
      radius: scale.getDistanceFromCenterForValue(value)
    });
  }
  for (let i = 0; i < length; ++i) {
    target.push(scale.getPointPositionForValue(i, value));
  }
  return target;
}
function _drawfill(ctx, source, area) {
  const target = _getTarget(source);
  const {
    chart,
    index: index2,
    line,
    scale,
    axis
  } = source;
  const lineOpts = line.options;
  const fillOption = lineOpts.fill;
  const color2 = lineOpts.backgroundColor;
  const {
    above = color2,
    below = color2
  } = fillOption || {};
  const meta = chart.getDatasetMeta(index2);
  const clip = getDatasetClipArea(chart, meta);
  if (target && line.points.length) {
    clipArea(ctx, area);
    doFill(ctx, {
      line,
      target,
      above,
      below,
      area,
      scale,
      axis,
      clip
    });
    unclipArea(ctx);
  }
}
function doFill(ctx, cfg) {
  const {
    line,
    target,
    above,
    below,
    area,
    scale,
    clip
  } = cfg;
  const property = line._loop ? "angle" : cfg.axis;
  ctx.save();
  if (property === "x" && below !== above) {
    clipVertical(ctx, target, area.top);
    fill(ctx, {
      line,
      target,
      color: above,
      scale,
      property,
      clip
    });
    ctx.restore();
    ctx.save();
    clipVertical(ctx, target, area.bottom);
  }
  fill(ctx, {
    line,
    target,
    color: below,
    scale,
    property,
    clip
  });
  ctx.restore();
}
function clipVertical(ctx, target, clipY) {
  const {
    segments,
    points
  } = target;
  let first = true;
  let lineLoop = false;
  ctx.beginPath();
  for (const segment of segments) {
    const {
      start,
      end
    } = segment;
    const firstPoint = points[start];
    const lastPoint = points[_findSegmentEnd(start, end, points)];
    if (first) {
      ctx.moveTo(firstPoint.x, firstPoint.y);
      first = false;
    } else {
      ctx.lineTo(firstPoint.x, clipY);
      ctx.lineTo(firstPoint.x, firstPoint.y);
    }
    lineLoop = !!target.pathSegment(ctx, segment, {
      move: lineLoop
    });
    if (lineLoop) {
      ctx.closePath();
    } else {
      ctx.lineTo(lastPoint.x, clipY);
    }
  }
  ctx.lineTo(target.first().x, clipY);
  ctx.closePath();
  ctx.clip();
}
function fill(ctx, cfg) {
  const {
    line,
    target,
    property,
    color: color2,
    scale,
    clip
  } = cfg;
  const segments = _segments(line, target, property);
  for (const {
    source: src,
    target: tgt,
    start,
    end
  } of segments) {
    const {
      style: {
        backgroundColor = color2
      } = {}
    } = src;
    const notShape = target !== true;
    ctx.save();
    ctx.fillStyle = backgroundColor;
    clipBounds(ctx, scale, clip, notShape && _getBounds(property, start, end));
    ctx.beginPath();
    const lineLoop = !!line.pathSegment(ctx, src);
    let loop;
    if (notShape) {
      if (lineLoop) {
        ctx.closePath();
      } else {
        interpolatedLineTo(ctx, target, end, property);
      }
      const targetLoop = !!target.pathSegment(ctx, tgt, {
        move: lineLoop,
        reverse: true
      });
      loop = lineLoop && targetLoop;
      if (!loop) {
        interpolatedLineTo(ctx, target, start, property);
      }
    }
    ctx.closePath();
    ctx.fill(loop ? "evenodd" : "nonzero");
    ctx.restore();
  }
}
function clipBounds(ctx, scale, clip, bounds) {
  const chartArea = scale.chart.chartArea;
  const {
    property,
    start,
    end
  } = bounds || {};
  if (property === "x" || property === "y") {
    let left, top, right, bottom;
    if (property === "x") {
      left = start;
      top = chartArea.top;
      right = end;
      bottom = chartArea.bottom;
    } else {
      left = chartArea.left;
      top = start;
      right = chartArea.right;
      bottom = end;
    }
    ctx.beginPath();
    if (clip) {
      left = Math.max(left, clip.left);
      right = Math.min(right, clip.right);
      top = Math.max(top, clip.top);
      bottom = Math.min(bottom, clip.bottom);
    }
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
  }
}
function interpolatedLineTo(ctx, target, point, property) {
  const interpolatedPoint = target.interpolate(point, property);
  if (interpolatedPoint) {
    ctx.lineTo(interpolatedPoint.x, interpolatedPoint.y);
  }
}
var index = {
  id: "filler",
  afterDatasetsUpdate(chart, _args, options) {
    const count = (chart.data.datasets || []).length;
    const sources = [];
    let meta, i, line, source;
    for (i = 0; i < count; ++i) {
      meta = chart.getDatasetMeta(i);
      line = meta.dataset;
      source = null;
      if (line && line.options && line instanceof LineElement) {
        source = {
          visible: chart.isDatasetVisible(i),
          index: i,
          fill: _decodeFill(line, i, count),
          chart,
          axis: meta.controller.options.indexAxis,
          scale: meta.vScale,
          line
        };
      }
      meta.$filler = source;
      sources.push(source);
    }
    for (i = 0; i < count; ++i) {
      source = sources[i];
      if (!source || source.fill === false) {
        continue;
      }
      source.fill = _resolveTarget(sources, i, options.propagate);
    }
  },
  beforeDraw(chart, _args, options) {
    const draw2 = options.drawTime === "beforeDraw";
    const metasets = chart.getSortedVisibleDatasetMetas();
    const area = chart.chartArea;
    for (let i = metasets.length - 1; i >= 0; --i) {
      const source = metasets[i].$filler;
      if (!source) {
        continue;
      }
      source.line.updateControlPoints(area, source.axis);
      if (draw2 && source.fill) {
        _drawfill(chart.ctx, source, area);
      }
    }
  },
  beforeDatasetsDraw(chart, _args, options) {
    if (options.drawTime !== "beforeDatasetsDraw") {
      return;
    }
    const metasets = chart.getSortedVisibleDatasetMetas();
    for (let i = metasets.length - 1; i >= 0; --i) {
      const source = metasets[i].$filler;
      if (_shouldApplyFill(source)) {
        _drawfill(chart.ctx, source, chart.chartArea);
      }
    }
  },
  beforeDatasetDraw(chart, args, options) {
    const source = args.meta.$filler;
    if (!_shouldApplyFill(source) || options.drawTime !== "beforeDatasetDraw") {
      return;
    }
    _drawfill(chart.ctx, source, chart.chartArea);
  },
  defaults: {
    propagate: true,
    drawTime: "beforeDatasetDraw"
  }
};
var getBoxSize = (labelOpts, fontSize) => {
  let {
    boxHeight = fontSize,
    boxWidth = fontSize
  } = labelOpts;
  if (labelOpts.usePointStyle) {
    boxHeight = Math.min(boxHeight, fontSize);
    boxWidth = labelOpts.pointStyleWidth || Math.min(boxWidth, fontSize);
  }
  return {
    boxWidth,
    boxHeight,
    itemHeight: Math.max(fontSize, boxHeight)
  };
};
var itemsEqual = (a, b) => a !== null && b !== null && a.datasetIndex === b.datasetIndex && a.index === b.index;
var Legend = class extends Element {
  constructor(config) {
    super();
    this._added = false;
    this.legendHitBoxes = [];
    this._hoveredItem = null;
    this.doughnutMode = false;
    this.chart = config.chart;
    this.options = config.options;
    this.ctx = config.ctx;
    this.legendItems = void 0;
    this.columnSizes = void 0;
    this.lineWidths = void 0;
    this.maxHeight = void 0;
    this.maxWidth = void 0;
    this.top = void 0;
    this.bottom = void 0;
    this.left = void 0;
    this.right = void 0;
    this.height = void 0;
    this.width = void 0;
    this._margins = void 0;
    this.position = void 0;
    this.weight = void 0;
    this.fullSize = void 0;
  }
  update(maxWidth, maxHeight, margins) {
    this.maxWidth = maxWidth;
    this.maxHeight = maxHeight;
    this._margins = margins;
    this.setDimensions();
    this.buildLabels();
    this.fit();
  }
  setDimensions() {
    if (this.isHorizontal()) {
      this.width = this.maxWidth;
      this.left = this._margins.left;
      this.right = this.width;
    } else {
      this.height = this.maxHeight;
      this.top = this._margins.top;
      this.bottom = this.height;
    }
  }
  buildLabels() {
    const labelOpts = this.options.labels || {};
    let legendItems = callback(labelOpts.generateLabels, [this.chart], this) || [];
    if (labelOpts.filter) {
      legendItems = legendItems.filter((item) => labelOpts.filter(item, this.chart.data));
    }
    if (labelOpts.sort) {
      legendItems = legendItems.sort((a, b) => labelOpts.sort(a, b, this.chart.data));
    }
    if (this.options.reverse) {
      legendItems.reverse();
    }
    this.legendItems = legendItems;
  }
  fit() {
    const {
      options,
      ctx
    } = this;
    if (!options.display) {
      this.width = this.height = 0;
      return;
    }
    const labelOpts = options.labels;
    const labelFont = toFont(labelOpts.font);
    const fontSize = labelFont.size;
    const titleHeight = this._computeTitleHeight();
    const {
      boxWidth,
      itemHeight
    } = getBoxSize(labelOpts, fontSize);
    let width, height;
    ctx.font = labelFont.string;
    if (this.isHorizontal()) {
      width = this.maxWidth;
      height = this._fitRows(titleHeight, fontSize, boxWidth, itemHeight) + 10;
    } else {
      height = this.maxHeight;
      width = this._fitCols(titleHeight, labelFont, boxWidth, itemHeight) + 10;
    }
    this.width = Math.min(width, options.maxWidth || this.maxWidth);
    this.height = Math.min(height, options.maxHeight || this.maxHeight);
  }
  _fitRows(titleHeight, fontSize, boxWidth, itemHeight) {
    const {
      ctx,
      maxWidth,
      options: {
        labels: {
          padding
        }
      }
    } = this;
    const hitboxes = this.legendHitBoxes = [];
    const lineWidths = this.lineWidths = [0];
    const lineHeight = itemHeight + padding;
    let totalHeight = titleHeight;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    let row = -1;
    let top = -lineHeight;
    this.legendItems.forEach((legendItem, i) => {
      const itemWidth = boxWidth + fontSize / 2 + ctx.measureText(legendItem.text).width;
      if (i === 0 || lineWidths[lineWidths.length - 1] + itemWidth + 2 * padding > maxWidth) {
        totalHeight += lineHeight;
        lineWidths[lineWidths.length - (i > 0 ? 0 : 1)] = 0;
        top += lineHeight;
        row++;
      }
      hitboxes[i] = {
        left: 0,
        top,
        row,
        width: itemWidth,
        height: itemHeight
      };
      lineWidths[lineWidths.length - 1] += itemWidth + padding;
    });
    return totalHeight;
  }
  _fitCols(titleHeight, labelFont, boxWidth, _itemHeight) {
    const {
      ctx,
      maxHeight,
      options: {
        labels: {
          padding
        }
      }
    } = this;
    const hitboxes = this.legendHitBoxes = [];
    const columnSizes = this.columnSizes = [];
    const heightLimit = maxHeight - titleHeight;
    let totalWidth = padding;
    let currentColWidth = 0;
    let currentColHeight = 0;
    let left = 0;
    let col = 0;
    this.legendItems.forEach((legendItem, i) => {
      const {
        itemWidth,
        itemHeight
      } = calculateItemSize(boxWidth, labelFont, ctx, legendItem, _itemHeight);
      if (i > 0 && currentColHeight + itemHeight + 2 * padding > heightLimit) {
        totalWidth += currentColWidth + padding;
        columnSizes.push({
          width: currentColWidth,
          height: currentColHeight
        });
        left += currentColWidth + padding;
        col++;
        currentColWidth = currentColHeight = 0;
      }
      hitboxes[i] = {
        left,
        top: currentColHeight,
        col,
        width: itemWidth,
        height: itemHeight
      };
      currentColWidth = Math.max(currentColWidth, itemWidth);
      currentColHeight += itemHeight + padding;
    });
    totalWidth += currentColWidth;
    columnSizes.push({
      width: currentColWidth,
      height: currentColHeight
    });
    return totalWidth;
  }
  adjustHitBoxes() {
    if (!this.options.display) {
      return;
    }
    const titleHeight = this._computeTitleHeight();
    const {
      legendHitBoxes: hitboxes,
      options: {
        align,
        labels: {
          padding
        },
        rtl
      }
    } = this;
    const rtlHelper = getRtlAdapter(rtl, this.left, this.width);
    if (this.isHorizontal()) {
      let row = 0;
      let left = _alignStartEnd(align, this.left + padding, this.right - this.lineWidths[row]);
      for (const hitbox of hitboxes) {
        if (row !== hitbox.row) {
          row = hitbox.row;
          left = _alignStartEnd(align, this.left + padding, this.right - this.lineWidths[row]);
        }
        hitbox.top += this.top + titleHeight + padding;
        hitbox.left = rtlHelper.leftForLtr(rtlHelper.x(left), hitbox.width);
        left += hitbox.width + padding;
      }
    } else {
      let col = 0;
      let top = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - this.columnSizes[col].height);
      for (const hitbox of hitboxes) {
        if (hitbox.col !== col) {
          col = hitbox.col;
          top = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - this.columnSizes[col].height);
        }
        hitbox.top = top;
        hitbox.left += this.left + padding;
        hitbox.left = rtlHelper.leftForLtr(rtlHelper.x(hitbox.left), hitbox.width);
        top += hitbox.height + padding;
      }
    }
  }
  isHorizontal() {
    return this.options.position === "top" || this.options.position === "bottom";
  }
  draw() {
    if (this.options.display) {
      const ctx = this.ctx;
      clipArea(ctx, this);
      this._draw();
      unclipArea(ctx);
    }
  }
  _draw() {
    const {
      options: opts,
      columnSizes,
      lineWidths,
      ctx
    } = this;
    const {
      align,
      labels: labelOpts
    } = opts;
    const defaultColor = defaults.color;
    const rtlHelper = getRtlAdapter(opts.rtl, this.left, this.width);
    const labelFont = toFont(labelOpts.font);
    const {
      padding
    } = labelOpts;
    const fontSize = labelFont.size;
    const halfFontSize = fontSize / 2;
    let cursor;
    this.drawTitle();
    ctx.textAlign = rtlHelper.textAlign("left");
    ctx.textBaseline = "middle";
    ctx.lineWidth = 0.5;
    ctx.font = labelFont.string;
    const {
      boxWidth,
      boxHeight,
      itemHeight
    } = getBoxSize(labelOpts, fontSize);
    const drawLegendBox = function(x, y, legendItem) {
      if (isNaN(boxWidth) || boxWidth <= 0 || isNaN(boxHeight) || boxHeight < 0) {
        return;
      }
      ctx.save();
      const lineWidth = valueOrDefault(legendItem.lineWidth, 1);
      ctx.fillStyle = valueOrDefault(legendItem.fillStyle, defaultColor);
      ctx.lineCap = valueOrDefault(legendItem.lineCap, "butt");
      ctx.lineDashOffset = valueOrDefault(legendItem.lineDashOffset, 0);
      ctx.lineJoin = valueOrDefault(legendItem.lineJoin, "miter");
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = valueOrDefault(legendItem.strokeStyle, defaultColor);
      ctx.setLineDash(valueOrDefault(legendItem.lineDash, []));
      if (labelOpts.usePointStyle) {
        const drawOptions = {
          radius: boxHeight * Math.SQRT2 / 2,
          pointStyle: legendItem.pointStyle,
          rotation: legendItem.rotation,
          borderWidth: lineWidth
        };
        const centerX = rtlHelper.xPlus(x, boxWidth / 2);
        const centerY = y + halfFontSize;
        drawPointLegend(ctx, drawOptions, centerX, centerY, labelOpts.pointStyleWidth && boxWidth);
      } else {
        const yBoxTop = y + Math.max((fontSize - boxHeight) / 2, 0);
        const xBoxLeft = rtlHelper.leftForLtr(x, boxWidth);
        const borderRadius = toTRBLCorners(legendItem.borderRadius);
        ctx.beginPath();
        if (Object.values(borderRadius).some((v) => v !== 0)) {
          addRoundedRectPath(ctx, {
            x: xBoxLeft,
            y: yBoxTop,
            w: boxWidth,
            h: boxHeight,
            radius: borderRadius
          });
        } else {
          ctx.rect(xBoxLeft, yBoxTop, boxWidth, boxHeight);
        }
        ctx.fill();
        if (lineWidth !== 0) {
          ctx.stroke();
        }
      }
      ctx.restore();
    };
    const fillText = function(x, y, legendItem) {
      renderText(ctx, legendItem.text, x, y + itemHeight / 2, labelFont, {
        strikethrough: legendItem.hidden,
        textAlign: rtlHelper.textAlign(legendItem.textAlign)
      });
    };
    const isHorizontal = this.isHorizontal();
    const titleHeight = this._computeTitleHeight();
    if (isHorizontal) {
      cursor = {
        x: _alignStartEnd(align, this.left + padding, this.right - lineWidths[0]),
        y: this.top + padding + titleHeight,
        line: 0
      };
    } else {
      cursor = {
        x: this.left + padding,
        y: _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - columnSizes[0].height),
        line: 0
      };
    }
    overrideTextDirection(this.ctx, opts.textDirection);
    const lineHeight = itemHeight + padding;
    this.legendItems.forEach((legendItem, i) => {
      ctx.strokeStyle = legendItem.fontColor;
      ctx.fillStyle = legendItem.fontColor;
      const textWidth = ctx.measureText(legendItem.text).width;
      const textAlign = rtlHelper.textAlign(legendItem.textAlign || (legendItem.textAlign = labelOpts.textAlign));
      const width = boxWidth + halfFontSize + textWidth;
      let x = cursor.x;
      let y = cursor.y;
      rtlHelper.setWidth(this.width);
      if (isHorizontal) {
        if (i > 0 && x + width + padding > this.right) {
          y = cursor.y += lineHeight;
          cursor.line++;
          x = cursor.x = _alignStartEnd(align, this.left + padding, this.right - lineWidths[cursor.line]);
        }
      } else if (i > 0 && y + lineHeight > this.bottom) {
        x = cursor.x = x + columnSizes[cursor.line].width + padding;
        cursor.line++;
        y = cursor.y = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - columnSizes[cursor.line].height);
      }
      const realX = rtlHelper.x(x);
      drawLegendBox(realX, y, legendItem);
      x = _textX(textAlign, x + boxWidth + halfFontSize, isHorizontal ? x + width : this.right, opts.rtl);
      fillText(rtlHelper.x(x), y, legendItem);
      if (isHorizontal) {
        cursor.x += width + padding;
      } else if (typeof legendItem.text !== "string") {
        const fontLineHeight = labelFont.lineHeight;
        cursor.y += calculateLegendItemHeight(legendItem, fontLineHeight) + padding;
      } else {
        cursor.y += lineHeight;
      }
    });
    restoreTextDirection(this.ctx, opts.textDirection);
  }
  drawTitle() {
    const opts = this.options;
    const titleOpts = opts.title;
    const titleFont = toFont(titleOpts.font);
    const titlePadding = toPadding(titleOpts.padding);
    if (!titleOpts.display) {
      return;
    }
    const rtlHelper = getRtlAdapter(opts.rtl, this.left, this.width);
    const ctx = this.ctx;
    const position = titleOpts.position;
    const halfFontSize = titleFont.size / 2;
    const topPaddingPlusHalfFontSize = titlePadding.top + halfFontSize;
    let y;
    let left = this.left;
    let maxWidth = this.width;
    if (this.isHorizontal()) {
      maxWidth = Math.max(...this.lineWidths);
      y = this.top + topPaddingPlusHalfFontSize;
      left = _alignStartEnd(opts.align, left, this.right - maxWidth);
    } else {
      const maxHeight = this.columnSizes.reduce((acc, size) => Math.max(acc, size.height), 0);
      y = topPaddingPlusHalfFontSize + _alignStartEnd(opts.align, this.top, this.bottom - maxHeight - opts.labels.padding - this._computeTitleHeight());
    }
    const x = _alignStartEnd(position, left, left + maxWidth);
    ctx.textAlign = rtlHelper.textAlign(_toLeftRightCenter(position));
    ctx.textBaseline = "middle";
    ctx.strokeStyle = titleOpts.color;
    ctx.fillStyle = titleOpts.color;
    ctx.font = titleFont.string;
    renderText(ctx, titleOpts.text, x, y, titleFont);
  }
  _computeTitleHeight() {
    const titleOpts = this.options.title;
    const titleFont = toFont(titleOpts.font);
    const titlePadding = toPadding(titleOpts.padding);
    return titleOpts.display ? titleFont.lineHeight + titlePadding.height : 0;
  }
  _getLegendItemAt(x, y) {
    let i, hitBox, lh;
    if (_isBetween(x, this.left, this.right) && _isBetween(y, this.top, this.bottom)) {
      lh = this.legendHitBoxes;
      for (i = 0; i < lh.length; ++i) {
        hitBox = lh[i];
        if (_isBetween(x, hitBox.left, hitBox.left + hitBox.width) && _isBetween(y, hitBox.top, hitBox.top + hitBox.height)) {
          return this.legendItems[i];
        }
      }
    }
    return null;
  }
  handleEvent(e) {
    const opts = this.options;
    if (!isListened(e.type, opts)) {
      return;
    }
    const hoveredItem = this._getLegendItemAt(e.x, e.y);
    if (e.type === "mousemove" || e.type === "mouseout") {
      const previous = this._hoveredItem;
      const sameItem = itemsEqual(previous, hoveredItem);
      if (previous && !sameItem) {
        callback(opts.onLeave, [e, previous, this], this);
      }
      this._hoveredItem = hoveredItem;
      if (hoveredItem && !sameItem) {
        callback(opts.onHover, [e, hoveredItem, this], this);
      }
    } else if (hoveredItem) {
      callback(opts.onClick, [e, hoveredItem, this], this);
    }
  }
};
function calculateItemSize(boxWidth, labelFont, ctx, legendItem, _itemHeight) {
  const itemWidth = calculateItemWidth(legendItem, boxWidth, labelFont, ctx);
  const itemHeight = calculateItemHeight(_itemHeight, legendItem, labelFont.lineHeight);
  return {
    itemWidth,
    itemHeight
  };
}
function calculateItemWidth(legendItem, boxWidth, labelFont, ctx) {
  let legendItemText = legendItem.text;
  if (legendItemText && typeof legendItemText !== "string") {
    legendItemText = legendItemText.reduce((a, b) => a.length > b.length ? a : b);
  }
  return boxWidth + labelFont.size / 2 + ctx.measureText(legendItemText).width;
}
function calculateItemHeight(_itemHeight, legendItem, fontLineHeight) {
  let itemHeight = _itemHeight;
  if (typeof legendItem.text !== "string") {
    itemHeight = calculateLegendItemHeight(legendItem, fontLineHeight);
  }
  return itemHeight;
}
function calculateLegendItemHeight(legendItem, fontLineHeight) {
  const labelHeight = legendItem.text ? legendItem.text.length : 0;
  return fontLineHeight * labelHeight;
}
function isListened(type, opts) {
  if ((type === "mousemove" || type === "mouseout") && (opts.onHover || opts.onLeave)) {
    return true;
  }
  if (opts.onClick && (type === "click" || type === "mouseup")) {
    return true;
  }
  return false;
}
var plugin_legend = {
  id: "legend",
  _element: Legend,
  start(chart, _args, options) {
    const legend = chart.legend = new Legend({
      ctx: chart.ctx,
      options,
      chart
    });
    layouts.configure(chart, legend, options);
    layouts.addBox(chart, legend);
  },
  stop(chart) {
    layouts.removeBox(chart, chart.legend);
    delete chart.legend;
  },
  beforeUpdate(chart, _args, options) {
    const legend = chart.legend;
    layouts.configure(chart, legend, options);
    legend.options = options;
  },
  afterUpdate(chart) {
    const legend = chart.legend;
    legend.buildLabels();
    legend.adjustHitBoxes();
  },
  afterEvent(chart, args) {
    if (!args.replay) {
      chart.legend.handleEvent(args.event);
    }
  },
  defaults: {
    display: true,
    position: "top",
    align: "center",
    fullSize: true,
    reverse: false,
    weight: 1e3,
    onClick(e, legendItem, legend) {
      const index2 = legendItem.datasetIndex;
      const ci = legend.chart;
      if (ci.isDatasetVisible(index2)) {
        ci.hide(index2);
        legendItem.hidden = true;
      } else {
        ci.show(index2);
        legendItem.hidden = false;
      }
    },
    onHover: null,
    onLeave: null,
    labels: {
      color: (ctx) => ctx.chart.options.color,
      boxWidth: 40,
      padding: 10,
      generateLabels(chart) {
        const datasets = chart.data.datasets;
        const {
          labels: {
            usePointStyle,
            pointStyle,
            textAlign,
            color: color2,
            useBorderRadius,
            borderRadius
          }
        } = chart.legend.options;
        return chart._getSortedDatasetMetas().map((meta) => {
          const style = meta.controller.getStyle(usePointStyle ? 0 : void 0);
          const borderWidth = toPadding(style.borderWidth);
          return {
            text: datasets[meta.index].label,
            fillStyle: style.backgroundColor,
            fontColor: color2,
            hidden: !meta.visible,
            lineCap: style.borderCapStyle,
            lineDash: style.borderDash,
            lineDashOffset: style.borderDashOffset,
            lineJoin: style.borderJoinStyle,
            lineWidth: (borderWidth.width + borderWidth.height) / 4,
            strokeStyle: style.borderColor,
            pointStyle: pointStyle || style.pointStyle,
            rotation: style.rotation,
            textAlign: textAlign || style.textAlign,
            borderRadius: useBorderRadius && (borderRadius || style.borderRadius),
            datasetIndex: meta.index
          };
        }, this);
      }
    },
    title: {
      color: (ctx) => ctx.chart.options.color,
      display: false,
      position: "center",
      text: ""
    }
  },
  descriptors: {
    _scriptable: (name) => !name.startsWith("on"),
    labels: {
      _scriptable: (name) => !["generateLabels", "filter", "sort"].includes(name)
    }
  }
};
var Title = class extends Element {
  constructor(config) {
    super();
    this.chart = config.chart;
    this.options = config.options;
    this.ctx = config.ctx;
    this._padding = void 0;
    this.top = void 0;
    this.bottom = void 0;
    this.left = void 0;
    this.right = void 0;
    this.width = void 0;
    this.height = void 0;
    this.position = void 0;
    this.weight = void 0;
    this.fullSize = void 0;
  }
  update(maxWidth, maxHeight) {
    const opts = this.options;
    this.left = 0;
    this.top = 0;
    if (!opts.display) {
      this.width = this.height = this.right = this.bottom = 0;
      return;
    }
    this.width = this.right = maxWidth;
    this.height = this.bottom = maxHeight;
    const lineCount = isArray(opts.text) ? opts.text.length : 1;
    this._padding = toPadding(opts.padding);
    const textSize = lineCount * toFont(opts.font).lineHeight + this._padding.height;
    if (this.isHorizontal()) {
      this.height = textSize;
    } else {
      this.width = textSize;
    }
  }
  isHorizontal() {
    const pos = this.options.position;
    return pos === "top" || pos === "bottom";
  }
  _drawArgs(offset) {
    const {
      top,
      left,
      bottom,
      right,
      options
    } = this;
    const align = options.align;
    let rotation = 0;
    let maxWidth, titleX, titleY;
    if (this.isHorizontal()) {
      titleX = _alignStartEnd(align, left, right);
      titleY = top + offset;
      maxWidth = right - left;
    } else {
      if (options.position === "left") {
        titleX = left + offset;
        titleY = _alignStartEnd(align, bottom, top);
        rotation = PI * -0.5;
      } else {
        titleX = right - offset;
        titleY = _alignStartEnd(align, top, bottom);
        rotation = PI * 0.5;
      }
      maxWidth = bottom - top;
    }
    return {
      titleX,
      titleY,
      maxWidth,
      rotation
    };
  }
  draw() {
    const ctx = this.ctx;
    const opts = this.options;
    if (!opts.display) {
      return;
    }
    const fontOpts = toFont(opts.font);
    const lineHeight = fontOpts.lineHeight;
    const offset = lineHeight / 2 + this._padding.top;
    const {
      titleX,
      titleY,
      maxWidth,
      rotation
    } = this._drawArgs(offset);
    renderText(ctx, opts.text, 0, 0, fontOpts, {
      color: opts.color,
      maxWidth,
      rotation,
      textAlign: _toLeftRightCenter(opts.align),
      textBaseline: "middle",
      translation: [titleX, titleY]
    });
  }
};
function createTitle(chart, titleOpts) {
  const title = new Title({
    ctx: chart.ctx,
    options: titleOpts,
    chart
  });
  layouts.configure(chart, title, titleOpts);
  layouts.addBox(chart, title);
  chart.titleBlock = title;
}
var plugin_title = {
  id: "title",
  _element: Title,
  start(chart, _args, options) {
    createTitle(chart, options);
  },
  stop(chart) {
    const titleBlock = chart.titleBlock;
    layouts.removeBox(chart, titleBlock);
    delete chart.titleBlock;
  },
  beforeUpdate(chart, _args, options) {
    const title = chart.titleBlock;
    layouts.configure(chart, title, options);
    title.options = options;
  },
  defaults: {
    align: "center",
    display: false,
    font: {
      weight: "bold"
    },
    fullSize: true,
    padding: 10,
    position: "top",
    text: "",
    weight: 2e3
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: true,
    _indexable: false
  }
};
var map3 = /* @__PURE__ */ new WeakMap();
var plugin_subtitle = {
  id: "subtitle",
  start(chart, _args, options) {
    const title = new Title({
      ctx: chart.ctx,
      options,
      chart
    });
    layouts.configure(chart, title, options);
    layouts.addBox(chart, title);
    map3.set(chart, title);
  },
  stop(chart) {
    layouts.removeBox(chart, map3.get(chart));
    map3.delete(chart);
  },
  beforeUpdate(chart, _args, options) {
    const title = map3.get(chart);
    layouts.configure(chart, title, options);
    title.options = options;
  },
  defaults: {
    align: "center",
    display: false,
    font: {
      weight: "normal"
    },
    fullSize: true,
    padding: 0,
    position: "top",
    text: "",
    weight: 1500
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: true,
    _indexable: false
  }
};
var positioners = {
  average(items) {
    if (!items.length) {
      return false;
    }
    let i, len;
    let xSet = /* @__PURE__ */ new Set();
    let y = 0;
    let count = 0;
    for (i = 0, len = items.length; i < len; ++i) {
      const el = items[i].element;
      if (el && el.hasValue()) {
        const pos = el.tooltipPosition();
        xSet.add(pos.x);
        y += pos.y;
        ++count;
      }
    }
    if (count === 0 || xSet.size === 0) {
      return false;
    }
    const xAverage = [...xSet].reduce((a, b) => a + b) / xSet.size;
    return {
      x: xAverage,
      y: y / count
    };
  },
  nearest(items, eventPosition) {
    if (!items.length) {
      return false;
    }
    let x = eventPosition.x;
    let y = eventPosition.y;
    let minDistance = Number.POSITIVE_INFINITY;
    let i, len, nearestElement;
    for (i = 0, len = items.length; i < len; ++i) {
      const el = items[i].element;
      if (el && el.hasValue()) {
        const center = el.getCenterPoint();
        const d = distanceBetweenPoints(eventPosition, center);
        if (d < minDistance) {
          minDistance = d;
          nearestElement = el;
        }
      }
    }
    if (nearestElement) {
      const tp = nearestElement.tooltipPosition();
      x = tp.x;
      y = tp.y;
    }
    return {
      x,
      y
    };
  }
};
function pushOrConcat(base, toPush) {
  if (toPush) {
    if (isArray(toPush)) {
      Array.prototype.push.apply(base, toPush);
    } else {
      base.push(toPush);
    }
  }
  return base;
}
function splitNewlines(str) {
  if ((typeof str === "string" || str instanceof String) && str.indexOf("\n") > -1) {
    return str.split("\n");
  }
  return str;
}
function createTooltipItem(chart, item) {
  const {
    element,
    datasetIndex,
    index: index2
  } = item;
  const controller = chart.getDatasetMeta(datasetIndex).controller;
  const {
    label,
    value
  } = controller.getLabelAndValue(index2);
  return {
    chart,
    label,
    parsed: controller.getParsed(index2),
    raw: chart.data.datasets[datasetIndex].data[index2],
    formattedValue: value,
    dataset: controller.getDataset(),
    dataIndex: index2,
    datasetIndex,
    element
  };
}
function getTooltipSize(tooltip, options) {
  const ctx = tooltip.chart.ctx;
  const {
    body,
    footer,
    title
  } = tooltip;
  const {
    boxWidth,
    boxHeight
  } = options;
  const bodyFont = toFont(options.bodyFont);
  const titleFont = toFont(options.titleFont);
  const footerFont = toFont(options.footerFont);
  const titleLineCount = title.length;
  const footerLineCount = footer.length;
  const bodyLineItemCount = body.length;
  const padding = toPadding(options.padding);
  let height = padding.height;
  let width = 0;
  let combinedBodyLength = body.reduce((count, bodyItem) => count + bodyItem.before.length + bodyItem.lines.length + bodyItem.after.length, 0);
  combinedBodyLength += tooltip.beforeBody.length + tooltip.afterBody.length;
  if (titleLineCount) {
    height += titleLineCount * titleFont.lineHeight + (titleLineCount - 1) * options.titleSpacing + options.titleMarginBottom;
  }
  if (combinedBodyLength) {
    const bodyLineHeight = options.displayColors ? Math.max(boxHeight, bodyFont.lineHeight) : bodyFont.lineHeight;
    height += bodyLineItemCount * bodyLineHeight + (combinedBodyLength - bodyLineItemCount) * bodyFont.lineHeight + (combinedBodyLength - 1) * options.bodySpacing;
  }
  if (footerLineCount) {
    height += options.footerMarginTop + footerLineCount * footerFont.lineHeight + (footerLineCount - 1) * options.footerSpacing;
  }
  let widthPadding = 0;
  const maxLineWidth = function(line) {
    width = Math.max(width, ctx.measureText(line).width + widthPadding);
  };
  ctx.save();
  ctx.font = titleFont.string;
  each(tooltip.title, maxLineWidth);
  ctx.font = bodyFont.string;
  each(tooltip.beforeBody.concat(tooltip.afterBody), maxLineWidth);
  widthPadding = options.displayColors ? boxWidth + 2 + options.boxPadding : 0;
  each(body, (bodyItem) => {
    each(bodyItem.before, maxLineWidth);
    each(bodyItem.lines, maxLineWidth);
    each(bodyItem.after, maxLineWidth);
  });
  widthPadding = 0;
  ctx.font = footerFont.string;
  each(tooltip.footer, maxLineWidth);
  ctx.restore();
  width += padding.width;
  return {
    width,
    height
  };
}
function determineYAlign(chart, size) {
  const {
    y,
    height
  } = size;
  if (y < height / 2) {
    return "top";
  } else if (y > chart.height - height / 2) {
    return "bottom";
  }
  return "center";
}
function doesNotFitWithAlign(xAlign, chart, options, size) {
  const {
    x,
    width
  } = size;
  const caret = options.caretSize + options.caretPadding;
  if (xAlign === "left" && x + width + caret > chart.width) {
    return true;
  }
  if (xAlign === "right" && x - width - caret < 0) {
    return true;
  }
}
function determineXAlign(chart, options, size, yAlign) {
  const {
    x,
    width
  } = size;
  const {
    width: chartWidth,
    chartArea: {
      left,
      right
    }
  } = chart;
  let xAlign = "center";
  if (yAlign === "center") {
    xAlign = x <= (left + right) / 2 ? "left" : "right";
  } else if (x <= width / 2) {
    xAlign = "left";
  } else if (x >= chartWidth - width / 2) {
    xAlign = "right";
  }
  if (doesNotFitWithAlign(xAlign, chart, options, size)) {
    xAlign = "center";
  }
  return xAlign;
}
function determineAlignment(chart, options, size) {
  const yAlign = size.yAlign || options.yAlign || determineYAlign(chart, size);
  return {
    xAlign: size.xAlign || options.xAlign || determineXAlign(chart, options, size, yAlign),
    yAlign
  };
}
function alignX(size, xAlign) {
  let {
    x,
    width
  } = size;
  if (xAlign === "right") {
    x -= width;
  } else if (xAlign === "center") {
    x -= width / 2;
  }
  return x;
}
function alignY(size, yAlign, paddingAndSize) {
  let {
    y,
    height
  } = size;
  if (yAlign === "top") {
    y += paddingAndSize;
  } else if (yAlign === "bottom") {
    y -= height + paddingAndSize;
  } else {
    y -= height / 2;
  }
  return y;
}
function getBackgroundPoint(options, size, alignment, chart) {
  const {
    caretSize,
    caretPadding,
    cornerRadius
  } = options;
  const {
    xAlign,
    yAlign
  } = alignment;
  const paddingAndSize = caretSize + caretPadding;
  const {
    topLeft,
    topRight,
    bottomLeft,
    bottomRight
  } = toTRBLCorners(cornerRadius);
  let x = alignX(size, xAlign);
  const y = alignY(size, yAlign, paddingAndSize);
  if (yAlign === "center") {
    if (xAlign === "left") {
      x += paddingAndSize;
    } else if (xAlign === "right") {
      x -= paddingAndSize;
    }
  } else if (xAlign === "left") {
    x -= Math.max(topLeft, bottomLeft) + caretSize;
  } else if (xAlign === "right") {
    x += Math.max(topRight, bottomRight) + caretSize;
  }
  return {
    x: _limitValue(x, 0, chart.width - size.width),
    y: _limitValue(y, 0, chart.height - size.height)
  };
}
function getAlignedX(tooltip, align, options) {
  const padding = toPadding(options.padding);
  return align === "center" ? tooltip.x + tooltip.width / 2 : align === "right" ? tooltip.x + tooltip.width - padding.right : tooltip.x + padding.left;
}
function getBeforeAfterBodyLines(callback2) {
  return pushOrConcat([], splitNewlines(callback2));
}
function createTooltipContext(parent, tooltip, tooltipItems) {
  return createContext(parent, {
    tooltip,
    tooltipItems,
    type: "tooltip"
  });
}
function overrideCallbacks(callbacks, context) {
  const override = context && context.dataset && context.dataset.tooltip && context.dataset.tooltip.callbacks;
  return override ? callbacks.override(override) : callbacks;
}
var defaultCallbacks = {
  beforeTitle: noop,
  title(tooltipItems) {
    if (tooltipItems.length > 0) {
      const item = tooltipItems[0];
      const labels = item.chart.data.labels;
      const labelCount = labels ? labels.length : 0;
      if (this && this.options && this.options.mode === "dataset") {
        return item.dataset.label || "";
      } else if (item.label) {
        return item.label;
      } else if (labelCount > 0 && item.dataIndex < labelCount) {
        return labels[item.dataIndex];
      }
    }
    return "";
  },
  afterTitle: noop,
  beforeBody: noop,
  beforeLabel: noop,
  label(tooltipItem) {
    if (this && this.options && this.options.mode === "dataset") {
      return tooltipItem.label + ": " + tooltipItem.formattedValue || tooltipItem.formattedValue;
    }
    let label = tooltipItem.dataset.label || "";
    if (label) {
      label += ": ";
    }
    const value = tooltipItem.formattedValue;
    if (!isNullOrUndef(value)) {
      label += value;
    }
    return label;
  },
  labelColor(tooltipItem) {
    const meta = tooltipItem.chart.getDatasetMeta(tooltipItem.datasetIndex);
    const options = meta.controller.getStyle(tooltipItem.dataIndex);
    return {
      borderColor: options.borderColor,
      backgroundColor: options.backgroundColor,
      borderWidth: options.borderWidth,
      borderDash: options.borderDash,
      borderDashOffset: options.borderDashOffset,
      borderRadius: 0
    };
  },
  labelTextColor() {
    return this.options.bodyColor;
  },
  labelPointStyle(tooltipItem) {
    const meta = tooltipItem.chart.getDatasetMeta(tooltipItem.datasetIndex);
    const options = meta.controller.getStyle(tooltipItem.dataIndex);
    return {
      pointStyle: options.pointStyle,
      rotation: options.rotation
    };
  },
  afterLabel: noop,
  afterBody: noop,
  beforeFooter: noop,
  footer: noop,
  afterFooter: noop
};
function invokeCallbackWithFallback(callbacks, name, ctx, arg) {
  const result = callbacks[name].call(ctx, arg);
  if (typeof result === "undefined") {
    return defaultCallbacks[name].call(ctx, arg);
  }
  return result;
}
var Tooltip = class extends Element {
  static positioners = positioners;
  constructor(config) {
    super();
    this.opacity = 0;
    this._active = [];
    this._eventPosition = void 0;
    this._size = void 0;
    this._cachedAnimations = void 0;
    this._tooltipItems = [];
    this.$animations = void 0;
    this.$context = void 0;
    this.chart = config.chart;
    this.options = config.options;
    this.dataPoints = void 0;
    this.title = void 0;
    this.beforeBody = void 0;
    this.body = void 0;
    this.afterBody = void 0;
    this.footer = void 0;
    this.xAlign = void 0;
    this.yAlign = void 0;
    this.x = void 0;
    this.y = void 0;
    this.height = void 0;
    this.width = void 0;
    this.caretX = void 0;
    this.caretY = void 0;
    this.labelColors = void 0;
    this.labelPointStyles = void 0;
    this.labelTextColors = void 0;
  }
  initialize(options) {
    this.options = options;
    this._cachedAnimations = void 0;
    this.$context = void 0;
  }
  _resolveAnimations() {
    const cached = this._cachedAnimations;
    if (cached) {
      return cached;
    }
    const chart = this.chart;
    const options = this.options.setContext(this.getContext());
    const opts = options.enabled && chart.options.animation && options.animations;
    const animations = new Animations(this.chart, opts);
    if (opts._cacheable) {
      this._cachedAnimations = Object.freeze(animations);
    }
    return animations;
  }
  getContext() {
    return this.$context || (this.$context = createTooltipContext(this.chart.getContext(), this, this._tooltipItems));
  }
  getTitle(context, options) {
    const {
      callbacks
    } = options;
    const beforeTitle = invokeCallbackWithFallback(callbacks, "beforeTitle", this, context);
    const title = invokeCallbackWithFallback(callbacks, "title", this, context);
    const afterTitle = invokeCallbackWithFallback(callbacks, "afterTitle", this, context);
    let lines = [];
    lines = pushOrConcat(lines, splitNewlines(beforeTitle));
    lines = pushOrConcat(lines, splitNewlines(title));
    lines = pushOrConcat(lines, splitNewlines(afterTitle));
    return lines;
  }
  getBeforeBody(tooltipItems, options) {
    return getBeforeAfterBodyLines(invokeCallbackWithFallback(options.callbacks, "beforeBody", this, tooltipItems));
  }
  getBody(tooltipItems, options) {
    const {
      callbacks
    } = options;
    const bodyItems = [];
    each(tooltipItems, (context) => {
      const bodyItem = {
        before: [],
        lines: [],
        after: []
      };
      const scoped = overrideCallbacks(callbacks, context);
      pushOrConcat(bodyItem.before, splitNewlines(invokeCallbackWithFallback(scoped, "beforeLabel", this, context)));
      pushOrConcat(bodyItem.lines, invokeCallbackWithFallback(scoped, "label", this, context));
      pushOrConcat(bodyItem.after, splitNewlines(invokeCallbackWithFallback(scoped, "afterLabel", this, context)));
      bodyItems.push(bodyItem);
    });
    return bodyItems;
  }
  getAfterBody(tooltipItems, options) {
    return getBeforeAfterBodyLines(invokeCallbackWithFallback(options.callbacks, "afterBody", this, tooltipItems));
  }
  getFooter(tooltipItems, options) {
    const {
      callbacks
    } = options;
    const beforeFooter = invokeCallbackWithFallback(callbacks, "beforeFooter", this, tooltipItems);
    const footer = invokeCallbackWithFallback(callbacks, "footer", this, tooltipItems);
    const afterFooter = invokeCallbackWithFallback(callbacks, "afterFooter", this, tooltipItems);
    let lines = [];
    lines = pushOrConcat(lines, splitNewlines(beforeFooter));
    lines = pushOrConcat(lines, splitNewlines(footer));
    lines = pushOrConcat(lines, splitNewlines(afterFooter));
    return lines;
  }
  _createItems(options) {
    const active = this._active;
    const data = this.chart.data;
    const labelColors = [];
    const labelPointStyles = [];
    const labelTextColors = [];
    let tooltipItems = [];
    let i, len;
    for (i = 0, len = active.length; i < len; ++i) {
      tooltipItems.push(createTooltipItem(this.chart, active[i]));
    }
    if (options.filter) {
      tooltipItems = tooltipItems.filter((element, index2, array) => options.filter(element, index2, array, data));
    }
    if (options.itemSort) {
      tooltipItems = tooltipItems.sort((a, b) => options.itemSort(a, b, data));
    }
    each(tooltipItems, (context) => {
      const scoped = overrideCallbacks(options.callbacks, context);
      labelColors.push(invokeCallbackWithFallback(scoped, "labelColor", this, context));
      labelPointStyles.push(invokeCallbackWithFallback(scoped, "labelPointStyle", this, context));
      labelTextColors.push(invokeCallbackWithFallback(scoped, "labelTextColor", this, context));
    });
    this.labelColors = labelColors;
    this.labelPointStyles = labelPointStyles;
    this.labelTextColors = labelTextColors;
    this.dataPoints = tooltipItems;
    return tooltipItems;
  }
  update(changed, replay) {
    const options = this.options.setContext(this.getContext());
    const active = this._active;
    let properties;
    let tooltipItems = [];
    if (!active.length) {
      if (this.opacity !== 0) {
        properties = {
          opacity: 0
        };
      }
    } else {
      const position = positioners[options.position].call(this, active, this._eventPosition);
      tooltipItems = this._createItems(options);
      this.title = this.getTitle(tooltipItems, options);
      this.beforeBody = this.getBeforeBody(tooltipItems, options);
      this.body = this.getBody(tooltipItems, options);
      this.afterBody = this.getAfterBody(tooltipItems, options);
      this.footer = this.getFooter(tooltipItems, options);
      const size = this._size = getTooltipSize(this, options);
      const positionAndSize = Object.assign({}, position, size);
      const alignment = determineAlignment(this.chart, options, positionAndSize);
      const backgroundPoint = getBackgroundPoint(options, positionAndSize, alignment, this.chart);
      this.xAlign = alignment.xAlign;
      this.yAlign = alignment.yAlign;
      properties = {
        opacity: 1,
        x: backgroundPoint.x,
        y: backgroundPoint.y,
        width: size.width,
        height: size.height,
        caretX: position.x,
        caretY: position.y
      };
    }
    this._tooltipItems = tooltipItems;
    this.$context = void 0;
    if (properties) {
      this._resolveAnimations().update(this, properties);
    }
    if (changed && options.external) {
      options.external.call(this, {
        chart: this.chart,
        tooltip: this,
        replay
      });
    }
  }
  drawCaret(tooltipPoint, ctx, size, options) {
    const caretPosition = this.getCaretPosition(tooltipPoint, size, options);
    ctx.lineTo(caretPosition.x1, caretPosition.y1);
    ctx.lineTo(caretPosition.x2, caretPosition.y2);
    ctx.lineTo(caretPosition.x3, caretPosition.y3);
  }
  getCaretPosition(tooltipPoint, size, options) {
    const {
      xAlign,
      yAlign
    } = this;
    const {
      caretSize,
      cornerRadius
    } = options;
    const {
      topLeft,
      topRight,
      bottomLeft,
      bottomRight
    } = toTRBLCorners(cornerRadius);
    const {
      x: ptX,
      y: ptY
    } = tooltipPoint;
    const {
      width,
      height
    } = size;
    let x1, x2, x3, y1, y2, y3;
    if (yAlign === "center") {
      y2 = ptY + height / 2;
      if (xAlign === "left") {
        x1 = ptX;
        x2 = x1 - caretSize;
        y1 = y2 + caretSize;
        y3 = y2 - caretSize;
      } else {
        x1 = ptX + width;
        x2 = x1 + caretSize;
        y1 = y2 - caretSize;
        y3 = y2 + caretSize;
      }
      x3 = x1;
    } else {
      if (xAlign === "left") {
        x2 = ptX + Math.max(topLeft, bottomLeft) + caretSize;
      } else if (xAlign === "right") {
        x2 = ptX + width - Math.max(topRight, bottomRight) - caretSize;
      } else {
        x2 = this.caretX;
      }
      if (yAlign === "top") {
        y1 = ptY;
        y2 = y1 - caretSize;
        x1 = x2 - caretSize;
        x3 = x2 + caretSize;
      } else {
        y1 = ptY + height;
        y2 = y1 + caretSize;
        x1 = x2 + caretSize;
        x3 = x2 - caretSize;
      }
      y3 = y1;
    }
    return {
      x1,
      x2,
      x3,
      y1,
      y2,
      y3
    };
  }
  drawTitle(pt, ctx, options) {
    const title = this.title;
    const length = title.length;
    let titleFont, titleSpacing, i;
    if (length) {
      const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
      pt.x = getAlignedX(this, options.titleAlign, options);
      ctx.textAlign = rtlHelper.textAlign(options.titleAlign);
      ctx.textBaseline = "middle";
      titleFont = toFont(options.titleFont);
      titleSpacing = options.titleSpacing;
      ctx.fillStyle = options.titleColor;
      ctx.font = titleFont.string;
      for (i = 0; i < length; ++i) {
        ctx.fillText(title[i], rtlHelper.x(pt.x), pt.y + titleFont.lineHeight / 2);
        pt.y += titleFont.lineHeight + titleSpacing;
        if (i + 1 === length) {
          pt.y += options.titleMarginBottom - titleSpacing;
        }
      }
    }
  }
  _drawColorBox(ctx, pt, i, rtlHelper, options) {
    const labelColor = this.labelColors[i];
    const labelPointStyle = this.labelPointStyles[i];
    const {
      boxHeight,
      boxWidth
    } = options;
    const bodyFont = toFont(options.bodyFont);
    const colorX = getAlignedX(this, "left", options);
    const rtlColorX = rtlHelper.x(colorX);
    const yOffSet = boxHeight < bodyFont.lineHeight ? (bodyFont.lineHeight - boxHeight) / 2 : 0;
    const colorY = pt.y + yOffSet;
    if (options.usePointStyle) {
      const drawOptions = {
        radius: Math.min(boxWidth, boxHeight) / 2,
        pointStyle: labelPointStyle.pointStyle,
        rotation: labelPointStyle.rotation,
        borderWidth: 1
      };
      const centerX = rtlHelper.leftForLtr(rtlColorX, boxWidth) + boxWidth / 2;
      const centerY = colorY + boxHeight / 2;
      ctx.strokeStyle = options.multiKeyBackground;
      ctx.fillStyle = options.multiKeyBackground;
      drawPoint(ctx, drawOptions, centerX, centerY);
      ctx.strokeStyle = labelColor.borderColor;
      ctx.fillStyle = labelColor.backgroundColor;
      drawPoint(ctx, drawOptions, centerX, centerY);
    } else {
      ctx.lineWidth = isObject(labelColor.borderWidth) ? Math.max(...Object.values(labelColor.borderWidth)) : labelColor.borderWidth || 1;
      ctx.strokeStyle = labelColor.borderColor;
      ctx.setLineDash(labelColor.borderDash || []);
      ctx.lineDashOffset = labelColor.borderDashOffset || 0;
      const outerX = rtlHelper.leftForLtr(rtlColorX, boxWidth);
      const innerX = rtlHelper.leftForLtr(rtlHelper.xPlus(rtlColorX, 1), boxWidth - 2);
      const borderRadius = toTRBLCorners(labelColor.borderRadius);
      if (Object.values(borderRadius).some((v) => v !== 0)) {
        ctx.beginPath();
        ctx.fillStyle = options.multiKeyBackground;
        addRoundedRectPath(ctx, {
          x: outerX,
          y: colorY,
          w: boxWidth,
          h: boxHeight,
          radius: borderRadius
        });
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = labelColor.backgroundColor;
        ctx.beginPath();
        addRoundedRectPath(ctx, {
          x: innerX,
          y: colorY + 1,
          w: boxWidth - 2,
          h: boxHeight - 2,
          radius: borderRadius
        });
        ctx.fill();
      } else {
        ctx.fillStyle = options.multiKeyBackground;
        ctx.fillRect(outerX, colorY, boxWidth, boxHeight);
        ctx.strokeRect(outerX, colorY, boxWidth, boxHeight);
        ctx.fillStyle = labelColor.backgroundColor;
        ctx.fillRect(innerX, colorY + 1, boxWidth - 2, boxHeight - 2);
      }
    }
    ctx.fillStyle = this.labelTextColors[i];
  }
  drawBody(pt, ctx, options) {
    const {
      body
    } = this;
    const {
      bodySpacing,
      bodyAlign,
      displayColors,
      boxHeight,
      boxWidth,
      boxPadding
    } = options;
    const bodyFont = toFont(options.bodyFont);
    let bodyLineHeight = bodyFont.lineHeight;
    let xLinePadding = 0;
    const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
    const fillLineOfText = function(line) {
      ctx.fillText(line, rtlHelper.x(pt.x + xLinePadding), pt.y + bodyLineHeight / 2);
      pt.y += bodyLineHeight + bodySpacing;
    };
    const bodyAlignForCalculation = rtlHelper.textAlign(bodyAlign);
    let bodyItem, textColor, lines, i, j, ilen, jlen;
    ctx.textAlign = bodyAlign;
    ctx.textBaseline = "middle";
    ctx.font = bodyFont.string;
    pt.x = getAlignedX(this, bodyAlignForCalculation, options);
    ctx.fillStyle = options.bodyColor;
    each(this.beforeBody, fillLineOfText);
    xLinePadding = displayColors && bodyAlignForCalculation !== "right" ? bodyAlign === "center" ? boxWidth / 2 + boxPadding : boxWidth + 2 + boxPadding : 0;
    for (i = 0, ilen = body.length; i < ilen; ++i) {
      bodyItem = body[i];
      textColor = this.labelTextColors[i];
      ctx.fillStyle = textColor;
      each(bodyItem.before, fillLineOfText);
      lines = bodyItem.lines;
      if (displayColors && lines.length) {
        this._drawColorBox(ctx, pt, i, rtlHelper, options);
        bodyLineHeight = Math.max(bodyFont.lineHeight, boxHeight);
      }
      for (j = 0, jlen = lines.length; j < jlen; ++j) {
        fillLineOfText(lines[j]);
        bodyLineHeight = bodyFont.lineHeight;
      }
      each(bodyItem.after, fillLineOfText);
    }
    xLinePadding = 0;
    bodyLineHeight = bodyFont.lineHeight;
    each(this.afterBody, fillLineOfText);
    pt.y -= bodySpacing;
  }
  drawFooter(pt, ctx, options) {
    const footer = this.footer;
    const length = footer.length;
    let footerFont, i;
    if (length) {
      const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
      pt.x = getAlignedX(this, options.footerAlign, options);
      pt.y += options.footerMarginTop;
      ctx.textAlign = rtlHelper.textAlign(options.footerAlign);
      ctx.textBaseline = "middle";
      footerFont = toFont(options.footerFont);
      ctx.fillStyle = options.footerColor;
      ctx.font = footerFont.string;
      for (i = 0; i < length; ++i) {
        ctx.fillText(footer[i], rtlHelper.x(pt.x), pt.y + footerFont.lineHeight / 2);
        pt.y += footerFont.lineHeight + options.footerSpacing;
      }
    }
  }
  drawBackground(pt, ctx, tooltipSize, options) {
    const {
      xAlign,
      yAlign
    } = this;
    const {
      x,
      y
    } = pt;
    const {
      width,
      height
    } = tooltipSize;
    const {
      topLeft,
      topRight,
      bottomLeft,
      bottomRight
    } = toTRBLCorners(options.cornerRadius);
    ctx.fillStyle = options.backgroundColor;
    ctx.strokeStyle = options.borderColor;
    ctx.lineWidth = options.borderWidth;
    ctx.beginPath();
    ctx.moveTo(x + topLeft, y);
    if (yAlign === "top") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x + width - topRight, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + topRight);
    if (yAlign === "center" && xAlign === "right") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x + width, y + height - bottomRight);
    ctx.quadraticCurveTo(x + width, y + height, x + width - bottomRight, y + height);
    if (yAlign === "bottom") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x + bottomLeft, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - bottomLeft);
    if (yAlign === "center" && xAlign === "left") {
      this.drawCaret(pt, ctx, tooltipSize, options);
    }
    ctx.lineTo(x, y + topLeft);
    ctx.quadraticCurveTo(x, y, x + topLeft, y);
    ctx.closePath();
    ctx.fill();
    if (options.borderWidth > 0) {
      ctx.stroke();
    }
  }
  _updateAnimationTarget(options) {
    const chart = this.chart;
    const anims = this.$animations;
    const animX = anims && anims.x;
    const animY = anims && anims.y;
    if (animX || animY) {
      const position = positioners[options.position].call(this, this._active, this._eventPosition);
      if (!position) {
        return;
      }
      const size = this._size = getTooltipSize(this, options);
      const positionAndSize = Object.assign({}, position, this._size);
      const alignment = determineAlignment(chart, options, positionAndSize);
      const point = getBackgroundPoint(options, positionAndSize, alignment, chart);
      if (animX._to !== point.x || animY._to !== point.y) {
        this.xAlign = alignment.xAlign;
        this.yAlign = alignment.yAlign;
        this.width = size.width;
        this.height = size.height;
        this.caretX = position.x;
        this.caretY = position.y;
        this._resolveAnimations().update(this, point);
      }
    }
  }
  _willRender() {
    return !!this.opacity;
  }
  draw(ctx) {
    const options = this.options.setContext(this.getContext());
    let opacity = this.opacity;
    if (!opacity) {
      return;
    }
    this._updateAnimationTarget(options);
    const tooltipSize = {
      width: this.width,
      height: this.height
    };
    const pt = {
      x: this.x,
      y: this.y
    };
    opacity = Math.abs(opacity) < 1e-3 ? 0 : opacity;
    const padding = toPadding(options.padding);
    const hasTooltipContent = this.title.length || this.beforeBody.length || this.body.length || this.afterBody.length || this.footer.length;
    if (options.enabled && hasTooltipContent) {
      ctx.save();
      ctx.globalAlpha = opacity;
      this.drawBackground(pt, ctx, tooltipSize, options);
      overrideTextDirection(ctx, options.textDirection);
      pt.y += padding.top;
      this.drawTitle(pt, ctx, options);
      this.drawBody(pt, ctx, options);
      this.drawFooter(pt, ctx, options);
      restoreTextDirection(ctx, options.textDirection);
      ctx.restore();
    }
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(activeElements, eventPosition) {
    const lastActive = this._active;
    const active = activeElements.map(({
      datasetIndex,
      index: index2
    }) => {
      const meta = this.chart.getDatasetMeta(datasetIndex);
      if (!meta) {
        throw new Error("Cannot find a dataset at index " + datasetIndex);
      }
      return {
        datasetIndex,
        element: meta.data[index2],
        index: index2
      };
    });
    const changed = !_elementsEqual(lastActive, active);
    const positionChanged = this._positionChanged(active, eventPosition);
    if (changed || positionChanged) {
      this._active = active;
      this._eventPosition = eventPosition;
      this._ignoreReplayEvents = true;
      this.update(true);
    }
  }
  handleEvent(e, replay, inChartArea = true) {
    if (replay && this._ignoreReplayEvents) {
      return false;
    }
    this._ignoreReplayEvents = false;
    const options = this.options;
    const lastActive = this._active || [];
    const active = this._getActiveElements(e, lastActive, replay, inChartArea);
    const positionChanged = this._positionChanged(active, e);
    const changed = replay || !_elementsEqual(active, lastActive) || positionChanged;
    if (changed) {
      this._active = active;
      if (options.enabled || options.external) {
        this._eventPosition = {
          x: e.x,
          y: e.y
        };
        this.update(true, replay);
      }
    }
    return changed;
  }
  _getActiveElements(e, lastActive, replay, inChartArea) {
    const options = this.options;
    if (e.type === "mouseout") {
      return [];
    }
    if (!inChartArea) {
      return lastActive.filter((i) => this.chart.data.datasets[i.datasetIndex] && this.chart.getDatasetMeta(i.datasetIndex).controller.getParsed(i.index) !== void 0);
    }
    const active = this.chart.getElementsAtEventForMode(e, options.mode, options, replay);
    if (options.reverse) {
      active.reverse();
    }
    return active;
  }
  _positionChanged(active, e) {
    const {
      caretX,
      caretY,
      options
    } = this;
    const position = positioners[options.position].call(this, active, e);
    return position !== false && (caretX !== position.x || caretY !== position.y);
  }
};
var plugin_tooltip = {
  id: "tooltip",
  _element: Tooltip,
  positioners,
  afterInit(chart, _args, options) {
    if (options) {
      chart.tooltip = new Tooltip({
        chart,
        options
      });
    }
  },
  beforeUpdate(chart, _args, options) {
    if (chart.tooltip) {
      chart.tooltip.initialize(options);
    }
  },
  reset(chart, _args, options) {
    if (chart.tooltip) {
      chart.tooltip.initialize(options);
    }
  },
  afterDraw(chart) {
    const tooltip = chart.tooltip;
    if (tooltip && tooltip._willRender()) {
      const args = {
        tooltip
      };
      if (chart.notifyPlugins("beforeTooltipDraw", __spreadProps(__spreadValues({}, args), {
        cancelable: true
      })) === false) {
        return;
      }
      tooltip.draw(chart.ctx);
      chart.notifyPlugins("afterTooltipDraw", args);
    }
  },
  afterEvent(chart, args) {
    if (chart.tooltip) {
      const useFinalPosition = args.replay;
      if (chart.tooltip.handleEvent(args.event, useFinalPosition, args.inChartArea)) {
        args.changed = true;
      }
    }
  },
  defaults: {
    enabled: true,
    external: null,
    position: "average",
    backgroundColor: "rgba(0,0,0,0.8)",
    titleColor: "#fff",
    titleFont: {
      weight: "bold"
    },
    titleSpacing: 2,
    titleMarginBottom: 6,
    titleAlign: "left",
    bodyColor: "#fff",
    bodySpacing: 2,
    bodyFont: {},
    bodyAlign: "left",
    footerColor: "#fff",
    footerSpacing: 2,
    footerMarginTop: 6,
    footerFont: {
      weight: "bold"
    },
    footerAlign: "left",
    padding: 6,
    caretPadding: 2,
    caretSize: 5,
    cornerRadius: 6,
    boxHeight: (ctx, opts) => opts.bodyFont.size,
    boxWidth: (ctx, opts) => opts.bodyFont.size,
    multiKeyBackground: "#fff",
    displayColors: true,
    boxPadding: 0,
    borderColor: "rgba(0,0,0,0)",
    borderWidth: 0,
    animation: {
      duration: 400,
      easing: "easeOutQuart"
    },
    animations: {
      numbers: {
        type: "number",
        properties: ["x", "y", "width", "height", "caretX", "caretY"]
      },
      opacity: {
        easing: "linear",
        duration: 200
      }
    },
    callbacks: defaultCallbacks
  },
  defaultRoutes: {
    bodyFont: "font",
    footerFont: "font",
    titleFont: "font"
  },
  descriptors: {
    _scriptable: (name) => name !== "filter" && name !== "itemSort" && name !== "external",
    _indexable: false,
    callbacks: {
      _scriptable: false,
      _indexable: false
    },
    animation: {
      _fallback: false
    },
    animations: {
      _fallback: "animation"
    }
  },
  additionalOptionScopes: ["interaction"]
};
var plugins = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  Colors: plugin_colors,
  Decimation: plugin_decimation,
  Filler: index,
  Legend: plugin_legend,
  SubTitle: plugin_subtitle,
  Title: plugin_title,
  Tooltip: plugin_tooltip
});
var addIfString = (labels, raw, index2, addedLabels) => {
  if (typeof raw === "string") {
    index2 = labels.push(raw) - 1;
    addedLabels.unshift({
      index: index2,
      label: raw
    });
  } else if (isNaN(raw)) {
    index2 = null;
  }
  return index2;
};
function findOrAddLabel(labels, raw, index2, addedLabels) {
  const first = labels.indexOf(raw);
  if (first === -1) {
    return addIfString(labels, raw, index2, addedLabels);
  }
  const last = labels.lastIndexOf(raw);
  return first !== last ? index2 : first;
}
var validIndex = (index2, max) => index2 === null ? null : _limitValue(Math.round(index2), 0, max);
function _getLabelForValue(value) {
  const labels = this.getLabels();
  if (value >= 0 && value < labels.length) {
    return labels[value];
  }
  return value;
}
var CategoryScale = class extends Scale {
  static id = "category";
  static defaults = {
    ticks: {
      callback: _getLabelForValue
    }
  };
  constructor(cfg) {
    super(cfg);
    this._startValue = void 0;
    this._valueRange = 0;
    this._addedLabels = [];
  }
  init(scaleOptions) {
    const added = this._addedLabels;
    if (added.length) {
      const labels = this.getLabels();
      for (const {
        index: index2,
        label
      } of added) {
        if (labels[index2] === label) {
          labels.splice(index2, 1);
        }
      }
      this._addedLabels = [];
    }
    super.init(scaleOptions);
  }
  parse(raw, index2) {
    if (isNullOrUndef(raw)) {
      return null;
    }
    const labels = this.getLabels();
    index2 = isFinite(index2) && labels[index2] === raw ? index2 : findOrAddLabel(labels, raw, valueOrDefault(index2, raw), this._addedLabels);
    return validIndex(index2, labels.length - 1);
  }
  determineDataLimits() {
    const {
      minDefined,
      maxDefined
    } = this.getUserBounds();
    let {
      min,
      max
    } = this.getMinMax(true);
    if (this.options.bounds === "ticks") {
      if (!minDefined) {
        min = 0;
      }
      if (!maxDefined) {
        max = this.getLabels().length - 1;
      }
    }
    this.min = min;
    this.max = max;
  }
  buildTicks() {
    const min = this.min;
    const max = this.max;
    const offset = this.options.offset;
    const ticks = [];
    let labels = this.getLabels();
    labels = min === 0 && max === labels.length - 1 ? labels : labels.slice(min, max + 1);
    this._valueRange = Math.max(labels.length - (offset ? 0 : 1), 1);
    this._startValue = this.min - (offset ? 0.5 : 0);
    for (let value = min; value <= max; value++) {
      ticks.push({
        value
      });
    }
    return ticks;
  }
  getLabelForValue(value) {
    return _getLabelForValue.call(this, value);
  }
  configure() {
    super.configure();
    if (!this.isHorizontal()) {
      this._reversePixels = !this._reversePixels;
    }
  }
  getPixelForValue(value) {
    if (typeof value !== "number") {
      value = this.parse(value);
    }
    return value === null ? NaN : this.getPixelForDecimal((value - this._startValue) / this._valueRange);
  }
  getPixelForTick(index2) {
    const ticks = this.ticks;
    if (index2 < 0 || index2 > ticks.length - 1) {
      return null;
    }
    return this.getPixelForValue(ticks[index2].value);
  }
  getValueForPixel(pixel) {
    return Math.round(this._startValue + this.getDecimalForPixel(pixel) * this._valueRange);
  }
  getBasePixel() {
    return this.bottom;
  }
};
function generateTicks$1(generationOptions, dataRange) {
  const ticks = [];
  const MIN_SPACING = 1e-14;
  const {
    bounds,
    step,
    min,
    max,
    precision,
    count,
    maxTicks,
    maxDigits,
    includeBounds
  } = generationOptions;
  const unit = step || 1;
  const maxSpaces = maxTicks - 1;
  const {
    min: rmin,
    max: rmax
  } = dataRange;
  const minDefined = !isNullOrUndef(min);
  const maxDefined = !isNullOrUndef(max);
  const countDefined = !isNullOrUndef(count);
  const minSpacing = (rmax - rmin) / (maxDigits + 1);
  let spacing = niceNum((rmax - rmin) / maxSpaces / unit) * unit;
  let factor, niceMin, niceMax, numSpaces;
  if (spacing < MIN_SPACING && !minDefined && !maxDefined) {
    return [{
      value: rmin
    }, {
      value: rmax
    }];
  }
  numSpaces = Math.ceil(rmax / spacing) - Math.floor(rmin / spacing);
  if (numSpaces > maxSpaces) {
    spacing = niceNum(numSpaces * spacing / maxSpaces / unit) * unit;
  }
  if (!isNullOrUndef(precision)) {
    factor = Math.pow(10, precision);
    spacing = Math.ceil(spacing * factor) / factor;
  }
  if (bounds === "ticks") {
    niceMin = Math.floor(rmin / spacing) * spacing;
    niceMax = Math.ceil(rmax / spacing) * spacing;
  } else {
    niceMin = rmin;
    niceMax = rmax;
  }
  if (minDefined && maxDefined && step && almostWhole((max - min) / step, spacing / 1e3)) {
    numSpaces = Math.round(Math.min((max - min) / spacing, maxTicks));
    spacing = (max - min) / numSpaces;
    niceMin = min;
    niceMax = max;
  } else if (countDefined) {
    niceMin = minDefined ? min : niceMin;
    niceMax = maxDefined ? max : niceMax;
    numSpaces = count - 1;
    spacing = (niceMax - niceMin) / numSpaces;
  } else {
    numSpaces = (niceMax - niceMin) / spacing;
    if (almostEquals(numSpaces, Math.round(numSpaces), spacing / 1e3)) {
      numSpaces = Math.round(numSpaces);
    } else {
      numSpaces = Math.ceil(numSpaces);
    }
  }
  const decimalPlaces = Math.max(_decimalPlaces(spacing), _decimalPlaces(niceMin));
  factor = Math.pow(10, isNullOrUndef(precision) ? decimalPlaces : precision);
  niceMin = Math.round(niceMin * factor) / factor;
  niceMax = Math.round(niceMax * factor) / factor;
  let j = 0;
  if (minDefined) {
    if (includeBounds && niceMin !== min) {
      ticks.push({
        value: min
      });
      if (niceMin < min) {
        j++;
      }
      if (almostEquals(Math.round((niceMin + j * spacing) * factor) / factor, min, relativeLabelSize(min, minSpacing, generationOptions))) {
        j++;
      }
    } else if (niceMin < min) {
      j++;
    }
  }
  for (; j < numSpaces; ++j) {
    const tickValue = Math.round((niceMin + j * spacing) * factor) / factor;
    if (maxDefined && tickValue > max) {
      break;
    }
    ticks.push({
      value: tickValue
    });
  }
  if (maxDefined && includeBounds && niceMax !== max) {
    if (ticks.length && almostEquals(ticks[ticks.length - 1].value, max, relativeLabelSize(max, minSpacing, generationOptions))) {
      ticks[ticks.length - 1].value = max;
    } else {
      ticks.push({
        value: max
      });
    }
  } else if (!maxDefined || niceMax === max) {
    ticks.push({
      value: niceMax
    });
  }
  return ticks;
}
function relativeLabelSize(value, minSpacing, {
  horizontal,
  minRotation
}) {
  const rad = toRadians(minRotation);
  const ratio = (horizontal ? Math.sin(rad) : Math.cos(rad)) || 1e-3;
  const length = 0.75 * minSpacing * ("" + value).length;
  return Math.min(minSpacing / ratio, length);
}
var LinearScaleBase = class extends Scale {
  constructor(cfg) {
    super(cfg);
    this.start = void 0;
    this.end = void 0;
    this._startValue = void 0;
    this._endValue = void 0;
    this._valueRange = 0;
  }
  parse(raw, index2) {
    if (isNullOrUndef(raw)) {
      return null;
    }
    if ((typeof raw === "number" || raw instanceof Number) && !isFinite(+raw)) {
      return null;
    }
    return +raw;
  }
  handleTickRangeOptions() {
    const {
      beginAtZero
    } = this.options;
    const {
      minDefined,
      maxDefined
    } = this.getUserBounds();
    let {
      min,
      max
    } = this;
    const setMin = (v) => min = minDefined ? min : v;
    const setMax = (v) => max = maxDefined ? max : v;
    if (beginAtZero) {
      const minSign = sign(min);
      const maxSign = sign(max);
      if (minSign < 0 && maxSign < 0) {
        setMax(0);
      } else if (minSign > 0 && maxSign > 0) {
        setMin(0);
      }
    }
    if (min === max) {
      let offset = max === 0 ? 1 : Math.abs(max * 0.05);
      setMax(max + offset);
      if (!beginAtZero) {
        setMin(min - offset);
      }
    }
    this.min = min;
    this.max = max;
  }
  getTickLimit() {
    const tickOpts = this.options.ticks;
    let {
      maxTicksLimit,
      stepSize
    } = tickOpts;
    let maxTicks;
    if (stepSize) {
      maxTicks = Math.ceil(this.max / stepSize) - Math.floor(this.min / stepSize) + 1;
      if (maxTicks > 1e3) {
        console.warn(`scales.${this.id}.ticks.stepSize: ${stepSize} would result generating up to ${maxTicks} ticks. Limiting to 1000.`);
        maxTicks = 1e3;
      }
    } else {
      maxTicks = this.computeTickLimit();
      maxTicksLimit = maxTicksLimit || 11;
    }
    if (maxTicksLimit) {
      maxTicks = Math.min(maxTicksLimit, maxTicks);
    }
    return maxTicks;
  }
  computeTickLimit() {
    return Number.POSITIVE_INFINITY;
  }
  buildTicks() {
    const opts = this.options;
    const tickOpts = opts.ticks;
    let maxTicks = this.getTickLimit();
    maxTicks = Math.max(2, maxTicks);
    const numericGeneratorOptions = {
      maxTicks,
      bounds: opts.bounds,
      min: opts.min,
      max: opts.max,
      precision: tickOpts.precision,
      step: tickOpts.stepSize,
      count: tickOpts.count,
      maxDigits: this._maxDigits(),
      horizontal: this.isHorizontal(),
      minRotation: tickOpts.minRotation || 0,
      includeBounds: tickOpts.includeBounds !== false
    };
    const dataRange = this._range || this;
    const ticks = generateTicks$1(numericGeneratorOptions, dataRange);
    if (opts.bounds === "ticks") {
      _setMinAndMaxByKey(ticks, this, "value");
    }
    if (opts.reverse) {
      ticks.reverse();
      this.start = this.max;
      this.end = this.min;
    } else {
      this.start = this.min;
      this.end = this.max;
    }
    return ticks;
  }
  configure() {
    const ticks = this.ticks;
    let start = this.min;
    let end = this.max;
    super.configure();
    if (this.options.offset && ticks.length) {
      const offset = (end - start) / Math.max(ticks.length - 1, 1) / 2;
      start -= offset;
      end += offset;
    }
    this._startValue = start;
    this._endValue = end;
    this._valueRange = end - start;
  }
  getLabelForValue(value) {
    return formatNumber(value, this.chart.options.locale, this.options.ticks.format);
  }
};
var LinearScale = class extends LinearScaleBase {
  static id = "linear";
  static defaults = {
    ticks: {
      callback: Ticks.formatters.numeric
    }
  };
  determineDataLimits() {
    const {
      min,
      max
    } = this.getMinMax(true);
    this.min = isNumberFinite(min) ? min : 0;
    this.max = isNumberFinite(max) ? max : 1;
    this.handleTickRangeOptions();
  }
  computeTickLimit() {
    const horizontal = this.isHorizontal();
    const length = horizontal ? this.width : this.height;
    const minRotation = toRadians(this.options.ticks.minRotation);
    const ratio = (horizontal ? Math.sin(minRotation) : Math.cos(minRotation)) || 1e-3;
    const tickFont = this._resolveTickFontOptions(0);
    return Math.ceil(length / Math.min(40, tickFont.lineHeight / ratio));
  }
  getPixelForValue(value) {
    return value === null ? NaN : this.getPixelForDecimal((value - this._startValue) / this._valueRange);
  }
  getValueForPixel(pixel) {
    return this._startValue + this.getDecimalForPixel(pixel) * this._valueRange;
  }
};
var log10Floor = (v) => Math.floor(log10(v));
var changeExponent = (v, m) => Math.pow(10, log10Floor(v) + m);
function isMajor(tickVal) {
  const remain = tickVal / Math.pow(10, log10Floor(tickVal));
  return remain === 1;
}
function steps(min, max, rangeExp) {
  const rangeStep = Math.pow(10, rangeExp);
  const start = Math.floor(min / rangeStep);
  const end = Math.ceil(max / rangeStep);
  return end - start;
}
function startExp(min, max) {
  const range = max - min;
  let rangeExp = log10Floor(range);
  while (steps(min, max, rangeExp) > 10) {
    rangeExp++;
  }
  while (steps(min, max, rangeExp) < 10) {
    rangeExp--;
  }
  return Math.min(rangeExp, log10Floor(min));
}
function generateTicks(generationOptions, {
  min,
  max
}) {
  min = finiteOrDefault(generationOptions.min, min);
  const ticks = [];
  const minExp = log10Floor(min);
  let exp = startExp(min, max);
  let precision = exp < 0 ? Math.pow(10, Math.abs(exp)) : 1;
  const stepSize = Math.pow(10, exp);
  const base = minExp > exp ? Math.pow(10, minExp) : 0;
  const start = Math.round((min - base) * precision) / precision;
  const offset = Math.floor((min - base) / stepSize / 10) * stepSize * 10;
  let significand = Math.floor((start - offset) / Math.pow(10, exp));
  let value = finiteOrDefault(generationOptions.min, Math.round((base + offset + significand * Math.pow(10, exp)) * precision) / precision);
  while (value < max) {
    ticks.push({
      value,
      major: isMajor(value),
      significand
    });
    if (significand >= 10) {
      significand = significand < 15 ? 15 : 20;
    } else {
      significand++;
    }
    if (significand >= 20) {
      exp++;
      significand = 2;
      precision = exp >= 0 ? 1 : precision;
    }
    value = Math.round((base + offset + significand * Math.pow(10, exp)) * precision) / precision;
  }
  const lastTick = finiteOrDefault(generationOptions.max, value);
  ticks.push({
    value: lastTick,
    major: isMajor(lastTick),
    significand
  });
  return ticks;
}
var LogarithmicScale = class extends Scale {
  static id = "logarithmic";
  static defaults = {
    ticks: {
      callback: Ticks.formatters.logarithmic,
      major: {
        enabled: true
      }
    }
  };
  constructor(cfg) {
    super(cfg);
    this.start = void 0;
    this.end = void 0;
    this._startValue = void 0;
    this._valueRange = 0;
  }
  parse(raw, index2) {
    const value = LinearScaleBase.prototype.parse.apply(this, [raw, index2]);
    if (value === 0) {
      this._zero = true;
      return void 0;
    }
    return isNumberFinite(value) && value > 0 ? value : null;
  }
  determineDataLimits() {
    const {
      min,
      max
    } = this.getMinMax(true);
    this.min = isNumberFinite(min) ? Math.max(0, min) : null;
    this.max = isNumberFinite(max) ? Math.max(0, max) : null;
    if (this.options.beginAtZero) {
      this._zero = true;
    }
    if (this._zero && this.min !== this._suggestedMin && !isNumberFinite(this._userMin)) {
      this.min = min === changeExponent(this.min, 0) ? changeExponent(this.min, -1) : changeExponent(this.min, 0);
    }
    this.handleTickRangeOptions();
  }
  handleTickRangeOptions() {
    const {
      minDefined,
      maxDefined
    } = this.getUserBounds();
    let min = this.min;
    let max = this.max;
    const setMin = (v) => min = minDefined ? min : v;
    const setMax = (v) => max = maxDefined ? max : v;
    if (min === max) {
      if (min <= 0) {
        setMin(1);
        setMax(10);
      } else {
        setMin(changeExponent(min, -1));
        setMax(changeExponent(max, 1));
      }
    }
    if (min <= 0) {
      setMin(changeExponent(max, -1));
    }
    if (max <= 0) {
      setMax(changeExponent(min, 1));
    }
    this.min = min;
    this.max = max;
  }
  buildTicks() {
    const opts = this.options;
    const generationOptions = {
      min: this._userMin,
      max: this._userMax
    };
    const ticks = generateTicks(generationOptions, this);
    if (opts.bounds === "ticks") {
      _setMinAndMaxByKey(ticks, this, "value");
    }
    if (opts.reverse) {
      ticks.reverse();
      this.start = this.max;
      this.end = this.min;
    } else {
      this.start = this.min;
      this.end = this.max;
    }
    return ticks;
  }
  getLabelForValue(value) {
    return value === void 0 ? "0" : formatNumber(value, this.chart.options.locale, this.options.ticks.format);
  }
  configure() {
    const start = this.min;
    super.configure();
    this._startValue = log10(start);
    this._valueRange = log10(this.max) - log10(start);
  }
  getPixelForValue(value) {
    if (value === void 0 || value === 0) {
      value = this.min;
    }
    if (value === null || isNaN(value)) {
      return NaN;
    }
    return this.getPixelForDecimal(value === this.min ? 0 : (log10(value) - this._startValue) / this._valueRange);
  }
  getValueForPixel(pixel) {
    const decimal = this.getDecimalForPixel(pixel);
    return Math.pow(10, this._startValue + decimal * this._valueRange);
  }
};
function getTickBackdropHeight(opts) {
  const tickOpts = opts.ticks;
  if (tickOpts.display && opts.display) {
    const padding = toPadding(tickOpts.backdropPadding);
    return valueOrDefault(tickOpts.font && tickOpts.font.size, defaults.font.size) + padding.height;
  }
  return 0;
}
function measureLabelSize(ctx, font, label) {
  label = isArray(label) ? label : [label];
  return {
    w: _longestText(ctx, font.string, label),
    h: label.length * font.lineHeight
  };
}
function determineLimits(angle, pos, size, min, max) {
  if (angle === min || angle === max) {
    return {
      start: pos - size / 2,
      end: pos + size / 2
    };
  } else if (angle < min || angle > max) {
    return {
      start: pos - size,
      end: pos
    };
  }
  return {
    start: pos,
    end: pos + size
  };
}
function fitWithPointLabels(scale) {
  const orig = {
    l: scale.left + scale._padding.left,
    r: scale.right - scale._padding.right,
    t: scale.top + scale._padding.top,
    b: scale.bottom - scale._padding.bottom
  };
  const limits = Object.assign({}, orig);
  const labelSizes = [];
  const padding = [];
  const valueCount = scale._pointLabels.length;
  const pointLabelOpts = scale.options.pointLabels;
  const additionalAngle = pointLabelOpts.centerPointLabels ? PI / valueCount : 0;
  for (let i = 0; i < valueCount; i++) {
    const opts = pointLabelOpts.setContext(scale.getPointLabelContext(i));
    padding[i] = opts.padding;
    const pointPosition = scale.getPointPosition(i, scale.drawingArea + padding[i], additionalAngle);
    const plFont = toFont(opts.font);
    const textSize = measureLabelSize(scale.ctx, plFont, scale._pointLabels[i]);
    labelSizes[i] = textSize;
    const angleRadians = _normalizeAngle(scale.getIndexAngle(i) + additionalAngle);
    const angle = Math.round(toDegrees(angleRadians));
    const hLimits = determineLimits(angle, pointPosition.x, textSize.w, 0, 180);
    const vLimits = determineLimits(angle, pointPosition.y, textSize.h, 90, 270);
    updateLimits(limits, orig, angleRadians, hLimits, vLimits);
  }
  scale.setCenterPoint(orig.l - limits.l, limits.r - orig.r, orig.t - limits.t, limits.b - orig.b);
  scale._pointLabelItems = buildPointLabelItems(scale, labelSizes, padding);
}
function updateLimits(limits, orig, angle, hLimits, vLimits) {
  const sin = Math.abs(Math.sin(angle));
  const cos = Math.abs(Math.cos(angle));
  let x = 0;
  let y = 0;
  if (hLimits.start < orig.l) {
    x = (orig.l - hLimits.start) / sin;
    limits.l = Math.min(limits.l, orig.l - x);
  } else if (hLimits.end > orig.r) {
    x = (hLimits.end - orig.r) / sin;
    limits.r = Math.max(limits.r, orig.r + x);
  }
  if (vLimits.start < orig.t) {
    y = (orig.t - vLimits.start) / cos;
    limits.t = Math.min(limits.t, orig.t - y);
  } else if (vLimits.end > orig.b) {
    y = (vLimits.end - orig.b) / cos;
    limits.b = Math.max(limits.b, orig.b + y);
  }
}
function createPointLabelItem(scale, index2, itemOpts) {
  const outerDistance = scale.drawingArea;
  const {
    extra,
    additionalAngle,
    padding,
    size
  } = itemOpts;
  const pointLabelPosition = scale.getPointPosition(index2, outerDistance + extra + padding, additionalAngle);
  const angle = Math.round(toDegrees(_normalizeAngle(pointLabelPosition.angle + HALF_PI)));
  const y = yForAngle(pointLabelPosition.y, size.h, angle);
  const textAlign = getTextAlignForAngle(angle);
  const left = leftForTextAlign(pointLabelPosition.x, size.w, textAlign);
  return {
    visible: true,
    x: pointLabelPosition.x,
    y,
    textAlign,
    left,
    top: y,
    right: left + size.w,
    bottom: y + size.h
  };
}
function isNotOverlapped(item, area) {
  if (!area) {
    return true;
  }
  const {
    left,
    top,
    right,
    bottom
  } = item;
  const apexesInArea = _isPointInArea({
    x: left,
    y: top
  }, area) || _isPointInArea({
    x: left,
    y: bottom
  }, area) || _isPointInArea({
    x: right,
    y: top
  }, area) || _isPointInArea({
    x: right,
    y: bottom
  }, area);
  return !apexesInArea;
}
function buildPointLabelItems(scale, labelSizes, padding) {
  const items = [];
  const valueCount = scale._pointLabels.length;
  const opts = scale.options;
  const {
    centerPointLabels,
    display
  } = opts.pointLabels;
  const itemOpts = {
    extra: getTickBackdropHeight(opts) / 2,
    additionalAngle: centerPointLabels ? PI / valueCount : 0
  };
  let area;
  for (let i = 0; i < valueCount; i++) {
    itemOpts.padding = padding[i];
    itemOpts.size = labelSizes[i];
    const item = createPointLabelItem(scale, i, itemOpts);
    items.push(item);
    if (display === "auto") {
      item.visible = isNotOverlapped(item, area);
      if (item.visible) {
        area = item;
      }
    }
  }
  return items;
}
function getTextAlignForAngle(angle) {
  if (angle === 0 || angle === 180) {
    return "center";
  } else if (angle < 180) {
    return "left";
  }
  return "right";
}
function leftForTextAlign(x, w, align) {
  if (align === "right") {
    x -= w;
  } else if (align === "center") {
    x -= w / 2;
  }
  return x;
}
function yForAngle(y, h, angle) {
  if (angle === 90 || angle === 270) {
    y -= h / 2;
  } else if (angle > 270 || angle < 90) {
    y -= h;
  }
  return y;
}
function drawPointLabelBox(ctx, opts, item) {
  const {
    left,
    top,
    right,
    bottom
  } = item;
  const {
    backdropColor
  } = opts;
  if (!isNullOrUndef(backdropColor)) {
    const borderRadius = toTRBLCorners(opts.borderRadius);
    const padding = toPadding(opts.backdropPadding);
    ctx.fillStyle = backdropColor;
    const backdropLeft = left - padding.left;
    const backdropTop = top - padding.top;
    const backdropWidth = right - left + padding.width;
    const backdropHeight = bottom - top + padding.height;
    if (Object.values(borderRadius).some((v) => v !== 0)) {
      ctx.beginPath();
      addRoundedRectPath(ctx, {
        x: backdropLeft,
        y: backdropTop,
        w: backdropWidth,
        h: backdropHeight,
        radius: borderRadius
      });
      ctx.fill();
    } else {
      ctx.fillRect(backdropLeft, backdropTop, backdropWidth, backdropHeight);
    }
  }
}
function drawPointLabels(scale, labelCount) {
  const {
    ctx,
    options: {
      pointLabels
    }
  } = scale;
  for (let i = labelCount - 1; i >= 0; i--) {
    const item = scale._pointLabelItems[i];
    if (!item.visible) {
      continue;
    }
    const optsAtIndex = pointLabels.setContext(scale.getPointLabelContext(i));
    drawPointLabelBox(ctx, optsAtIndex, item);
    const plFont = toFont(optsAtIndex.font);
    const {
      x,
      y,
      textAlign
    } = item;
    renderText(ctx, scale._pointLabels[i], x, y + plFont.lineHeight / 2, plFont, {
      color: optsAtIndex.color,
      textAlign,
      textBaseline: "middle"
    });
  }
}
function pathRadiusLine(scale, radius, circular, labelCount) {
  const {
    ctx
  } = scale;
  if (circular) {
    ctx.arc(scale.xCenter, scale.yCenter, radius, 0, TAU);
  } else {
    let pointPosition = scale.getPointPosition(0, radius);
    ctx.moveTo(pointPosition.x, pointPosition.y);
    for (let i = 1; i < labelCount; i++) {
      pointPosition = scale.getPointPosition(i, radius);
      ctx.lineTo(pointPosition.x, pointPosition.y);
    }
  }
}
function drawRadiusLine(scale, gridLineOpts, radius, labelCount, borderOpts) {
  const ctx = scale.ctx;
  const circular = gridLineOpts.circular;
  const {
    color: color2,
    lineWidth
  } = gridLineOpts;
  if (!circular && !labelCount || !color2 || !lineWidth || radius < 0) {
    return;
  }
  ctx.save();
  ctx.strokeStyle = color2;
  ctx.lineWidth = lineWidth;
  ctx.setLineDash(borderOpts.dash || []);
  ctx.lineDashOffset = borderOpts.dashOffset;
  ctx.beginPath();
  pathRadiusLine(scale, radius, circular, labelCount);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}
function createPointLabelContext(parent, index2, label) {
  return createContext(parent, {
    label,
    index: index2,
    type: "pointLabel"
  });
}
var RadialLinearScale = class extends LinearScaleBase {
  static id = "radialLinear";
  static defaults = {
    display: true,
    animate: true,
    position: "chartArea",
    angleLines: {
      display: true,
      lineWidth: 1,
      borderDash: [],
      borderDashOffset: 0
    },
    grid: {
      circular: false
    },
    startAngle: 0,
    ticks: {
      showLabelBackdrop: true,
      callback: Ticks.formatters.numeric
    },
    pointLabels: {
      backdropColor: void 0,
      backdropPadding: 2,
      display: true,
      font: {
        size: 10
      },
      callback(label) {
        return label;
      },
      padding: 5,
      centerPointLabels: false
    }
  };
  static defaultRoutes = {
    "angleLines.color": "borderColor",
    "pointLabels.color": "color",
    "ticks.color": "color"
  };
  static descriptors = {
    angleLines: {
      _fallback: "grid"
    }
  };
  constructor(cfg) {
    super(cfg);
    this.xCenter = void 0;
    this.yCenter = void 0;
    this.drawingArea = void 0;
    this._pointLabels = [];
    this._pointLabelItems = [];
  }
  setDimensions() {
    const padding = this._padding = toPadding(getTickBackdropHeight(this.options) / 2);
    const w = this.width = this.maxWidth - padding.width;
    const h = this.height = this.maxHeight - padding.height;
    this.xCenter = Math.floor(this.left + w / 2 + padding.left);
    this.yCenter = Math.floor(this.top + h / 2 + padding.top);
    this.drawingArea = Math.floor(Math.min(w, h) / 2);
  }
  determineDataLimits() {
    const {
      min,
      max
    } = this.getMinMax(false);
    this.min = isNumberFinite(min) && !isNaN(min) ? min : 0;
    this.max = isNumberFinite(max) && !isNaN(max) ? max : 0;
    this.handleTickRangeOptions();
  }
  computeTickLimit() {
    return Math.ceil(this.drawingArea / getTickBackdropHeight(this.options));
  }
  generateTickLabels(ticks) {
    LinearScaleBase.prototype.generateTickLabels.call(this, ticks);
    this._pointLabels = this.getLabels().map((value, index2) => {
      const label = callback(this.options.pointLabels.callback, [value, index2], this);
      return label || label === 0 ? label : "";
    }).filter((v, i) => this.chart.getDataVisibility(i));
  }
  fit() {
    const opts = this.options;
    if (opts.display && opts.pointLabels.display) {
      fitWithPointLabels(this);
    } else {
      this.setCenterPoint(0, 0, 0, 0);
    }
  }
  setCenterPoint(leftMovement, rightMovement, topMovement, bottomMovement) {
    this.xCenter += Math.floor((leftMovement - rightMovement) / 2);
    this.yCenter += Math.floor((topMovement - bottomMovement) / 2);
    this.drawingArea -= Math.min(this.drawingArea / 2, Math.max(leftMovement, rightMovement, topMovement, bottomMovement));
  }
  getIndexAngle(index2) {
    const angleMultiplier = TAU / (this._pointLabels.length || 1);
    const startAngle = this.options.startAngle || 0;
    return _normalizeAngle(index2 * angleMultiplier + toRadians(startAngle));
  }
  getDistanceFromCenterForValue(value) {
    if (isNullOrUndef(value)) {
      return NaN;
    }
    const scalingFactor = this.drawingArea / (this.max - this.min);
    if (this.options.reverse) {
      return (this.max - value) * scalingFactor;
    }
    return (value - this.min) * scalingFactor;
  }
  getValueForDistanceFromCenter(distance) {
    if (isNullOrUndef(distance)) {
      return NaN;
    }
    const scaledDistance = distance / (this.drawingArea / (this.max - this.min));
    return this.options.reverse ? this.max - scaledDistance : this.min + scaledDistance;
  }
  getPointLabelContext(index2) {
    const pointLabels = this._pointLabels || [];
    if (index2 >= 0 && index2 < pointLabels.length) {
      const pointLabel = pointLabels[index2];
      return createPointLabelContext(this.getContext(), index2, pointLabel);
    }
  }
  getPointPosition(index2, distanceFromCenter, additionalAngle = 0) {
    const angle = this.getIndexAngle(index2) - HALF_PI + additionalAngle;
    return {
      x: Math.cos(angle) * distanceFromCenter + this.xCenter,
      y: Math.sin(angle) * distanceFromCenter + this.yCenter,
      angle
    };
  }
  getPointPositionForValue(index2, value) {
    return this.getPointPosition(index2, this.getDistanceFromCenterForValue(value));
  }
  getBasePosition(index2) {
    return this.getPointPositionForValue(index2 || 0, this.getBaseValue());
  }
  getPointLabelPosition(index2) {
    const {
      left,
      top,
      right,
      bottom
    } = this._pointLabelItems[index2];
    return {
      left,
      top,
      right,
      bottom
    };
  }
  drawBackground() {
    const {
      backgroundColor,
      grid: {
        circular
      }
    } = this.options;
    if (backgroundColor) {
      const ctx = this.ctx;
      ctx.save();
      ctx.beginPath();
      pathRadiusLine(this, this.getDistanceFromCenterForValue(this._endValue), circular, this._pointLabels.length);
      ctx.closePath();
      ctx.fillStyle = backgroundColor;
      ctx.fill();
      ctx.restore();
    }
  }
  drawGrid() {
    const ctx = this.ctx;
    const opts = this.options;
    const {
      angleLines,
      grid,
      border
    } = opts;
    const labelCount = this._pointLabels.length;
    let i, offset, position;
    if (opts.pointLabels.display) {
      drawPointLabels(this, labelCount);
    }
    if (grid.display) {
      this.ticks.forEach((tick, index2) => {
        if (index2 !== 0 || index2 === 0 && this.min < 0) {
          offset = this.getDistanceFromCenterForValue(tick.value);
          const context = this.getContext(index2);
          const optsAtIndex = grid.setContext(context);
          const optsAtIndexBorder = border.setContext(context);
          drawRadiusLine(this, optsAtIndex, offset, labelCount, optsAtIndexBorder);
        }
      });
    }
    if (angleLines.display) {
      ctx.save();
      for (i = labelCount - 1; i >= 0; i--) {
        const optsAtIndex = angleLines.setContext(this.getPointLabelContext(i));
        const {
          color: color2,
          lineWidth
        } = optsAtIndex;
        if (!lineWidth || !color2) {
          continue;
        }
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = color2;
        ctx.setLineDash(optsAtIndex.borderDash);
        ctx.lineDashOffset = optsAtIndex.borderDashOffset;
        offset = this.getDistanceFromCenterForValue(opts.reverse ? this.min : this.max);
        position = this.getPointPosition(i, offset);
        ctx.beginPath();
        ctx.moveTo(this.xCenter, this.yCenter);
        ctx.lineTo(position.x, position.y);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  drawBorder() {
  }
  drawLabels() {
    const ctx = this.ctx;
    const opts = this.options;
    const tickOpts = opts.ticks;
    if (!tickOpts.display) {
      return;
    }
    const startAngle = this.getIndexAngle(0);
    let offset, width;
    ctx.save();
    ctx.translate(this.xCenter, this.yCenter);
    ctx.rotate(startAngle);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    this.ticks.forEach((tick, index2) => {
      if (index2 === 0 && this.min >= 0 && !opts.reverse) {
        return;
      }
      const optsAtIndex = tickOpts.setContext(this.getContext(index2));
      const tickFont = toFont(optsAtIndex.font);
      offset = this.getDistanceFromCenterForValue(this.ticks[index2].value);
      if (optsAtIndex.showLabelBackdrop) {
        ctx.font = tickFont.string;
        width = ctx.measureText(tick.label).width;
        ctx.fillStyle = optsAtIndex.backdropColor;
        const padding = toPadding(optsAtIndex.backdropPadding);
        ctx.fillRect(-width / 2 - padding.left, -offset - tickFont.size / 2 - padding.top, width + padding.width, tickFont.size + padding.height);
      }
      renderText(ctx, tick.label, 0, -offset, tickFont, {
        color: optsAtIndex.color,
        strokeColor: optsAtIndex.textStrokeColor,
        strokeWidth: optsAtIndex.textStrokeWidth
      });
    });
    ctx.restore();
  }
  drawTitle() {
  }
};
var INTERVALS = {
  millisecond: {
    common: true,
    size: 1,
    steps: 1e3
  },
  second: {
    common: true,
    size: 1e3,
    steps: 60
  },
  minute: {
    common: true,
    size: 6e4,
    steps: 60
  },
  hour: {
    common: true,
    size: 36e5,
    steps: 24
  },
  day: {
    common: true,
    size: 864e5,
    steps: 30
  },
  week: {
    common: false,
    size: 6048e5,
    steps: 4
  },
  month: {
    common: true,
    size: 2628e6,
    steps: 12
  },
  quarter: {
    common: false,
    size: 7884e6,
    steps: 4
  },
  year: {
    common: true,
    size: 3154e7
  }
};
var UNITS = /* @__PURE__ */ Object.keys(INTERVALS);
function sorter(a, b) {
  return a - b;
}
function parse(scale, input) {
  if (isNullOrUndef(input)) {
    return null;
  }
  const adapter = scale._adapter;
  const {
    parser,
    round: round2,
    isoWeekday
  } = scale._parseOpts;
  let value = input;
  if (typeof parser === "function") {
    value = parser(value);
  }
  if (!isNumberFinite(value)) {
    value = typeof parser === "string" ? adapter.parse(value, parser) : adapter.parse(value);
  }
  if (value === null) {
    return null;
  }
  if (round2) {
    value = round2 === "week" && (isNumber(isoWeekday) || isoWeekday === true) ? adapter.startOf(value, "isoWeek", isoWeekday) : adapter.startOf(value, round2);
  }
  return +value;
}
function determineUnitForAutoTicks(minUnit, min, max, capacity) {
  const ilen = UNITS.length;
  for (let i = UNITS.indexOf(minUnit); i < ilen - 1; ++i) {
    const interval = INTERVALS[UNITS[i]];
    const factor = interval.steps ? interval.steps : Number.MAX_SAFE_INTEGER;
    if (interval.common && Math.ceil((max - min) / (factor * interval.size)) <= capacity) {
      return UNITS[i];
    }
  }
  return UNITS[ilen - 1];
}
function determineUnitForFormatting(scale, numTicks, minUnit, min, max) {
  for (let i = UNITS.length - 1; i >= UNITS.indexOf(minUnit); i--) {
    const unit = UNITS[i];
    if (INTERVALS[unit].common && scale._adapter.diff(max, min, unit) >= numTicks - 1) {
      return unit;
    }
  }
  return UNITS[minUnit ? UNITS.indexOf(minUnit) : 0];
}
function determineMajorUnit(unit) {
  for (let i = UNITS.indexOf(unit) + 1, ilen = UNITS.length; i < ilen; ++i) {
    if (INTERVALS[UNITS[i]].common) {
      return UNITS[i];
    }
  }
}
function addTick(ticks, time, timestamps) {
  if (!timestamps) {
    ticks[time] = true;
  } else if (timestamps.length) {
    const {
      lo,
      hi
    } = _lookup(timestamps, time);
    const timestamp = timestamps[lo] >= time ? timestamps[lo] : timestamps[hi];
    ticks[timestamp] = true;
  }
}
function setMajorTicks(scale, ticks, map4, majorUnit) {
  const adapter = scale._adapter;
  const first = +adapter.startOf(ticks[0].value, majorUnit);
  const last = ticks[ticks.length - 1].value;
  let major, index2;
  for (major = first; major <= last; major = +adapter.add(major, 1, majorUnit)) {
    index2 = map4[major];
    if (index2 >= 0) {
      ticks[index2].major = true;
    }
  }
  return ticks;
}
function ticksFromTimestamps(scale, values, majorUnit) {
  const ticks = [];
  const map4 = {};
  const ilen = values.length;
  let i, value;
  for (i = 0; i < ilen; ++i) {
    value = values[i];
    map4[value] = i;
    ticks.push({
      value,
      major: false
    });
  }
  return ilen === 0 || !majorUnit ? ticks : setMajorTicks(scale, ticks, map4, majorUnit);
}
var TimeScale = class extends Scale {
  static id = "time";
  static defaults = {
    bounds: "data",
    adapters: {},
    time: {
      parser: false,
      unit: false,
      round: false,
      isoWeekday: false,
      minUnit: "millisecond",
      displayFormats: {}
    },
    ticks: {
      source: "auto",
      callback: false,
      major: {
        enabled: false
      }
    }
  };
  constructor(props) {
    super(props);
    this._cache = {
      data: [],
      labels: [],
      all: []
    };
    this._unit = "day";
    this._majorUnit = void 0;
    this._offsets = {};
    this._normalized = false;
    this._parseOpts = void 0;
  }
  init(scaleOpts, opts = {}) {
    const time = scaleOpts.time || (scaleOpts.time = {});
    const adapter = this._adapter = new adapters._date(scaleOpts.adapters.date);
    adapter.init(opts);
    mergeIf(time.displayFormats, adapter.formats());
    this._parseOpts = {
      parser: time.parser,
      round: time.round,
      isoWeekday: time.isoWeekday
    };
    super.init(scaleOpts);
    this._normalized = opts.normalized;
  }
  parse(raw, index2) {
    if (raw === void 0) {
      return null;
    }
    return parse(this, raw);
  }
  beforeLayout() {
    super.beforeLayout();
    this._cache = {
      data: [],
      labels: [],
      all: []
    };
  }
  determineDataLimits() {
    const options = this.options;
    const adapter = this._adapter;
    const unit = options.time.unit || "day";
    let {
      min,
      max,
      minDefined,
      maxDefined
    } = this.getUserBounds();
    function _applyBounds(bounds) {
      if (!minDefined && !isNaN(bounds.min)) {
        min = Math.min(min, bounds.min);
      }
      if (!maxDefined && !isNaN(bounds.max)) {
        max = Math.max(max, bounds.max);
      }
    }
    if (!minDefined || !maxDefined) {
      _applyBounds(this._getLabelBounds());
      if (options.bounds !== "ticks" || options.ticks.source !== "labels") {
        _applyBounds(this.getMinMax(false));
      }
    }
    min = isNumberFinite(min) && !isNaN(min) ? min : +adapter.startOf(Date.now(), unit);
    max = isNumberFinite(max) && !isNaN(max) ? max : +adapter.endOf(Date.now(), unit) + 1;
    this.min = Math.min(min, max - 1);
    this.max = Math.max(min + 1, max);
  }
  _getLabelBounds() {
    const arr = this.getLabelTimestamps();
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    if (arr.length) {
      min = arr[0];
      max = arr[arr.length - 1];
    }
    return {
      min,
      max
    };
  }
  buildTicks() {
    const options = this.options;
    const timeOpts = options.time;
    const tickOpts = options.ticks;
    const timestamps = tickOpts.source === "labels" ? this.getLabelTimestamps() : this._generate();
    if (options.bounds === "ticks" && timestamps.length) {
      this.min = this._userMin || timestamps[0];
      this.max = this._userMax || timestamps[timestamps.length - 1];
    }
    const min = this.min;
    const max = this.max;
    const ticks = _filterBetween(timestamps, min, max);
    this._unit = timeOpts.unit || (tickOpts.autoSkip ? determineUnitForAutoTicks(timeOpts.minUnit, this.min, this.max, this._getLabelCapacity(min)) : determineUnitForFormatting(this, ticks.length, timeOpts.minUnit, this.min, this.max));
    this._majorUnit = !tickOpts.major.enabled || this._unit === "year" ? void 0 : determineMajorUnit(this._unit);
    this.initOffsets(timestamps);
    if (options.reverse) {
      ticks.reverse();
    }
    return ticksFromTimestamps(this, ticks, this._majorUnit);
  }
  afterAutoSkip() {
    if (this.options.offsetAfterAutoskip) {
      this.initOffsets(this.ticks.map((tick) => +tick.value));
    }
  }
  initOffsets(timestamps = []) {
    let start = 0;
    let end = 0;
    let first, last;
    if (this.options.offset && timestamps.length) {
      first = this.getDecimalForValue(timestamps[0]);
      if (timestamps.length === 1) {
        start = 1 - first;
      } else {
        start = (this.getDecimalForValue(timestamps[1]) - first) / 2;
      }
      last = this.getDecimalForValue(timestamps[timestamps.length - 1]);
      if (timestamps.length === 1) {
        end = last;
      } else {
        end = (last - this.getDecimalForValue(timestamps[timestamps.length - 2])) / 2;
      }
    }
    const limit = timestamps.length < 3 ? 0.5 : 0.25;
    start = _limitValue(start, 0, limit);
    end = _limitValue(end, 0, limit);
    this._offsets = {
      start,
      end,
      factor: 1 / (start + 1 + end)
    };
  }
  _generate() {
    const adapter = this._adapter;
    const min = this.min;
    const max = this.max;
    const options = this.options;
    const timeOpts = options.time;
    const minor = timeOpts.unit || determineUnitForAutoTicks(timeOpts.minUnit, min, max, this._getLabelCapacity(min));
    const stepSize = valueOrDefault(options.ticks.stepSize, 1);
    const weekday = minor === "week" ? timeOpts.isoWeekday : false;
    const hasWeekday = isNumber(weekday) || weekday === true;
    const ticks = {};
    let first = min;
    let time, count;
    if (hasWeekday) {
      first = +adapter.startOf(first, "isoWeek", weekday);
    }
    first = +adapter.startOf(first, hasWeekday ? "day" : minor);
    if (adapter.diff(max, min, minor) > 1e5 * stepSize) {
      throw new Error(min + " and " + max + " are too far apart with stepSize of " + stepSize + " " + minor);
    }
    const timestamps = options.ticks.source === "data" && this.getDataTimestamps();
    for (time = first, count = 0; time < max; time = +adapter.add(time, stepSize, minor), count++) {
      addTick(ticks, time, timestamps);
    }
    if (time === max || options.bounds === "ticks" || count === 1) {
      addTick(ticks, time, timestamps);
    }
    return Object.keys(ticks).sort(sorter).map((x) => +x);
  }
  getLabelForValue(value) {
    const adapter = this._adapter;
    const timeOpts = this.options.time;
    if (timeOpts.tooltipFormat) {
      return adapter.format(value, timeOpts.tooltipFormat);
    }
    return adapter.format(value, timeOpts.displayFormats.datetime);
  }
  format(value, format) {
    const options = this.options;
    const formats = options.time.displayFormats;
    const unit = this._unit;
    const fmt = format || formats[unit];
    return this._adapter.format(value, fmt);
  }
  _tickFormatFunction(time, index2, ticks, format) {
    const options = this.options;
    const formatter = options.ticks.callback;
    if (formatter) {
      return callback(formatter, [time, index2, ticks], this);
    }
    const formats = options.time.displayFormats;
    const unit = this._unit;
    const majorUnit = this._majorUnit;
    const minorFormat = unit && formats[unit];
    const majorFormat = majorUnit && formats[majorUnit];
    const tick = ticks[index2];
    const major = majorUnit && majorFormat && tick && tick.major;
    return this._adapter.format(time, format || (major ? majorFormat : minorFormat));
  }
  generateTickLabels(ticks) {
    let i, ilen, tick;
    for (i = 0, ilen = ticks.length; i < ilen; ++i) {
      tick = ticks[i];
      tick.label = this._tickFormatFunction(tick.value, i, ticks);
    }
  }
  getDecimalForValue(value) {
    return value === null ? NaN : (value - this.min) / (this.max - this.min);
  }
  getPixelForValue(value) {
    const offsets = this._offsets;
    const pos = this.getDecimalForValue(value);
    return this.getPixelForDecimal((offsets.start + pos) * offsets.factor);
  }
  getValueForPixel(pixel) {
    const offsets = this._offsets;
    const pos = this.getDecimalForPixel(pixel) / offsets.factor - offsets.end;
    return this.min + pos * (this.max - this.min);
  }
  _getLabelSize(label) {
    const ticksOpts = this.options.ticks;
    const tickLabelWidth = this.ctx.measureText(label).width;
    const angle = toRadians(this.isHorizontal() ? ticksOpts.maxRotation : ticksOpts.minRotation);
    const cosRotation = Math.cos(angle);
    const sinRotation = Math.sin(angle);
    const tickFontSize = this._resolveTickFontOptions(0).size;
    return {
      w: tickLabelWidth * cosRotation + tickFontSize * sinRotation,
      h: tickLabelWidth * sinRotation + tickFontSize * cosRotation
    };
  }
  _getLabelCapacity(exampleTime) {
    const timeOpts = this.options.time;
    const displayFormats = timeOpts.displayFormats;
    const format = displayFormats[timeOpts.unit] || displayFormats.millisecond;
    const exampleLabel = this._tickFormatFunction(exampleTime, 0, ticksFromTimestamps(this, [exampleTime], this._majorUnit), format);
    const size = this._getLabelSize(exampleLabel);
    const capacity = Math.floor(this.isHorizontal() ? this.width / size.w : this.height / size.h) - 1;
    return capacity > 0 ? capacity : 1;
  }
  getDataTimestamps() {
    let timestamps = this._cache.data || [];
    let i, ilen;
    if (timestamps.length) {
      return timestamps;
    }
    const metas = this.getMatchingVisibleMetas();
    if (this._normalized && metas.length) {
      return this._cache.data = metas[0].controller.getAllParsedValues(this);
    }
    for (i = 0, ilen = metas.length; i < ilen; ++i) {
      timestamps = timestamps.concat(metas[i].controller.getAllParsedValues(this));
    }
    return this._cache.data = this.normalize(timestamps);
  }
  getLabelTimestamps() {
    const timestamps = this._cache.labels || [];
    let i, ilen;
    if (timestamps.length) {
      return timestamps;
    }
    const labels = this.getLabels();
    for (i = 0, ilen = labels.length; i < ilen; ++i) {
      timestamps.push(parse(this, labels[i]));
    }
    return this._cache.labels = this._normalized ? timestamps : this.normalize(timestamps);
  }
  normalize(values) {
    return _arrayUnique(values.sort(sorter));
  }
};
function interpolate2(table, val, reverse) {
  let lo = 0;
  let hi = table.length - 1;
  let prevSource, nextSource, prevTarget, nextTarget;
  if (reverse) {
    if (val >= table[lo].pos && val <= table[hi].pos) {
      ({
        lo,
        hi
      } = _lookupByKey(table, "pos", val));
    }
    ({
      pos: prevSource,
      time: prevTarget
    } = table[lo]);
    ({
      pos: nextSource,
      time: nextTarget
    } = table[hi]);
  } else {
    if (val >= table[lo].time && val <= table[hi].time) {
      ({
        lo,
        hi
      } = _lookupByKey(table, "time", val));
    }
    ({
      time: prevSource,
      pos: prevTarget
    } = table[lo]);
    ({
      time: nextSource,
      pos: nextTarget
    } = table[hi]);
  }
  const span = nextSource - prevSource;
  return span ? prevTarget + (nextTarget - prevTarget) * (val - prevSource) / span : prevTarget;
}
var TimeSeriesScale = class extends TimeScale {
  static id = "timeseries";
  static defaults = TimeScale.defaults;
  constructor(props) {
    super(props);
    this._table = [];
    this._minPos = void 0;
    this._tableRange = void 0;
  }
  initOffsets() {
    const timestamps = this._getTimestampsForTable();
    const table = this._table = this.buildLookupTable(timestamps);
    this._minPos = interpolate2(table, this.min);
    this._tableRange = interpolate2(table, this.max) - this._minPos;
    super.initOffsets(timestamps);
  }
  buildLookupTable(timestamps) {
    const {
      min,
      max
    } = this;
    const items = [];
    const table = [];
    let i, ilen, prev, curr, next;
    for (i = 0, ilen = timestamps.length; i < ilen; ++i) {
      curr = timestamps[i];
      if (curr >= min && curr <= max) {
        items.push(curr);
      }
    }
    if (items.length < 2) {
      return [{
        time: min,
        pos: 0
      }, {
        time: max,
        pos: 1
      }];
    }
    for (i = 0, ilen = items.length; i < ilen; ++i) {
      next = items[i + 1];
      prev = items[i - 1];
      curr = items[i];
      if (Math.round((next + prev) / 2) !== curr) {
        table.push({
          time: curr,
          pos: i / (ilen - 1)
        });
      }
    }
    return table;
  }
  _generate() {
    const min = this.min;
    const max = this.max;
    let timestamps = super.getDataTimestamps();
    if (!timestamps.includes(min) || !timestamps.length) {
      timestamps.splice(0, 0, min);
    }
    if (!timestamps.includes(max) || timestamps.length === 1) {
      timestamps.push(max);
    }
    return timestamps.sort((a, b) => a - b);
  }
  _getTimestampsForTable() {
    let timestamps = this._cache.all || [];
    if (timestamps.length) {
      return timestamps;
    }
    const data = this.getDataTimestamps();
    const label = this.getLabelTimestamps();
    if (data.length && label.length) {
      timestamps = this.normalize(data.concat(label));
    } else {
      timestamps = data.length ? data : label;
    }
    timestamps = this._cache.all = timestamps;
    return timestamps;
  }
  getDecimalForValue(value) {
    return (interpolate2(this._table, value) - this._minPos) / this._tableRange;
  }
  getValueForPixel(pixel) {
    const offsets = this._offsets;
    const decimal = this.getDecimalForPixel(pixel) / offsets.factor - offsets.end;
    return interpolate2(this._table, decimal * this._tableRange + this._minPos, true);
  }
};
var scales = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  RadialLinearScale,
  TimeScale,
  TimeSeriesScale
});
var registerables = [controllers, elements, plugins, scales];

// node_modules/chart.js/auto/auto.js
Chart.register(...registerables);
var auto_default = Chart;

// src/app/guest-reviews/guest-reviews.util.ts
function reviewDayKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function startOfToday() {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}
function latestReviewDay(reviews) {
  const days = new Set((reviews || []).map((review) => reviewDayKey(review?.created_on)).filter((day) => day));
  if (days.size === 0) {
    return "";
  }
  const oldest = [...days].sort()[0];
  const cursor = startOfToday();
  for (let i = 0; i < 400; i++) {
    const key = reviewDayKey(cursor);
    if (days.has(key)) {
      return key;
    }
    if (key <= oldest) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return [...days].sort().reverse()[0];
}
function reviewsForDashboard(reviews) {
  const day = latestReviewDay(reviews);
  if (!day) {
    return [];
  }
  return (reviews || []).filter((review) => reviewDayKey(review?.created_on) === day);
}

// src/app/admin-dashboard/admin-dashboard.component.ts
var _c0 = (a0) => ({ "selected": a0 });
function AdminDashboardComponent_li_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 64)(1, "a", 65);
    \u0275\u0275listener("click", function AdminDashboardComponent_li_47_Template_a_click_1_listener() {
      const year_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setYear(year_r2));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const year_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", year_r2, " ");
  }
}
function AdminDashboardComponent_li_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 64)(1, "a", 65);
    \u0275\u0275listener("click", function AdminDashboardComponent_li_61_Template_a_click_1_listener() {
      const year_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setReviewYear(year_r5));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const year_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", year_r5, " ");
  }
}
function AdminDashboardComponent_ng_container_67_i_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 69);
  }
}
function AdminDashboardComponent_ng_container_67_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 70);
  }
}
function AdminDashboardComponent_ng_container_67_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 71);
  }
}
function AdminDashboardComponent_ng_container_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AdminDashboardComponent_ng_container_67_i_1_Template, 1, 0, "i", 66)(2, AdminDashboardComponent_ng_container_67_i_2_Template, 1, 0, "i", 67)(3, AdminDashboardComponent_ng_container_67_i_3_Template, 1, 0, "i", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const star_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r6 === "full");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r6 === "half");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r6 === "empty");
  }
}
function AdminDashboardComponent_div_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275text(1, " Room Number is required ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_div_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275text(1, " Start Date is required ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_div_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275text(1, " End Date is required ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_div_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275text(1, " End Date must be greater than or equal to Start Date ");
    \u0275\u0275elementEnd();
  }
}
function AdminDashboardComponent_tr_119_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 73);
    \u0275\u0275text(2, " No guests available ");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_tr_120_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const guest_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r7.Reserve_No);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r7.Guest_detail[0].First_Name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r7.Room_No);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r7.Adult_Pax + guest_r7.Child_Pax);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 6, guest_r7.Arrival_Date, "dd MMM yyyy, hh:mm a"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 9, guest_r7.Departure_Date, "dd MMM yyyy, hh:mm a"));
  }
}
function AdminDashboardComponent_tr_145_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 73);
    \u0275\u0275text(2, " No reviews available ");
    \u0275\u0275elementEnd()();
  }
}
function AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_i_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 78);
  }
}
function AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 79);
  }
}
function AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 80);
  }
}
function AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_i_1_Template, 1, 0, "i", 75)(2, AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_i_2_Template, 1, 0, "i", 76)(3, AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_i_3_Template, 1, 0, "i", 77);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const star_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r8 === "full");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r8 === "half");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r8 === "empty");
  }
}
function AdminDashboardComponent_tr_146_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AdminDashboardComponent_tr_146_ng_container_6_ng_container_1_Template, 4, 3, "ng-container", 35);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const reviewItem_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.getStarArray(reviewItem_r9.rating));
  }
}
function AdminDashboardComponent_tr_146_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "-");
  }
}
function AdminDashboardComponent_tr_146_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275template(6, AdminDashboardComponent_tr_146_ng_container_6_Template, 2, 1, "ng-container", 74)(7, AdminDashboardComponent_tr_146_ng_template_7_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const reviewItem_r9 = ctx.$implicit;
    const noRating_r10 = \u0275\u0275reference(8);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r9.reserve_no || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r9.room_no || "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", reviewItem_r9.rating != null)("ngIfElse", noRating_r10);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(reviewItem_r9.service_name || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r9.feedback_text || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r9.created_on ? \u0275\u0275pipeBind2(15, 7, reviewItem_r9.created_on, "dd MMM yyyy, hh:mm a") : "-");
  }
}
function AdminDashboardComponent_tr_178_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 73);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedButton === "asap" ? "No ASAP tasks available" : ctx_r2.selectedButton === "escalated" ? "No escalated tasks available" : ctx_r2.selectedButton === "completed" ? "No completed tasks available" : "No records available", " ");
  }
}
function AdminDashboardComponent_tr_179_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const service_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r11.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r11.guest_name || service_r11.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r11.service.service_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r11.service.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r11.order_date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r11.order_time);
  }
}
var AdminDashboardComponent = class _AdminDashboardComponent {
  route;
  alerts;
  localStorageService;
  taskManagementService;
  bookingService;
  routerUrl;
  eRef;
  hotellistService;
  loaderService;
  pendingRequests = 0;
  constructor(route, alerts, localStorageService, taskManagementService, bookingService, routerUrl, eRef, hotellistService, loaderService) {
    this.route = route;
    this.alerts = alerts;
    this.localStorageService = localStorageService;
    this.taskManagementService = taskManagementService;
    this.bookingService = bookingService;
    this.routerUrl = routerUrl;
    this.eRef = eRef;
    this.hotellistService = hotellistService;
    this.loaderService = loaderService;
  }
  decrementPendingRequests() {
    this.pendingRequests--;
    if (this.pendingRequests <= 0) {
      this.loaderService.emitComplete();
    }
  }
  summaryCards = [
    { label: "Guest Logged", count: "087" },
    { label: "Total Request", count: "65" },
    { label: "Completed", count: "56" },
    { label: "Escalated", count: "2" }
  ];
  // For filter dropdown
  selectedUsageFilter = "Last Year";
  isUsageDropdownOpen = false;
  tasks = [];
  escalatedTask = [];
  deliveredTask = [];
  // Guest data
  guestData = [
    { resNo: "84721", guestName: "Aanya Kapoor", roomNo: 101, noOfGuests: 2, checkIn: "10/12/24", checkOut: "15/12/24" },
    { resNo: "93845", guestName: "Raghav Mehta", roomNo: 202, noOfGuests: 1, checkIn: "18/12/24", checkOut: "20/12/24" },
    { resNo: "10234", guestName: "Sanjana Iyer", roomNo: 305, noOfGuests: 3, checkIn: "22/12/24", checkOut: "28/12/24" },
    { resNo: "64829", guestName: "Vihaan Singh", roomNo: 410, noOfGuests: 4, checkIn: "24/12/24", checkOut: "01/01/25" },
    { resNo: "75913", guestName: "Meera Nandakumar", roomNo: 115, noOfGuests: 2, checkIn: "19/12/24", checkOut: "23/12/24" },
    { resNo: "82394", guestName: "Arjun Das", roomNo: 509, noOfGuests: 3, checkIn: "30/12/24", checkOut: "04/01/25" },
    { resNo: "54927", guestName: "Kavya Sinha", roomNo: 206, noOfGuests: 2, checkIn: "25/12/24", checkOut: "31/12/24" },
    { resNo: "72831", guestName: "Dhruv Khanna", roomNo: 307, noOfGuests: 1, checkIn: "27/12/24", checkOut: "02/01/25" },
    { resNo: "63928", guestName: "Tara Reddy", roomNo: 412, noOfGuests: 2, checkIn: "21/12/24", checkOut: "26/12/24" },
    { resNo: "49573", guestName: "Neeraj Verma", roomNo: 108, noOfGuests: 4, checkIn: "29/12/24", checkOut: "06/01/25" }
  ];
  // Service data
  serviceData = [
    { roomNo: 500, name: "Nayan Brar", serviceType: "Room Spray", serviceDept: "Electrical", assignee: "Varghese" },
    { roomNo: 123, name: "Sabari", serviceType: "Room Towel", serviceDept: "Plumbing", assignee: "Tom" },
    { roomNo: 600, name: "Vineeth Raj", serviceType: "Hand Towels", serviceDept: "Delivery", assignee: "Jadeja" },
    { roomNo: 124, name: "Priyanka", serviceType: "Body Spray", serviceDept: "House Keeping", assignee: "Varun" },
    { roomNo: 984, name: "Vijayan", serviceType: "Soap", serviceDept: "House Keeping", assignee: "Sivaji" },
    { roomNo: 333, name: "Vignesh", serviceType: "Bath Towel", serviceDept: "House Keeping", assignee: "Michael" },
    { roomNo: 401, name: "Sneha", serviceType: "Toothpaste", serviceDept: "Delivery", assignee: "Anita" },
    { roomNo: 215, name: "Arun", serviceType: "Shampoo", serviceDept: "House Keeping", assignee: "George" },
    { roomNo: 702, name: "Ritika", serviceType: "Face Tissue", serviceDept: "House Keeping", assignee: "Rahul" },
    { roomNo: 319, name: "Karthik", serviceType: "Body Lotion", serviceDept: "Electrical", assignee: "Mohan" }
  ];
  // Selected service 
  selectedButton = "asap";
  // Tracks the selected button
  allBookings = [];
  guestReviews = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  activities = {
    guest_status: {
      GuestLogged: 0,
      TotalRequest: 0,
      Completed: 0,
      Escalated: 0
    }
  };
  // report
  report;
  roomNo = "";
  startDate = "";
  endDate = "";
  minDate = "";
  maxDate = "";
  // year (graph)
  years = [];
  selectedYear = (/* @__PURE__ */ new Date()).getFullYear().toString();
  guestUsageChart;
  // reviews
  selectedReviewYear = (/* @__PURE__ */ new Date()).getFullYear().toString();
  isReviewDropdownOpen = false;
  review = {
    reviews_count: 0,
    avg_rating: 0
  };
  memberId;
  // Newly added for validation
  // dateError: boolean = false;
  roomError = false;
  startDateError = false;
  endDateError = false;
  dateError = false;
  // End of newly added for validation
  /*   async ngOnInit(): Promise<void> {
      const currentYear = new Date().getFullYear();
      this.selectedYear = currentYear.toString();
      this.selectedReviewYear = currentYear.toString();
  
      // Default min/max date and report dates
      this.minDate = `${currentYear}-01-01`;
      this.maxDate = `${currentYear}-12-31`;
  
      const today = new Date();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      this.startDate = `${currentYear}-01-01`;
      this.endDate = `${currentYear}-${mm}-${dd}`;
  
      this.loaderService.emitLoading();
      try {
        this.memberId = this.localStorageService.get('MemberId');
        console.log('Local Storage MemberId:', this.memberId);
        let createdYear = currentYear;
        if (this.memberId !== undefined && this.memberId !== null && this.memberId !== '' && this.memberId !== 'undefined' && this.memberId !== 'null') {
          const customer = await this.getCustomerById(this.memberId);
          console.log('Customer fetched from API:', customer);
          if (customer && customer.created_on) {
            createdYear = new Date(customer.created_on).getFullYear();
            console.log('Customer created_on:', customer.created_on, 'Evaluated createdYear:', createdYear);
          }
        }
  
        // Update year dropdown range
        this.years = [];
        const startYear = Math.min(createdYear, currentYear);
        for (let year = startYear; year <= currentYear; year++) {
          this.years.push(year);
        }
        console.log('Generated years range:', this.years);
  
        // Update Report calendar min/max
        this.minDate = `${createdYear}-01-01`;
        this.maxDate = `${currentYear}-12-31`;
        console.log('minDate:', this.minDate, 'maxDate:', this.maxDate);
  
        this.pendingRequests = 3;
        this.guestActivity(this.selectedYear, this.selectedReviewYear);
        this.getAllBookings();
        this.selectButton('asap', false);
      } catch (err) {
        console.error('Error fetching customer:', err);
        this.years = [currentYear];
        this.pendingRequests = 3;
        this.guestActivity(this.selectedYear, this.selectedReviewYear);
        this.getAllBookings();
        this.selectButton('asap', false);
      }
    }
   */
  ngOnInit() {
    return __async(this, null, function* () {
      const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
      const today = /* @__PURE__ */ new Date();
      this.selectedYear = currentYear.toString();
      this.selectedReviewYear = currentYear.toString();
      this.minDate = `${currentYear}-01-01`;
      this.maxDate = today.toISOString().split("T")[0];
      this.startDate = `${currentYear}-01-01`;
      this.endDate = today.toISOString().split("T")[0];
      this.loaderService.emitLoading();
      try {
        this.memberId = this.localStorageService.get("MemberId");
        let createdDate = new Date(currentYear, 0, 1);
        if (this.memberId && this.memberId !== "undefined" && this.memberId !== "null") {
          const customer = yield this.getCustomerById(this.memberId);
          if (customer?.created_on) {
            createdDate = new Date(customer.created_on);
          }
        }
        const createdYear = createdDate.getFullYear();
        this.years = [];
        for (let year = createdYear; year <= currentYear; year++) {
          this.years.push(year);
        }
        this.minDate = createdDate.toISOString().split("T")[0];
        this.maxDate = today.toISOString().split("T")[0];
        this.startDate = "";
        this.endDate = "";
        this.pendingRequests = 4;
        this.guestActivity(this.selectedYear, this.selectedReviewYear);
        this.getAllBookings();
        this.getAllGuestReviews();
        this.selectButton("asap", false);
      } catch (err) {
        console.error("Error fetching customer:", err);
        this.years = [currentYear];
        this.pendingRequests = 4;
        this.guestActivity(this.selectedYear, this.selectedReviewYear);
        this.getAllBookings();
        this.getAllGuestReviews();
        this.selectButton("asap", false);
      }
    });
  }
  // getCustomerById(hotelId: any): Promise<any> {
  getCustomerById(memberId) {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: hotelId
          "customer_member_id": memberId
        }
      }
    };
    return new Promise((resolve2, reject) => {
      this.hotellistService.getSignupAllCustomers(requestBody).subscribe({
        next: (resp) => {
          if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
            const userData = resp.result.data[0];
            resolve2(userData);
          } else {
            reject("Customer not found");
          }
        },
        error: reject
      });
    });
  }
  clickout(event) {
    const usageContainer = this.eRef.nativeElement.querySelector(".usage-dropdown-container");
    const reviewContainer = this.eRef.nativeElement.querySelector(".review-dropdown-container");
    if (usageContainer && !usageContainer.contains(event.target)) {
      this.isUsageDropdownOpen = false;
    }
    if (reviewContainer && !reviewContainer.contains(event.target)) {
      this.isReviewDropdownOpen = false;
    }
  }
  toggleUsageDropdown(event) {
    event.stopPropagation();
    this.isUsageDropdownOpen = !this.isUsageDropdownOpen;
  }
  setUsageFilter(filter) {
    this.selectedUsageFilter = filter;
    this.isUsageDropdownOpen = false;
  }
  setYear(year) {
    this.selectedYear = year;
    this.isUsageDropdownOpen = false;
    this.loaderService.emitLoading();
    this.pendingRequests = 1;
    this.guestActivity(this.selectedYear, this.selectedReviewYear);
  }
  toggleReviewDropdown(event) {
    event.stopPropagation();
    this.isReviewDropdownOpen = !this.isReviewDropdownOpen;
  }
  setReviewYear(year) {
    this.selectedReviewYear = year;
    this.isReviewDropdownOpen = false;
    this.loaderService.emitLoading();
    this.pendingRequests = 1;
    this.guestActivity(this.selectedYear, this.selectedReviewYear);
  }
  // guestActivity(usageYear: string, reviewYear: string) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": {
  //         "member_id": this.memberId
  //       },
  //       "pagination": true,
  //       "paginationDetails": {
  //         "limit": 0,
  //         "pageSize": 10
  //       },
  //       "sorting": true,
  //       "sortingDetails": {
  //         "email": -1
  //       }
  //     }
  //   }
  //   console.log(requestBody);
  //   this.bookingService.getAllDashboard(requestBody).subscribe(
  //     resp => {
  //       if (resp) {
  //         this.activities = resp.result.data;
  //         // console.log(this.activities, "All activity");
  //         // const guestUsageData = Object.values(resp.result.data.guest_activity) as number[];
  //         // pass to chart
  //         // this.createGuestUsageChart(guestUsageData);
  //         // Get guest_activity for selected year
  //         const guestYearData = resp.result.data.guest_activity[usageYear];
  //         if (guestYearData && guestYearData.length > 0) {
  //           const guestUsageData = Object.values(guestYearData[0]) as number[];
  //           this.createGuestUsageChart(guestUsageData);
  //         } else {
  //           // If no data, pass zeros
  //           this.createGuestUsageChart(new Array(12).fill(0));
  //         }
  //         const reviewYearData = resp.result.data.reviews[reviewYear];
  //         // console.log('Review Year Data:', reviewYearData);
  //         if (reviewYearData && reviewYearData.length > 0) {
  //           this.review = reviewYearData[0];
  //           // console.log('Review:',this.review);
  //         } else {
  //           // If no data, pass zeros
  //           this.review = {
  //             "reviews_count": 0,
  //             "avg_rating": 0
  //           }
  //         }
  //         this.getStarArray(this.review.avg_ratings);
  //       }
  //     },
  //     err => {
  //       if (err.error.statusCode === 403) {
  //         this.alerts.error('Session Time Out! Please login Again', this.options)
  //         this.routerUrl.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alerts.error(err.error.message, this.options)
  //       }
  //       else {
  //         this.alerts.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   )
  // }
  guestActivity(usageYear, reviewYear) {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { member_id: this.memberId }
        /*  pagination: true,
         paginationDetails: {
           limit: 0,
           pageSize: 10
         },
         sorting: true,
         sortingDetails: {
           email: -1
         } */
      }
    };
    this.bookingService.getAllDashboard(requestBody).subscribe((resp) => {
      const data = resp?.result?.data || {};
      this.activities = {
        guest_status: {
          GuestLogged: data.guest_status?.GuestLogged || 0,
          TotalRequest: data.guest_status?.TotalRequest || 0,
          Completed: data.guest_status?.Completed || 0,
          Escalated: data.guest_status?.Escalated || 0
        }
      };
      const guestYearData = data.guest_activity?.[usageYear] || [];
      if (guestYearData.length > 0) {
        const guestUsageData = Object.values(guestYearData[0]).map((val) => val || 0);
        this.createGuestUsageChart(guestUsageData);
      } else {
        this.createGuestUsageChart(new Array(12).fill(0));
      }
      const reviewYearData = data.reviews?.[reviewYear] || [];
      if (reviewYearData.length > 0) {
        this.review = {
          reviews_count: reviewYearData[0].reviews_count || 0,
          avg_rating: reviewYearData[0].avg_rating || 0
        };
      } else {
        this.review = { reviews_count: 0, avg_rating: 0 };
      }
      this.getStarArray(this.review.avg_rating);
      this.decrementPendingRequests();
    }, (err) => {
      if (err.error?.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routerUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error?.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
      this.decrementPendingRequests();
    });
  }
  getStarArray(rating) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push("full");
      } else if (rating >= i - 0.5) {
        stars.push("half");
      } else {
        stars.push("empty");
      }
    }
    return stars;
  }
  // createGuestUsageChart(data: number[]) {
  //   const canvas = document.getElementById('guestUsageChart') as HTMLCanvasElement;
  //   const ctx = canvas.getContext('2d');
  //   if (ctx) {
  //     new Chart(ctx, {
  //       type: 'line',
  //       data: {
  //         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  //         datasets: [{
  //           label: 'Guest Usage',
  //           data: data, // coming from API
  //           borderColor: '#FFDA2D',
  //           backgroundColor: 'transparent',
  //           borderWidth: 4,
  //           pointRadius: 0,
  //           tension: 0.4,
  //           fill: false
  //         }]
  //       },
  //       options: {
  //         responsive: true,
  //         maintainAspectRatio: false,
  //         scales: {
  //           x: {
  //             grid: { display: false },
  //             ticks: { color: '#838383' },
  //             border: { display: false }
  //           },
  //           y: {
  //             min: 0,
  //             max: 100,
  //             ticks: {
  //               stepSize: 25,
  //               color: '#838383'
  //             },
  //             grid: {
  //               color: '#E4E5E7'
  //             },
  //             border: { display: false }
  //           }
  //         },
  //         plugins: {
  //           legend: { display: false },
  //           tooltip: {
  //             enabled: true,
  //             backgroundColor: '#000',
  //             titleColor: '#fff',
  //             bodyColor: '#fff'
  //           }
  //         }
  //       }
  //     });
  //   }
  // }
  createGuestUsageChart(data, retryCount = 0) {
    const canvas = document.getElementById("guestUsageChart");
    if (!canvas) {
      if (retryCount < 3) {
        setTimeout(() => {
          this.createGuestUsageChart(data, retryCount + 1);
        }, 100);
      } else {
      }
      return;
    }
    const ctx = canvas.getContext("2d");
    if (ctx) {
      if (this.guestUsageChart) {
        this.guestUsageChart.destroy();
      }
      this.guestUsageChart = new auto_default(ctx, {
        type: "line",
        data: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          datasets: [{
            label: "Guest Usage",
            data,
            // coming from API
            borderColor: "#FFDA2D",
            backgroundColor: "transparent",
            borderWidth: 4,
            pointRadius: 0,
            tension: 0.4,
            fill: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: "#838383" },
              border: { display: false }
            },
            y: {
              min: 0,
              max: 100,
              ticks: {
                stepSize: 20,
                color: "#838383"
              },
              grid: {
                color: "#E4E5E7"
              },
              border: { display: false }
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              enabled: true,
              backgroundColor: "#000",
              titleColor: "#fff",
              bodyColor: "#fff"
            }
          }
        }
      });
    }
  }
  selectButton(button, showLoader = true) {
    this.selectedButton = button;
    if (showLoader) {
      this.loaderService.emitLoading();
      this.pendingRequests = 1;
    }
    switch (this.selectedButton) {
      case "asap":
        this.getAllAsapTask();
        break;
      case "escalated":
        this.getAllEscalatedTask();
        break;
      case "completed":
        this.getAllDeliveredTask();
        break;
      default:
        console.warn(`Unknown button selected: ${this.selectedButton}`);
        if (showLoader) {
          this.loaderService.emitComplete();
        }
        break;
    }
  }
  navigateToBookings() {
    this.routerUrl.navigate(["/bookings"]);
  }
  navigateToGuestReviews() {
    this.routerUrl.navigate(["/guest-reviews"]);
  }
  navigateToTask() {
    this.routerUrl.navigate(["/task-management"]);
  }
  getAllAsapTask() {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.memberId,
          "status": "ASAP"
        },
        "pagination": false,
        "sorting": true,
        "sortingDetails": { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          this.tasks = response.result.data.slice(0, 10);
        }
        this.decrementPendingRequests();
      },
      error: (err) => {
        console.error("Task API Error:", err);
        this.decrementPendingRequests();
      }
    });
  }
  getAllDeliveredTask() {
    let memberId = this.localStorageService.get("MemberId");
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.memberId,
          "status": "Delivered"
        },
        "pagination": false,
        "sorting": true,
        "sortingDetails": { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          this.tasks = response.result.data.slice(0, 10);
        }
        this.decrementPendingRequests();
      },
      error: (err) => {
        console.error("Task API Error:", err);
        this.decrementPendingRequests();
      }
    });
  }
  getAllEscalatedTask() {
    let memberId = this.localStorageService.get("MemberId");
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.memberId,
          "status": "Escalated"
        },
        "pagination": false,
        "sorting": true,
        "sortingDetails": { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          this.tasks = response.result.data.slice(0, 10);
        }
        this.decrementPendingRequests();
      },
      error: (err) => {
        console.error("Task API Error:", err);
        this.decrementPendingRequests();
      }
    });
  }
  getAllGuestReviews() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.memberId
        },
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllRatings(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          this.guestReviews = reviewsForDashboard(response.result?.data || []);
        } else {
          this.guestReviews = [];
        }
        this.decrementPendingRequests();
      },
      error: (err) => {
        this.guestReviews = [];
        if (err.error?.statusCode === 403) {
          this.alerts.error("Session Time Out! Please login Again", this.options);
          this.routerUrl.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error?.message) {
          this.alerts.error(err.error.message, this.options);
        } else {
          this.alerts.error("Something bad happened. Please try again!", this.options);
        }
        this.decrementPendingRequests();
      }
    });
  }
  getAllBookings() {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.memberId
        },
        "pagination": false,
        /* "paginationDetails": {
          "limit": 0,
          "pageSize": 10
        }, */
        "sorting": true,
        "sortingDetails": {
          "email": -1
        }
      }
    };
    this.bookingService.getAllBookings(requestBody).subscribe((resp) => {
      if (resp) {
        this.allBookings = resp.result.data;
      }
      this.decrementPendingRequests();
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routerUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
      this.decrementPendingRequests();
    });
  }
  roomReport(roomNo) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          // "member_id": "INM00071",
          "member_id": this.memberId,
          "room_no": roomNo
        },
        "pagination": false,
        /* "paginationDetails": {
          "limit": 0,
          "pageSize": 10
        }, */
        "sorting": true,
        "sortingDetails": {
          "email": -1
        }
      }
    };
    this.bookingService.getAllReport(requestBody).subscribe((resp) => {
      if (resp) {
        this.report = resp.result.data;
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routerUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  // Newly added for validation
  // For navigating to reports
  /* generateReport() {
    this.validateDates();
    if (!this.dateError) {
      // console.log(this.roomNo, this.startDate, this.endDate);
      this.localStorageService.set('RoomNo', this.roomNo);
      this.localStorageService.set('StartDate', this.startDate);
      this.localStorageService.set('EndDate', this.endDate);
      this.routerUrl.navigate(['/report'], {
        state: {
          roomNo: this.roomNo,
          startDate: this.startDate,
          endDate: this.endDate
        }
      });
    }
  } */
  /*  validateDates() {
    // console.log('Room No:', this.roomNo);
    // console.log('Start Date:', this.startDate);
    // console.log('End Date:', this.endDate);
    if (this.startDate && this.endDate) {
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);
      this.dateError = end < start; // true if end is before start
    }
  } */
  validateDates() {
    if (this.startDate && this.endDate) {
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);
      this.dateError = end < start;
    }
  }
  generateReport() {
    this.roomError = !this.roomNo;
    this.startDateError = !this.startDate;
    this.endDateError = !this.endDate;
    this.validateDates();
    if (this.roomError || this.startDateError || this.endDateError || this.dateError) {
      return;
    }
    this.localStorageService.set("RoomNo", this.roomNo);
    this.localStorageService.set("StartDate", this.startDate);
    this.localStorageService.set("EndDate", this.endDate);
    this.routerUrl.navigate(["/report"], {
      state: {
        roomNo: this.roomNo,
        startDate: this.startDate,
        endDate: this.endDate
      }
    });
  }
  clearRoomError() {
    if (this.roomNo) {
      this.roomError = false;
    }
  }
  clearStartDateError() {
    if (this.startDate) {
      this.startDateError = false;
    }
  }
  clearEndDateError() {
    if (this.endDate) {
      this.endDateError = false;
    }
    this.validateDates();
  }
  static \u0275fac = function AdminDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(BookingsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(LoaderService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], hostBindings: function AdminDashboardComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function AdminDashboardComponent_click_HostBindingHandler($event) {
        return ctx.clickout($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 180, vars: 41, consts: [["noRating", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "row", "mb-4"], [1, "col-md-8", 2, "padding-left", "0 !important"], [1, "fw-bolder", "mb-3"], [1, "fw-medium", 2, "color", "#9E9E9E", "font-size", "15px"], [1, "row"], [1, "ms-3", "d-flex", "justify-content-between", "category-section", "border", "rounded", 2, "border-color", "#9E9E9E", "padding", "10px", "width", "97%"], [1, "d-flex", "align-items-center", "px-2", "py-1"], ["src", "assets/images/guestezee/logged.png", "alt", "Platinum Icon", "width", "40", 1, "me-2", "rounded-circle", "p-2", 2, "background-color", "#FFFDE7"], [1, "d-block"], [2, "color", "#8F9899", "font-size", "14px"], [1, "d-flex", "align-items-center", "px-2", "py-1", 2, "border-left", "1px solid #E9E9E9"], ["src", "assets/images/guestezee/request.png", "alt", "Gold Icon", "width", "40", 1, "me-2", "rounded-circle", "p-2", 2, "background-color", "#FFFDE7"], ["src", "assets/images/guestezee/completed.png", "alt", "Silver Icon", "width", "40", 1, "me-2", "rounded-circle", "p-2", 2, "background-color", "#FFFDE7"], ["src", "assets/images/guestezee/escalatedC.png", "alt", "Bronze Icon", "width", "40", 1, "me-2", "rounded-circle", "p-2", 2, "background-color", "#FFFDE7"], [1, "card", "p-3", "mt-4", "ms-3", "mb-3", "shadow-sm", "rounded-3", "bg-white", "h-100", 2, "width", "97%"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "fw-semibold", "mb-0"], [1, "position-relative", "d-inline-block", "me-2", "usage-dropdown-container"], [1, "btn", "shadow-none", "btn-sm", "dropdown-toggle", 2, "width", "90px", "background-color", "#F5F4FD", 3, "click"], [1, "dropdown-menu", 2, "max-height", "200px", "overflow-y", "auto", "min-width", "90px", "background-color", "#F5F4FD"], ["style", "list-style: none;", 4, "ngFor", "ngForOf"], [1, "chart-container"], ["id", "guestUsageChart"], [1, "col-md-4"], [1, "col-md-12"], [1, "card", "review-card", "px-3", "py-2", "mb-2", "text-center", 2, "background", "linear-gradient(290.19deg, #FFFFFF 32.26%, #EBF0F2 100%)", "border-color", "#E9E9E9"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "fw-bold", 2, "color", "#0B0B12"], [1, "position-relative", "d-inline-block", "review-dropdown-container"], [1, "fw-bold", "mt-2", "mb-0", 2, "color", "#9b9b9b", "text-align", "start", "font-size", "20px"], [2, "color", "#800020"], [4, "ngFor", "ngForOf"], [1, "ms-2", "fw-bold", 2, "font-size", "14px", "color", "#252525"], ["src", "assets/images/guestezee/girl.png", "alt", "Star illustration", 1, "img-fluid", "mt-2"], [1, "card", "px-3", "py-2", 2, "background", "linear-gradient(290.19deg, #FFFFFF 32.26%, #EBF0F2 100%)", "border-color", "#E9E9E9"], [1, "mb-1", "fw-bold", 2, "font-size", "18px"], [1, "mb-2"], [1, "form-label", "fw-bold", 2, "font-size", "14px"], ["type", "text", "placeholder", "Room Number", "name", "roomNo", 1, "form-control", "bg-white", 2, "font-size", "14px", 3, "ngModelChange", "input", "ngModel"], ["style", "color:red;font-size:13px;margin-top:4px", 4, "ngIf"], [1, "row", "mb-2"], [1, "col-6"], ["type", "date", "name", "startDate", 1, "form-control", "bg-white", 2, "font-size", "14px", 3, "ngModelChange", "change", "ngModel", "min", "max"], [1, "form-label", "fw-bold"], ["type", "date", "name", "endDate", 1, "form-control", 2, "font-size", "14px", "background-color", "white", 3, "ngModelChange", "change", "ngModel", "min", "max"], ["style", "color: red; font-size: 13px; margin-top: 4px;", 4, "ngIf"], ["type", "button", 1, "btn", "fw-medium", "w-100", "rounded", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "guest-booking-table"], [1, "d-flex", "justify-content-between", "border-bottom"], [1, "fw-bold", "mb-1", 2, "font-size", "15px"], [1, "fw-bold", "mb-1", 2, "font-size", "15px", "cursor", "pointer", 3, "click"], [1, "fas", "fa-chevron-right", 2, "font-size", "9px !important"], [1, "table", "guest-reviews"], [4, "ngIf"], [1, "services"], [1, "d-flex", "justify-content-between"], [1, "fw-bold", "mb-2", 2, "font-size", "15px"], [1, "d-flex", "justify-content-between", 2, "gap", "1rem"], [1, "btn", "fw-semibold", "shadow-none", 2, "border-radius", "6px", "width", "25%", "font-size", "14px", 3, "click", "ngClass"], [1, "table", "services-table"], [2, "list-style", "none"], [1, "dropdown-item", "text-center", "py-1", 2, "cursor", "pointer", 3, "click"], ["class", "bi bi-star-fill", "style", "color: #FFC300; font-size: 15px;", 4, "ngIf"], ["class", "bi bi-star-half", "style", "color: #FFC300; font-size: 15px;", 4, "ngIf"], ["class", "bi bi-star", "style", "color: #E0E0E0; font-size: 15px;", 4, "ngIf"], [1, "bi", "bi-star-fill", 2, "color", "#FFC300", "font-size", "15px"], [1, "bi", "bi-star-half", 2, "color", "#FFC300", "font-size", "15px"], [1, "bi", "bi-star", 2, "color", "#E0E0E0", "font-size", "15px"], [2, "color", "red", "font-size", "13px", "margin-top", "4px"], ["colspan", "6", 2, "text-align", "center", "color", "#888"], [4, "ngIf", "ngIfElse"], ["class", "bi bi-star-fill", "style", "color: #FFC300; font-size: 14px;", 4, "ngIf"], ["class", "bi bi-star-half", "style", "color: #FFC300; font-size: 14px;", 4, "ngIf"], ["class", "bi bi-star", "style", "color: #E0E0E0; font-size: 14px;", 4, "ngIf"], [1, "bi", "bi-star-fill", 2, "color", "#FFC300", "font-size", "14px"], [1, "bi", "bi-star-half", 2, "color", "#FFC300", "font-size", "14px"], [1, "bi", "bi-star", 2, "color", "#E0E0E0", "font-size", "14px"]], template: function AdminDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "h5", 6);
      \u0275\u0275text(7, "Guest Activity");
      \u0275\u0275element(8, "span", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 8)(10, "div", 9)(11, "div", 10);
      \u0275\u0275element(12, "img", 11);
      \u0275\u0275elementStart(13, "div")(14, "strong", 12);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "span", 13);
      \u0275\u0275text(17, "Guest Logged");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(18, "div", 14);
      \u0275\u0275element(19, "img", 15);
      \u0275\u0275elementStart(20, "div")(21, "strong", 12);
      \u0275\u0275text(22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "span", 13);
      \u0275\u0275text(24, "Total Request");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 14);
      \u0275\u0275element(26, "img", 16);
      \u0275\u0275elementStart(27, "div")(28, "strong", 12);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span", 13);
      \u0275\u0275text(31, "Completed");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(32, "div", 14);
      \u0275\u0275element(33, "img", 17);
      \u0275\u0275elementStart(34, "div")(35, "strong", 12);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "span", 13);
      \u0275\u0275text(38, "Escalated");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(39, "div", 18)(40, "div", 19)(41, "h6", 20);
      \u0275\u0275text(42, "Guest Usage");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "div", 21)(44, "button", 22);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_44_listener($event) {
        return ctx.toggleUsageDropdown($event);
      });
      \u0275\u0275text(45);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "ul", 23);
      \u0275\u0275template(47, AdminDashboardComponent_li_47_Template, 3, 1, "li", 24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(48, "div", 25);
      \u0275\u0275element(49, "canvas", 26);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(50, "div", 27)(51, "div", 8)(52, "div", 28)(53, "div", 29)(54, "div", 30)(55, "h6", 31);
      \u0275\u0275text(56, "Reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "div", 32)(58, "button", 22);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_58_listener($event) {
        return ctx.toggleReviewDropdown($event);
      });
      \u0275\u0275text(59);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "ul", 23);
      \u0275\u0275template(61, AdminDashboardComponent_li_61_Template, 3, 1, "li", 24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(62, "h4", 33);
      \u0275\u0275text(63, "Reviews Count: ");
      \u0275\u0275elementStart(64, "span", 34);
      \u0275\u0275text(65);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "div", 30);
      \u0275\u0275template(67, AdminDashboardComponent_ng_container_67_Template, 4, 3, "ng-container", 35);
      \u0275\u0275elementStart(68, "span", 36);
      \u0275\u0275text(69);
      \u0275\u0275elementEnd();
      \u0275\u0275element(70, "img", 37);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(71, "div", 28)(72, "div", 38)(73, "h6", 39);
      \u0275\u0275text(74, "Generate Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "form")(76, "div", 40)(77, "label", 41);
      \u0275\u0275text(78, "Enter Room No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "input", 42);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDashboardComponent_Template_input_ngModelChange_79_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.roomNo, $event) || (ctx.roomNo = $event);
        return $event;
      });
      \u0275\u0275listener("input", function AdminDashboardComponent_Template_input_input_79_listener() {
        return ctx.clearRoomError();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(80, AdminDashboardComponent_div_80_Template, 2, 0, "div", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "div", 44)(82, "div", 45)(83, "label", 41);
      \u0275\u0275text(84, "Start Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "input", 46);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDashboardComponent_Template_input_ngModelChange_85_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.startDate, $event) || (ctx.startDate = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminDashboardComponent_Template_input_change_85_listener() {
        return ctx.clearStartDateError();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(86, AdminDashboardComponent_div_86_Template, 2, 0, "div", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "div", 45)(88, "label", 47);
      \u0275\u0275text(89, "End Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "input", 48);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDashboardComponent_Template_input_ngModelChange_90_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.endDate, $event) || (ctx.endDate = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AdminDashboardComponent_Template_input_change_90_listener() {
        return ctx.clearEndDateError();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(91, AdminDashboardComponent_div_91_Template, 2, 0, "div", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275template(92, AdminDashboardComponent_div_92_Template, 2, 0, "div", 49);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "button", 50);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_93_listener() {
        return ctx.generateReport();
      });
      \u0275\u0275text(94, "Generate Report");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(95, "div", 51)(96, "div", 52)(97, "p", 53);
      \u0275\u0275text(98, "Guest Booking");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "p", 54);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_p_click_99_listener() {
        return ctx.navigateToBookings();
      });
      \u0275\u0275text(100, "View all ");
      \u0275\u0275element(101, "i", 55);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(102, "div")(103, "table", 56)(104, "thead")(105, "tr")(106, "th");
      \u0275\u0275text(107, "Res.No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "th");
      \u0275\u0275text(109, "Guest name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "th");
      \u0275\u0275text(111, "Room no");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "th");
      \u0275\u0275text(113, "No.of Guests");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(114, "th");
      \u0275\u0275text(115, "Check-In");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "th");
      \u0275\u0275text(117, "Check-Out");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(118, "tbody");
      \u0275\u0275template(119, AdminDashboardComponent_tr_119_Template, 3, 0, "tr", 57)(120, AdminDashboardComponent_tr_120_Template, 15, 12, "tr", 35);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(121, "div", 51)(122, "div", 52)(123, "p", 53);
      \u0275\u0275text(124, "Guest Reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(125, "p", 54);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_p_click_125_listener() {
        return ctx.navigateToGuestReviews();
      });
      \u0275\u0275text(126, "View all ");
      \u0275\u0275element(127, "i", 55);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(128, "div")(129, "table", 56)(130, "thead")(131, "tr")(132, "th");
      \u0275\u0275text(133, "Res.No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(134, "th");
      \u0275\u0275text(135, "Room no");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(136, "th");
      \u0275\u0275text(137, "Rating");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(138, "th");
      \u0275\u0275text(139, "Service Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "th");
      \u0275\u0275text(141, "Feedback");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(142, "th");
      \u0275\u0275text(143, "Date");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(144, "tbody");
      \u0275\u0275template(145, AdminDashboardComponent_tr_145_Template, 3, 0, "tr", 57)(146, AdminDashboardComponent_tr_146_Template, 16, 10, "tr", 35);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(147, "div", 58)(148, "div", 59)(149, "p", 60);
      \u0275\u0275text(150, "Services");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(151, "p", 54);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_p_click_151_listener() {
        return ctx.navigateToTask();
      });
      \u0275\u0275text(152, " View all ");
      \u0275\u0275element(153, "i", 55);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(154, "div", 61)(155, "button", 62);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_155_listener() {
        return ctx.selectButton("asap");
      });
      \u0275\u0275text(156, " ASAP ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "button", 62);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_157_listener() {
        return ctx.selectButton("escalated");
      });
      \u0275\u0275text(158, " Escalated ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(159, "button", 62);
      \u0275\u0275listener("click", function AdminDashboardComponent_Template_button_click_159_listener() {
        return ctx.selectButton("completed");
      });
      \u0275\u0275text(160, " Completed ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(161, "div")(162, "table", 63)(163, "thead")(164, "tr")(165, "th");
      \u0275\u0275text(166, "Room no");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(167, "th");
      \u0275\u0275text(168, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(169, "th");
      \u0275\u0275text(170, "Service Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(171, "th");
      \u0275\u0275text(172, "Service Dept");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(173, "th");
      \u0275\u0275text(174, "Service Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(175, "th");
      \u0275\u0275text(176, "Service Time");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(177, "tbody");
      \u0275\u0275template(178, AdminDashboardComponent_tr_178_Template, 3, 1, "tr", 57)(179, AdminDashboardComponent_tr_179_Template, 13, 6, "tr", 35);
      \u0275\u0275elementEnd()()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(15);
      \u0275\u0275textInterpolate((ctx.activities == null ? null : ctx.activities.guest_status == null ? null : ctx.activities.guest_status.GuestLogged) || 0);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate((ctx.activities == null ? null : ctx.activities.guest_status == null ? null : ctx.activities.guest_status.TotalRequest) || 0);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate((ctx.activities == null ? null : ctx.activities.guest_status == null ? null : ctx.activities.guest_status.Completed) || 0);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate((ctx.activities == null ? null : ctx.activities.guest_status == null ? null : ctx.activities.guest_status.Escalated) || 0);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate1(" ", ctx.selectedYear, " ");
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.isUsageDropdownOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.years);
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate1(" ", ctx.selectedReviewYear, " ");
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.isReviewDropdownOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.years);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate((ctx.review == null ? null : ctx.review.reviews_count) || 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.getStarArray((ctx.review == null ? null : ctx.review.avg_rating) || 0));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ((ctx.review == null ? null : ctx.review.avg_rating) || 0).toFixed(2), " ");
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.roomNo);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.roomError);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.startDate);
      \u0275\u0275property("min", ctx.minDate)("max", ctx.maxDate);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.startDateError);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.endDate);
      \u0275\u0275property("min", ctx.minDate)("max", ctx.maxDate);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.endDateError);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.dateError);
      \u0275\u0275advance(27);
      \u0275\u0275property("ngIf", ctx.allBookings.length == 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.allBookings);
      \u0275\u0275advance(25);
      \u0275\u0275property("ngIf", ctx.guestReviews.length == 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.guestReviews);
      \u0275\u0275advance(9);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(35, _c0, ctx.selectedButton === "asap"));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(37, _c0, ctx.selectedButton === "escalated"));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(39, _c0, ctx.selectedButton === "completed"));
      \u0275\u0275advance(19);
      \u0275\u0275property("ngIf", ctx.tasks.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.tasks);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgClass, NgForOf, NgIf, DatePipe, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.chart-container[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 40vh;\n  position: relative;\n}\n#guestUsageChart[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n}\n.guest-reviews[_ngcontent-%COMP%], \n.services-table[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n  border-collapse: collapse;\n  width: 100%;\n  margin-top: 1.5%;\n}\n.guest-reviews[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], \n.services-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  font-weight: 500;\n  color: #181818;\n  padding: 1.2% 1% !important;\n}\n.guest-reviews[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.services-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 14px;\n  border-bottom: none !important;\n  padding: 1.2% 1% !important;\n}\n.services[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n}\n.services[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background-color: #FFF9FB;\n  color: #252525;\n}\n/*# sourceMappingURL=admin-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src\\app\\admin-dashboard\\admin-dashboard.component.ts", lineNumber: 27 });
})();

// src/app/admin-dashboard/hotel-overview-dashboard/hotel-overview-dashboard.service.ts
var HotelOverviewDashboardService = class _HotelOverviewDashboardService {
  localStorage;
  profileService;
  paymentDetailsService;
  taskManagementService;
  constructor(localStorage, profileService, paymentDetailsService, taskManagementService) {
    this.localStorage = localStorage;
    this.profileService = profileService;
    this.paymentDetailsService = paymentDetailsService;
    this.taskManagementService = taskManagementService;
  }
  getLoggedInUserId() {
    return Number(this.localStorage.get("UserId"));
  }
  getMemberId() {
    return (this.localStorage.get("MemberId") || "").trim();
  }
  fetchCustomerByLoginId() {
    const hotelId = this.getLoggedInUserId();
    const customerType = this.localStorage.get("CustomerType");
    return this.profileService.getAdminProfileDetails(hotelId, customerType);
  }
  fetchOrdersByCustomerMemberId(customerMemberId) {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: customerMemberId,
          status: "Order Confirmed"
        },
        pagination: false,
        paginationDetails: { limit: 0, pageSize: 10 },
        sorting: true,
        sortingDetails: { email: -1 }
      }
    };
    return this.paymentDetailsService.getAllOrderDetails(payload);
  }
  /** Tasks for dashboards — scoped to logged-in hotel via `member_id` (localStorage MemberId). */
  fetchAllTasks(memberId) {
    const resolvedMemberId = (memberId ?? this.getMemberId()).trim();
    const find = {};
    if (resolvedMemberId) {
      find["member_id"] = resolvedMemberId;
    }
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find,
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    return this.taskManagementService.getAllTask(payload);
  }
  isAdminRole(roleName) {
    return (roleName || "").trim().toLowerCase() === "admin";
  }
  /** Sum order_review.order_summary.order_total_amount for Order Confirmed orders. */
  sumOrderConfirmedRevenue(orders) {
    const confirmed = (orders || []).filter((order) => String(order?.status ?? "").trim() === "Order Confirmed");
    const total = confirmed.reduce((sum, order) => sum + this.orderAmount(order), 0);
    return { total, count: confirmed.length };
  }
  orderAmount(order) {
    const summary = order?.order_review?.order_summary || {};
    const fromSummary = Number(summary.order_total_amount ?? 0);
    if (Number.isFinite(fromSummary) && fromSummary > 0) {
      return fromSummary;
    }
    const fromPayment = Number(order?.payment?.amount ?? order?.payment?.order_total_amount ?? 0);
    if (Number.isFinite(fromPayment) && fromPayment > 0) {
      return fromPayment;
    }
    const direct = Number(order?.order_total_amount ?? order?.total_amount ?? 0);
    return Number.isFinite(direct) ? direct : 0;
  }
  fetchOrdersGetAll(customerMemberId, findExtras = {}) {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: __spreadValues({
          customer_member_id: customerMemberId
        }, findExtras),
        pagination: false,
        paginationDetails: { limit: 0, pageSize: 10 },
        sorting: true,
        sortingDetails: { email: -1 }
      }
    };
    return this.paymentDetailsService.getAllOrderDetails(payload);
  }
  buildRecentEscalationRows(tasks, limit = 10) {
    const escalatedTasks = (tasks || []).filter((task) => String(task?.status ?? "").trim() === "Escalated").map((task) => {
      const latest = this.getLatestEscalationEntry(task);
      return { task, latest, sortTime: this.escalationSortTimestamp(task, latest) };
    }).sort((a, b) => b.sortTime - a.sortTime).slice(0, limit);
    return escalatedTasks.map(({ task, latest }) => ({
      datetime: this.formatEscalationDateTime(task, latest?.time),
      dept: this.mapDepartmentLabel(task),
      id: String(task?.id ?? task?.task_id ?? "\u2014"),
      details: this.buildEscalationDetails(task),
      status: "Escalated",
      statusClass: "",
      eta: latest?.time || task?.order_time || "\u2014"
    }));
  }
  buildTodayDepartmentPanels(tasks) {
    const todayTasks = this.filterTasksForToday(tasks);
    const fnbTasks = todayTasks.filter((t) => this.classifyDepartmentTask(t) === "F&B");
    const hkTasks = todayTasks.filter((t) => this.classifyDepartmentTask(t) === "Housekeeping");
    const foTasks = todayTasks.filter((t) => this.classifyDepartmentTask(t) === "Front Office");
    return {
      dateLabel: this.formatTodayLabel(),
      fnb: this.buildDeptStatusPanel(fnbTasks, "cancelled"),
      hk: this.buildDeptStatusPanel(hkTasks, "escalated"),
      fo: this.buildDeptStatusPanel(foTasks, "escalated")
    };
  }
  emptyDeptStatusPanel(thirdLabel) {
    return {
      total: 0,
      donutStyle: "conic-gradient(#e2e7ea 0 100%)",
      completed: 0,
      completedPct: 0,
      pending: 0,
      pendingPct: 0,
      thirdCount: 0,
      thirdPct: 0,
      thirdLabel,
      serviceBars: []
    };
  }
  buildDepartmentOverview(tasks) {
    const buckets = {
      "F&B": [],
      Housekeeping: [],
      "Front Office": []
    };
    for (const task of tasks || []) {
      const dept = this.classifyDepartmentTask(task);
      buckets[dept].push(task);
    }
    return [
      this.buildDepartmentCard("F&B", buckets["F&B"], "\u{1F37D}", "#1769aa", "Total Orders", "Avg. Delay"),
      this.buildDepartmentCard("Housekeeping", buckets.Housekeeping, "\u{1F6CF}", "#25865c", "Total Requests", "Avg. Response"),
      this.buildDepartmentCard("Front Office", buckets["Front Office"], "\u265F", "#7140a8", "Total Requests", "Avg. Response")
    ];
  }
  buildDepartmentCard(name, deptTasks, emoji, accent, totalLabel, avgLabel) {
    const stats = this.countTasksByStatus(deptTasks);
    const avgMin = this.averageFulfillmentMinutes(deptTasks);
    const extra = avgMin != null ? `${avgLabel}\u3000${avgMin} min` : `${avgLabel}\u3000\u2014`;
    return {
      name,
      emoji,
      accent,
      totalLabel,
      total: stats.total,
      completed: stats.completed,
      pending: stats.pending,
      escalated: stats.escalated,
      extra
    };
  }
  /** F&B = Menu Ordering; FO = Checkout / Late checkout only; all other tasks = Housekeeping. */
  classifyDepartmentTask(task) {
    if (this.isMenuOrderingTask(task)) {
      return "F&B";
    }
    if (this.isFrontOfficeTask(task)) {
      return "Front Office";
    }
    return "Housekeeping";
  }
  isFrontOfficeTask(task) {
    const belongs = String(task?.service?.belongs_to ?? "").trim().toLowerCase();
    const serviceName = String(task?.service?.service_name ?? "").trim().toLowerCase();
    return belongs === "checkout" || belongs === "late checkout" || serviceName === "checkout" || serviceName === "late checkout";
  }
  isMenuOrderingTask(task) {
    return String(task?.service?.belongs_to ?? "").trim() === "Menu Ordering";
  }
  countTasksByStatus(tasks) {
    const status = (t) => String(t?.status ?? "").trim();
    return {
      total: tasks.length,
      completed: tasks.filter((t) => status(t) === "Completed" || status(t) === "Delivered").length,
      pending: tasks.filter((t) => status(t) === "Processing").length,
      escalated: tasks.filter((t) => status(t) === "Escalated").length
    };
  }
  averageFulfillmentMinutes(tasks) {
    const durations = [];
    for (const task of tasks) {
      const start = this.taskStartTimestamp(task);
      const end = this.taskEndTimestamp(task);
      if (start != null && end != null && end > start) {
        durations.push(Math.round((end - start) / 6e4));
      }
    }
    if (!durations.length) {
      return null;
    }
    return Math.round(durations.reduce((sum, n) => sum + n, 0) / durations.length);
  }
  taskStartTimestamp(task) {
    const parsed = new Date(`${task?.order_date || ""} ${task?.order_time || ""}`.trim()).getTime();
    return Number.isNaN(parsed) ? null : parsed;
  }
  taskEndTimestamp(task) {
    const timeline = task?.time_line || [];
    const completedEntry = [...timeline].reverse().find((entry) => entry?.status === "Delivered" || entry?.status === "Completed");
    if (!completedEntry?.time) {
      return null;
    }
    const parsed = new Date(`${task?.order_date || ""} ${completedEntry.time}`.trim()).getTime();
    return Number.isNaN(parsed) ? null : parsed;
  }
  getLatestEscalationEntry(task) {
    const timeline = task?.time_line || [];
    const entries = timeline.filter((tl) => tl?.status === "Escalated");
    return entries.length ? entries[entries.length - 1] : null;
  }
  escalationSortTimestamp(task, latest) {
    const timePart = latest?.time || task?.order_time || "";
    const parsed = new Date(`${task?.order_date || ""} ${timePart}`.trim()).getTime();
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
    const created = new Date(task?.created_on || task?.modified_on || 0).getTime();
    return Number.isNaN(created) ? 0 : created;
  }
  formatEscalationDateTime(task, escalatedTime) {
    const dateRaw = task?.order_date;
    const time = (escalatedTime || task?.order_time || "").trim();
    if (!dateRaw) {
      return time || "\u2014";
    }
    const d = new Date(dateRaw);
    if (Number.isNaN(d.getTime())) {
      return `${dateRaw} ${time}`.trim();
    }
    const day = d.getDate().toString().padStart(2, "0");
    const month = d.toLocaleString("en-GB", { month: "short" });
    return time ? `${day} ${month} ${time}` : `${day} ${month}`;
  }
  mapDepartmentLabel(task) {
    const dept = this.classifyDepartmentTask(task);
    return dept === "F&B" ? "F&B" : dept;
  }
  buildEscalationDetails(task) {
    const serviceName = task?.service?.service_name || "Service";
    const room = task?.room_no != null && task?.room_no !== "" ? ` \u2013 ${task.room_no}` : "";
    return `${serviceName}${room}`;
  }
  buildDeptStatusPanel(deptTasks, thirdKind) {
    const status = (t) => String(t?.status ?? "").trim();
    const total = deptTasks.length;
    const completed = deptTasks.filter((t) => status(t) === "Completed" || status(t) === "Delivered").length;
    const pending = deptTasks.filter((t) => status(t) === "Processing").length;
    const thirdCount = thirdKind === "cancelled" ? deptTasks.filter((t) => status(t) === "Cancelled" || status(t) === "Rejected").length : deptTasks.filter((t) => status(t) === "Escalated").length;
    const thirdLabel = thirdKind === "cancelled" ? "Cancelled" : "Escalated";
    const pct = (n) => total ? Math.round(n / total * 100) : 0;
    return {
      total,
      donutStyle: this.buildDonutStyle(completed, pending, thirdCount, total),
      completed,
      completedPct: pct(completed),
      pending,
      pendingPct: pct(pending),
      thirdCount,
      thirdPct: pct(thirdCount),
      thirdLabel,
      serviceBars: this.buildServiceBars(deptTasks, 6)
    };
  }
  buildDonutStyle(completed, pending, third, total) {
    if (total === 0) {
      return "conic-gradient(#e2e7ea 0 100%)";
    }
    const p1 = completed / total * 100;
    const p2 = p1 + pending / total * 100;
    return `conic-gradient(#218a62 0 ${p1}%, #f39a24 ${p1}% ${p2}%, #e74a4a ${p2}% 100%)`;
  }
  buildServiceBars(tasks, maxBars) {
    const counts = /* @__PURE__ */ new Map();
    for (const task of tasks) {
      const name = String(task?.service?.service_name ?? "Service").trim() || "Service";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, maxBars);
    const max = sorted[0]?.[1] ?? 0;
    return sorted.map(([label, count]) => ({
      label: label.length > 14 ? `${label.slice(0, 12)}\u2026` : label,
      count,
      heightPct: max ? Math.max(8, Math.round(count / max * 100)) : 0
    }));
  }
  filterTasksForToday(tasks) {
    return (tasks || []).filter((task) => this.isTaskOnToday(task));
  }
  formatTodayLabel() {
    return (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }
  isTaskOnToday(task) {
    const taskDate = this.parseTaskDate(task);
    if (!taskDate) {
      return false;
    }
    const today = /* @__PURE__ */ new Date();
    return taskDate.getFullYear() === today.getFullYear() && taskDate.getMonth() === today.getMonth() && taskDate.getDate() === today.getDate();
  }
  parseTaskDate(task) {
    const raw = task?.order_date;
    if (!raw) {
      return null;
    }
    if (typeof raw === "string" && /^\d{2}-\d{2}-\d{4}$/.test(raw.trim())) {
      const [dd, mm, yyyy] = raw.trim().split("-").map(Number);
      const d2 = new Date(yyyy, mm - 1, dd);
      return Number.isNaN(d2.getTime()) ? null : d2;
    }
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  static \u0275fac = function HotelOverviewDashboardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelOverviewDashboardService)(\u0275\u0275inject(LocalStorageService), \u0275\u0275inject(ProfileService), \u0275\u0275inject(PaymentDetailsService), \u0275\u0275inject(TaskManagementService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HotelOverviewDashboardService, factory: _HotelOverviewDashboardService.\u0275fac, providedIn: "root" });
};

// src/app/admin-dashboard/hotel-overview-dashboard/hotel-overview-dashboard.component.ts
function HotelOverviewDashboardComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "p");
    \u0275\u0275text(2, "Loading Hotel Overview\u2026");
    \u0275\u0275elementEnd()();
  }
}
function HotelOverviewDashboardComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "h3");
    \u0275\u0275text(2, "Access restricted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.loadError || "Hotel Overview is available only for Admin users.");
  }
}
function HotelOverviewDashboardComponent_section_2_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 69)(2, "span", 70);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const kpi_r3 = ctx.$implicit;
    \u0275\u0275property("ngClass", kpi_r3.cssClass);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(kpi_r3.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(kpi_r3.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(kpi_r3.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(kpi_r3.note);
  }
}
function HotelOverviewDashboardComponent_section_2_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "span", 72);
    \u0275\u0275element(2, "i", 73);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "b");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", row_r4.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", row_r4.amount, "\u3000", row_r4.pct, "");
  }
}
function HotelOverviewDashboardComponent_section_2_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function HotelOverviewDashboardComponent_section_2_button_38_Template_button_click_0_listener() {
      const dept_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDepartment(dept_r6.name));
    });
    \u0275\u0275element(1, "span", 75);
    \u0275\u0275elementStart(2, "div", 76)(3, "div", 77)(4, "span", 78);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 79);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 80);
    \u0275\u0275text(9, "\u203A");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 81);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "small");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 82)(15, "span", 33);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 34);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 35);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 83);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const dept_r6 = ctx.$implicit;
    \u0275\u0275styleProp("--dept", dept_r6.accent);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(dept_r6.emoji);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dept_r6.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(dept_r6.total);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dept_r6.totalLabel);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u25CF Completed\u3000", dept_r6.completed, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u25CF Pending\u3000", dept_r6.pending, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u25CF Escalated\u3000", dept_r6.escalated, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dept_r6.extra);
  }
}
function HotelOverviewDashboardComponent_section_2_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.amount);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_84_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 87);
  }
  if (rf & 2) {
    const bar_r8 = ctx.$implicit;
    \u0275\u0275styleProp("height", bar_r8.heightPct, "%");
    \u0275\u0275property("title", bar_r8.label + ": " + bar_r8.count);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_84_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bar_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(bar_r9.label);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 84);
    \u0275\u0275template(2, HotelOverviewDashboardComponent_section_2_ng_container_84_div_2_Template, 1, 3, "div", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 86);
    \u0275\u0275template(4, HotelOverviewDashboardComponent_section_2_ng_container_84_span_4_Template, 2, 1, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.todayPanels.fnb.serviceBars);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.todayPanels.fnb.serviceBars);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_template_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88);
    \u0275\u0275text(1, "No F&B services today");
    \u0275\u0275elementEnd();
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_107_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 90);
  }
  if (rf & 2) {
    const bar_r10 = ctx.$implicit;
    \u0275\u0275styleProp("height", bar_r10.heightPct, "%");
    \u0275\u0275property("title", bar_r10.label + ": " + bar_r10.count);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_107_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bar_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(bar_r11.label);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_107_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 84);
    \u0275\u0275template(2, HotelOverviewDashboardComponent_section_2_ng_container_107_div_2_Template, 1, 3, "div", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 86);
    \u0275\u0275template(4, HotelOverviewDashboardComponent_section_2_ng_container_107_span_4_Template, 2, 1, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.todayPanels.hk.serviceBars);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.todayPanels.hk.serviceBars);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_template_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88);
    \u0275\u0275text(1, "No housekeeping services today");
    \u0275\u0275elementEnd();
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_130_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 92);
  }
  if (rf & 2) {
    const bar_r12 = ctx.$implicit;
    \u0275\u0275styleProp("height", bar_r12.heightPct, "%");
    \u0275\u0275property("title", bar_r12.label + ": " + bar_r12.count);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_130_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bar_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(bar_r13.label);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_container_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 84);
    \u0275\u0275template(2, HotelOverviewDashboardComponent_section_2_ng_container_130_div_2_Template, 1, 3, "div", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 86);
    \u0275\u0275template(4, HotelOverviewDashboardComponent_section_2_ng_container_130_span_4_Template, 2, 1, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.todayPanels.fo.serviceBars);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.todayPanels.fo.serviceBars);
  }
}
function HotelOverviewDashboardComponent_section_2_ng_template_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88);
    \u0275\u0275text(1, "No front office services today");
    \u0275\u0275elementEnd();
  }
}
function HotelOverviewDashboardComponent_section_2_tr_190_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 93);
    \u0275\u0275text(2, "No recent escalations");
    \u0275\u0275elementEnd()();
  }
}
function HotelOverviewDashboardComponent_section_2_tr_191_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "span", 94);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r14.datetime);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r14.dept);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r14.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r14.details);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", row_r14.statusClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r14.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r14.eta);
  }
}
function HotelOverviewDashboardComponent_section_2_div_195_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95)(1, "b");
    \u0275\u0275text(2, "\u2726");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const text_r15 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", text_r15, "");
  }
}
function HotelOverviewDashboardComponent_section_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 8)(1, "div", 9)(2, "div")(3, "h2");
    \u0275\u0275text(4, "Hotel Overview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Operational performance and guest service summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "select", 10);
    \u0275\u0275twoWayListener("ngModelChange", function HotelOverviewDashboardComponent_section_2_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.selectedPeriod, $event) || (ctx_r0.selectedPeriod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(8, "option");
    \u0275\u0275text(9, "This Month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option");
    \u0275\u0275text(11, "This Week");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option");
    \u0275\u0275text(13, "Today");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "option");
    \u0275\u0275text(15, "Custom Range");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 11);
    \u0275\u0275template(17, HotelOverviewDashboardComponent_section_2_div_17_Template, 9, 5, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "h3");
    \u0275\u0275text(21, "Revenue Breakdown");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 15);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 16)(25, "div", 17)(26, "div", 18);
    \u0275\u0275text(27, "\u20B925.75 Lakh");
    \u0275\u0275elementStart(28, "small");
    \u0275\u0275text(29, "Total Revenue");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 19);
    \u0275\u0275template(31, HotelOverviewDashboardComponent_section_2_div_31_Template, 6, 5, "div", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 14)(33, "h3");
    \u0275\u0275text(34, "Department Overview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 15);
    \u0275\u0275text(36, "Click a department card to open its dashboard");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 21);
    \u0275\u0275template(38, HotelOverviewDashboardComponent_section_2_button_38_Template, 23, 10, "button", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 14)(40, "h3");
    \u0275\u0275text(41, "Upselling / Offers Performance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 23)(43, "div", 24)(44, "small");
    \u0275\u0275text(45, "Total Offers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "strong");
    \u0275\u0275text(47, "25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "small");
    \u0275\u0275text(49, "Active Offers\u300018");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 24)(51, "small");
    \u0275\u0275text(52, "Offers Sold");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "strong");
    \u0275\u0275text(54, "325");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "small");
    \u0275\u0275text(56, "Conversion\u300018%");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "div", 25);
    \u0275\u0275text(58, "\u20B92,10,000 ");
    \u0275\u0275elementStart(59, "small");
    \u0275\u0275text(60, "Revenue");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "div", 26);
    \u0275\u0275template(62, HotelOverviewDashboardComponent_section_2_div_62_Template, 5, 2, "div", 27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(63, "div", 28)(64, "div", 29)(65, "h3");
    \u0275\u0275text(66, "F&B Order Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "div", 15);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 30)(70, "div", 31)(71, "span");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div", 32)(74, "span", 33);
    \u0275\u0275text(75);
    \u0275\u0275elementEnd();
    \u0275\u0275element(76, "br");
    \u0275\u0275elementStart(77, "span", 34);
    \u0275\u0275text(78);
    \u0275\u0275elementEnd();
    \u0275\u0275element(79, "br");
    \u0275\u0275elementStart(80, "span", 35);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(82, "h3", 36);
    \u0275\u0275text(83, "Services today");
    \u0275\u0275elementEnd();
    \u0275\u0275template(84, HotelOverviewDashboardComponent_section_2_ng_container_84_Template, 5, 2, "ng-container", 37)(85, HotelOverviewDashboardComponent_section_2_ng_template_85_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "div", 29)(88, "h3");
    \u0275\u0275text(89, "Housekeeping Requests");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "div", 15);
    \u0275\u0275text(91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "div", 30)(93, "div", 31)(94, "span");
    \u0275\u0275text(95);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(96, "div", 32)(97, "span", 33);
    \u0275\u0275text(98);
    \u0275\u0275elementEnd();
    \u0275\u0275element(99, "br");
    \u0275\u0275elementStart(100, "span", 34);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd();
    \u0275\u0275element(102, "br");
    \u0275\u0275elementStart(103, "span", 35);
    \u0275\u0275text(104);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(105, "h3", 36);
    \u0275\u0275text(106, "Services today");
    \u0275\u0275elementEnd();
    \u0275\u0275template(107, HotelOverviewDashboardComponent_section_2_ng_container_107_Template, 5, 2, "ng-container", 37)(108, HotelOverviewDashboardComponent_section_2_ng_template_108_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "div", 29)(111, "h3");
    \u0275\u0275text(112, "Front Office Service Requests");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "div", 15);
    \u0275\u0275text(114);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "div", 30)(116, "div", 31)(117, "span");
    \u0275\u0275text(118);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(119, "div", 32)(120, "span", 33);
    \u0275\u0275text(121);
    \u0275\u0275elementEnd();
    \u0275\u0275element(122, "br");
    \u0275\u0275elementStart(123, "span", 34);
    \u0275\u0275text(124);
    \u0275\u0275elementEnd();
    \u0275\u0275element(125, "br");
    \u0275\u0275elementStart(126, "span", 35);
    \u0275\u0275text(127);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(128, "h3", 36);
    \u0275\u0275text(129, "Services today");
    \u0275\u0275elementEnd();
    \u0275\u0275template(130, HotelOverviewDashboardComponent_section_2_ng_container_130_Template, 5, 2, "ng-container", 37)(131, HotelOverviewDashboardComponent_section_2_ng_template_131_Template, 2, 0, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(133, "div", 14)(134, "h3");
    \u0275\u0275text(135, "Revenue Trend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(136, "div", 15);
    \u0275\u0275text(137, "Monthly performance");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(138, "svg", 38)(139, "g", 39);
    \u0275\u0275element(140, "path", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(141, "g", 41);
    \u0275\u0275element(142, "rect", 42)(143, "rect", 43)(144, "rect", 44)(145, "rect", 45)(146, "rect", 46)(147, "rect", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275element(148, "polyline", 48);
    \u0275\u0275elementStart(149, "g", 49);
    \u0275\u0275element(150, "circle", 50)(151, "circle", 51)(152, "circle", 52)(153, "circle", 53)(154, "circle", 54)(155, "circle", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(156, "g", 56)(157, "text", 57);
    \u0275\u0275text(158, "1 Oct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(159, "text", 58);
    \u0275\u0275text(160, "8 Oct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(161, "text", 59);
    \u0275\u0275text(162, "15 Oct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(163, "text", 60);
    \u0275\u0275text(164, "22 Oct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(165, "text", 61);
    \u0275\u0275text(166, "31 Oct");
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(167, "div", 62);
    \u0275\u0275text(168, "\u25A0 Room\u3000\u25A0 F&B\u3000\u25A0 Upselling\u3000\u2014 Total revenue");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(169, "div", 63)(170, "div", 14)(171, "h3");
    \u0275\u0275text(172, "Recent Escalations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(173, "div", 64)(174, "table")(175, "thead")(176, "tr")(177, "th");
    \u0275\u0275text(178, "Date & Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(179, "th");
    \u0275\u0275text(180, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(181, "th");
    \u0275\u0275text(182, "Request ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(183, "th");
    \u0275\u0275text(184, "Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(185, "th");
    \u0275\u0275text(186, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(187, "th");
    \u0275\u0275text(188, "ETA/Delay");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(189, "tbody");
    \u0275\u0275template(190, HotelOverviewDashboardComponent_section_2_tr_190_Template, 3, 0, "tr", 65)(191, HotelOverviewDashboardComponent_section_2_tr_191_Template, 14, 7, "tr", 27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(192, "div", 14)(193, "h3");
    \u0275\u0275text(194, "Quick Actions / Insights");
    \u0275\u0275elementEnd();
    \u0275\u0275template(195, HotelOverviewDashboardComponent_section_2_div_195_Template, 4, 1, "div", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(196, "div", 14)(197, "h3");
    \u0275\u0275text(198, "Focus Areas for GM");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(199, "div", 67)(200, "b");
    \u0275\u0275text(201, "Priority actions");
    \u0275\u0275elementEnd();
    \u0275\u0275element(202, "br");
    \u0275\u0275text(203, " 1. Reduce F&B escalations");
    \u0275\u0275element(204, "br");
    \u0275\u0275text(205, " 2. Improve upselling conversion");
    \u0275\u0275element(206, "br");
    \u0275\u0275text(207, " 3. Monitor housekeeping delays");
    \u0275\u0275element(208, "br");
    \u0275\u0275text(209, " 4. Improve guest communication ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const fnbNoServices_r16 = \u0275\u0275reference(86);
    const hkNoServices_r17 = \u0275\u0275reference(109);
    const foNoServices_r18 = \u0275\u0275reference(132);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.selectedPeriod);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngForOf", ctx_r0.kpis);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Total \u20B925.75 Lakh \xB7 ", ctx_r0.selectedPeriod, "");
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", ctx_r0.revenueLegend);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r0.departments);
    \u0275\u0275advance(24);
    \u0275\u0275property("ngForOf", ctx_r0.offerItems);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Today \xB7 ", ctx_r0.todayPanels.dateLabel, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r0.todayPanels.fnb.donutStyle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.todayPanels.fnb.total);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("\u25CF Completed\u3000", ctx_r0.todayPanels.fnb.completed, " (", ctx_r0.todayPanels.fnb.completedPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("\u25CF Pending\u3000", ctx_r0.todayPanels.fnb.pending, " (", ctx_r0.todayPanels.fnb.pendingPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("\u25CF ", ctx_r0.todayPanels.fnb.thirdLabel, "\u3000", ctx_r0.todayPanels.fnb.thirdCount, " (", ctx_r0.todayPanels.fnb.thirdPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.todayPanels.fnb.serviceBars.length)("ngIfElse", fnbNoServices_r16);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Today \xB7 ", ctx_r0.todayPanels.dateLabel, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r0.todayPanels.hk.donutStyle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.todayPanels.hk.total);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("\u25CF Completed\u3000", ctx_r0.todayPanels.hk.completed, " (", ctx_r0.todayPanels.hk.completedPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("\u25CF Pending\u3000", ctx_r0.todayPanels.hk.pending, " (", ctx_r0.todayPanels.hk.pendingPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("\u25CF ", ctx_r0.todayPanels.hk.thirdLabel, "\u3000", ctx_r0.todayPanels.hk.thirdCount, " (", ctx_r0.todayPanels.hk.thirdPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.todayPanels.hk.serviceBars.length)("ngIfElse", hkNoServices_r17);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Today \xB7 ", ctx_r0.todayPanels.dateLabel, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r0.todayPanels.fo.donutStyle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.todayPanels.fo.total);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("\u25CF Completed\u3000", ctx_r0.todayPanels.fo.completed, " (", ctx_r0.todayPanels.fo.completedPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("\u25CF Pending\u3000", ctx_r0.todayPanels.fo.pending, " (", ctx_r0.todayPanels.fo.pendingPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("\u25CF ", ctx_r0.todayPanels.fo.thirdLabel, "\u3000", ctx_r0.todayPanels.fo.thirdCount, " (", ctx_r0.todayPanels.fo.thirdPct, "%)");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.todayPanels.fo.serviceBars.length)("ngIfElse", foNoServices_r18);
    \u0275\u0275advance(60);
    \u0275\u0275property("ngIf", ctx_r0.escalations.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.escalations);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r0.insights);
  }
}
var HotelOverviewDashboardComponent = class _HotelOverviewDashboardComponent {
  router;
  overviewService;
  selectedPeriod = "This Month";
  loading = true;
  isAdmin = false;
  loadError = "";
  kpis = [
    { cssClass: "primary", icon: "\u25A4", label: "Total Revenue", value: "\u2014", note: "Loading\u2026" },
    { cssClass: "blue", icon: "\u25A7", label: "Total Orders / Requests", value: "\u2014", note: "Loading\u2026" },
    { cssClass: "green", icon: "\u2713", label: "Completed", value: "\u2014", note: "\u2014" },
    { cssClass: "orange", icon: "\u25F7", label: "Pending", value: "\u2014", note: "\u2014" },
    { cssClass: "red", icon: "!", label: "Escalated", value: "\u2014", note: "\u2014" },
    { cssClass: "pale", icon: "\u25F7", label: "Delayed", value: "\u2014", note: "\u2014" }
  ];
  revenueLegend = [
    { color: "#1769aa", name: "Room Revenue", amount: "\u20B915,00,000", pct: "58%" },
    { color: "#f39a24", name: "F&B Revenue", amount: "\u20B97,80,000", pct: "30%" },
    { color: "#218a62", name: "Upselling", amount: "\u20B92,10,000", pct: "8%" },
    { color: "#7544ac", name: "Spa", amount: "\u20B945,000", pct: "2%" },
    { color: "#27a9c2", name: "Laundry", amount: "\u20B925,000", pct: "1%" },
    { color: "#8996a3", name: "Other", amount: "\u20B915,000", pct: "1%" }
  ];
  departments = [
    {
      name: "F&B",
      emoji: "\u{1F37D}",
      accent: "#1769aa",
      total: 0,
      totalLabel: "Total Orders",
      completed: 0,
      pending: 0,
      escalated: 0,
      extra: "Avg. Delay\u3000\u2014"
    },
    {
      name: "Housekeeping",
      emoji: "\u{1F6CF}",
      accent: "#25865c",
      total: 0,
      totalLabel: "Total Requests",
      completed: 0,
      pending: 0,
      escalated: 0,
      extra: "Avg. Response\u3000\u2014"
    },
    {
      name: "Front Office",
      emoji: "\u265F",
      accent: "#7140a8",
      total: 0,
      totalLabel: "Total Requests",
      completed: 0,
      pending: 0,
      escalated: 0,
      extra: "Avg. Response\u3000\u2014"
    }
  ];
  offerItems = [
    { name: "Spa Package", amount: "\u20B91,12,500" },
    { name: "Airport Transfer", amount: "\u20B960,000" },
    { name: "Dinner Package", amount: "\u20B940,000" }
  ];
  todayPanels;
  escalations = [];
  insights = [
    "F&B escalations are high \u2013 focus on service recovery and staff training.",
    "Average F&B delay is 12 min \u2013 target below 10 min.",
    "Upselling revenue is 8% of total \u2013 opportunity to increase conversion.",
    "Housekeeping response time is good \u2013 maintain current SLA.",
    "Front Office has 2 escalations \u2013 review late checkout requests."
  ];
  constructor(router, overviewService) {
    this.router = router;
    this.overviewService = overviewService;
    this.todayPanels = this.createEmptyTodayPanels();
  }
  createEmptyTodayPanels() {
    return {
      dateLabel: "\u2014",
      fnb: this.overviewService.emptyDeptStatusPanel("Cancelled"),
      hk: this.overviewService.emptyDeptStatusPanel("Escalated"),
      fo: this.overviewService.emptyDeptStatusPanel("Escalated")
    };
  }
  ngOnInit() {
    this.loadDashboardAccessAndMetrics();
  }
  loadDashboardAccessAndMetrics() {
    this.loading = true;
    this.loadError = "";
    this.overviewService.fetchCustomerByLoginId().subscribe({
      next: (customerResp) => {
        const customer = customerResp?.result?.data?.[0];
        const roleName = customer?.role_name;
        this.isAdmin = this.overviewService.isAdminRole(roleName);
        if (!this.isAdmin) {
          this.loading = false;
          this.loadError = "Hotel Overview is available only for Admin users.";
          return;
        }
        const memberId = (customer?.customer_member_id || this.overviewService.getMemberId() || "").trim();
        if (!memberId) {
          this.loading = false;
          this.loadError = "Member ID not found for this account.";
          return;
        }
        forkJoin({
          orders: this.overviewService.fetchOrdersByCustomerMemberId(memberId).pipe(catchError(() => of(null))),
          tasks: this.overviewService.fetchAllTasks(memberId).pipe(catchError(() => of(null)))
        }).subscribe({
          next: ({ orders, tasks }) => {
            if (tasks?.success === 1 || tasks?.success === true) {
              this.applyTaskMetrics(tasks.result?.data || []);
            } else {
              this.setKpi("Total Orders / Requests", "0", "No task data");
            }
            if (orders?.success === 1 || orders?.success === true) {
              this.applyOrderRevenue(orders.result?.data || []);
            } else {
              this.setKpi("Total Revenue", this.formatInr(0), "Order Confirmed \xB7 0 orders");
            }
            this.loading = false;
          },
          error: () => {
            this.loading = false;
            this.loadError = "Unable to load dashboard metrics.";
          }
        });
      },
      error: () => {
        this.loading = false;
        this.loadError = "Unable to verify user access.";
        this.isAdmin = false;
      }
    });
  }
  applyTaskMetrics(tasks) {
    const total = tasks.length;
    const status = (t) => String(t?.status ?? "").trim();
    const delayed = tasks.filter((t) => t.timely_delivered === false).length;
    const escalated = tasks.filter((t) => status(t) === "Escalated").length;
    const pending = tasks.filter((t) => status(t) === "Processing").length;
    const completed = tasks.filter((t) => status(t) === "Completed" || status(t) === "Delivered").length;
    const completionPct = total ? Math.round(completed / total * 100) : 0;
    const pendingPct = total ? Math.round(pending / total * 100) : 0;
    const escalatedPct = total ? Math.round(escalated / total * 100) : 0;
    const delayedPct = total ? Math.round(delayed / total * 100) : 0;
    this.setKpi("Total Orders / Requests", String(total), "All service tasks");
    this.setKpi("Completed", String(completed), `${completionPct}% completion rate`);
    this.setKpi("Pending", String(pending), `${pendingPct}% pending`);
    this.setKpi("Escalated", String(escalated), `${escalatedPct}% escalated`);
    this.setKpi("Delayed", String(delayed), `${delayedPct}% delayed`);
    this.escalations = this.overviewService.buildRecentEscalationRows(tasks, 10);
    this.departments = this.overviewService.buildDepartmentOverview(tasks);
    this.todayPanels = this.overviewService.buildTodayDepartmentPanels(tasks);
  }
  applyOrderRevenue(orders) {
    const { total, count } = this.overviewService.sumOrderConfirmedRevenue(orders);
    this.setKpi("Total Revenue", this.formatInr(total), count === 1 ? "Order Confirmed \xB7 1 order" : `Order Confirmed \xB7 ${count} orders`);
  }
  formatInr(amount) {
    const formatted = amount.toLocaleString("en-IN", {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
    return `\u20B9${formatted}`;
  }
  setKpi(label, value, note) {
    const kpi = this.kpis.find((k) => k.label === label);
    if (kpi) {
      kpi.value = value;
      kpi.note = note;
    }
  }
  openDepartment(name) {
    if (name === "F&B") {
      this.router.navigate(["/fb/dashboard"]);
      return;
    }
    if (name === "Front Office") {
      this.router.navigate(["/fo/dashboard"]);
      return;
    }
    if (name === "Housekeeping") {
      this.router.navigate(["/hk/dashboard"]);
      return;
    }
    this.router.navigate(["/task-management"], { queryParams: { dept: name } });
  }
  static \u0275fac = function HotelOverviewDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelOverviewDashboardComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelOverviewDashboardService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HotelOverviewDashboardComponent, selectors: [["app-hotel-overview-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 3, consts: [["fnbNoServices", ""], ["hkNoServices", ""], ["foNoServices", ""], ["class", "overview-state", 4, "ngIf"], ["class", "overview-state overview-state--error", 4, "ngIf"], ["class", "hotel-overview", 4, "ngIf"], [1, "overview-state"], [1, "overview-state", "overview-state--error"], [1, "hotel-overview"], [1, "page-head"], [1, "period", 3, "ngModelChange", "ngModel"], [1, "kpis"], ["class", "kpi", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "grid3"], [1, "panel"], [1, "panel-sub"], [1, "revenue-layout"], [1, "donut"], [1, "donut-label"], [1, "legend"], ["class", "legend-row", 4, "ngFor", "ngForOf"], [1, "dept-list"], ["type", "button", "class", "dept-card", 3, "--dept", "click", 4, "ngFor", "ngForOf"], [1, "offers-kpis"], [1, "offer-box"], [1, "offer-revenue"], [1, "offer-list"], [4, "ngFor", "ngForOf"], [1, "lower-grid"], [1, "panel", "status-panel"], [1, "status-content"], [1, "small-donut"], [1, "status-legend"], [1, "stat-done"], [1, "stat-pending"], [1, "stat-esc"], [1, "section-gap"], [4, "ngIf", "ngIfElse"], ["viewBox", "0 0 260 150", "preserveAspectRatio", "none", "aria-hidden", "true", 1, "trend"], ["stroke", "#e5eaed", "stroke-width", "1"], ["d", "M25 15H250M25 45H250M25 75H250M25 105H250M25 135H250"], ["fill", "#1769aa"], ["x", "36", "y", "90", "width", "12", "height", "45"], ["x", "76", "y", "76", "width", "12", "height", "59"], ["x", "116", "y", "62", "width", "12", "height", "73"], ["x", "156", "y", "54", "width", "12", "height", "81"], ["x", "196", "y", "35", "width", "12", "height", "100"], ["x", "236", "y", "20", "width", "12", "height", "115"], ["points", "42,82 82,66 122,51 162,46 202,27 242,9", "fill", "none", "stroke", "#174d8d", "stroke-width", "2"], ["fill", "#174d8d"], ["cx", "42", "cy", "82", "r", "3"], ["cx", "82", "cy", "66", "r", "3"], ["cx", "122", "cy", "51", "r", "3"], ["cx", "162", "cy", "46", "r", "3"], ["cx", "202", "cy", "27", "r", "3"], ["cx", "242", "cy", "9", "r", "3"], ["fill", "#758391", "font-size", "9"], ["x", "29", "y", "147"], ["x", "69", "y", "147"], ["x", "108", "y", "147"], ["x", "148", "y", "147"], ["x", "225", "y", "147"], [1, "click-hint"], [1, "bottom-grid"], [1, "table-wrap"], [4, "ngIf"], ["class", "insight", 4, "ngFor", "ngForOf"], [1, "focus"], [1, "kpi", 3, "ngClass"], [1, "kpi-top"], [1, "kpi-icon"], [1, "legend-row"], [1, "legend-name"], [1, "dot"], ["type", "button", 1, "dept-card", 3, "click"], ["aria-hidden", "true", 1, "dept-accent"], [1, "dept-body"], [1, "dept-title"], [1, "dept-emoji"], [1, "dept-name"], [1, "dept-chevron"], [1, "dept-number"], [1, "mini-stats"], [1, "dept-extra"], [1, "bars"], ["class", "bar", 3, "height", "title", 4, "ngFor", "ngForOf"], [1, "bar-labels", "bar-labels--services"], [1, "bar", 3, "title"], [1, "panel-sub", "empty-chart"], ["class", "bar bar--hk", 3, "height", "title", 4, "ngFor", "ngForOf"], [1, "bar", "bar--hk", 3, "title"], ["class", "bar bar--fo", 3, "height", "title", 4, "ngFor", "ngForOf"], [1, "bar", "bar--fo", 3, "title"], ["colspan", "6"], [1, "status-pill", 3, "ngClass"], [1, "insight"]], template: function HotelOverviewDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, HotelOverviewDashboardComponent_div_0_Template, 3, 0, "div", 3)(1, HotelOverviewDashboardComponent_div_1_Template, 5, 1, "div", 4)(2, HotelOverviewDashboardComponent_section_2_Template, 210, 48, "section", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading && !ctx.isAdmin);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading && ctx.isAdmin);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  --maroon: #850024;\n  --ink: #173a5b;\n  --muted: #788896;\n  --line: #e2e7ea;\n  --green: #218a62;\n  --red: #b32631;\n}\n.overview-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px 20px;\n  color: var(--ink);\n}\n.overview-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--muted);\n}\n.overview-state--error[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 18px;\n}\n.hotel-overview[_ngcontent-%COMP%] {\n  font-family:\n    Arial,\n    Helvetica,\n    sans-serif;\n  font-size: 14px;\n  color: #243746;\n  margin-bottom: 24px;\n}\n.page-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 15px;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.page-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--ink);\n  font-size: 19px;\n}\n.page-head[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 5px 0 0;\n  color: var(--muted);\n  font-size: 12px;\n}\n.period[_ngcontent-%COMP%] {\n  border: 1px solid var(--line);\n  background: #fff;\n  padding: 9px 12px;\n  border-radius: 7px;\n  color: var(--ink);\n  font-size: 12px;\n}\n.kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 15px;\n}\n.kpi[_ngcontent-%COMP%] {\n  border-radius: 9px;\n  padding: 14px 13px;\n  min-height: 112px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  border: 1px solid #e5eaed;\n}\n.kpi.primary[_ngcontent-%COMP%] {\n  background: #07528d;\n  color: #fff;\n}\n.kpi.blue[_ngcontent-%COMP%] {\n  background: #e8f3fa;\n}\n.kpi.green[_ngcontent-%COMP%] {\n  background: #e4f5ed;\n}\n.kpi.orange[_ngcontent-%COMP%] {\n  background: #fff2df;\n}\n.kpi.red[_ngcontent-%COMP%] {\n  background: #fce9e8;\n}\n.kpi.pale[_ngcontent-%COMP%] {\n  background: #e6f1fd;\n}\n.kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 24px;\n  line-height: 1.15;\n}\n.kpi.primary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 21px;\n}\n.kpi[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  opacity: 0.85;\n}\n.kpi-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 1.25;\n  min-height: 2.5em;\n}\n.kpi-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.grid3[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.12fr 1.22fr 1.18fr;\n  gap: 12px;\n  margin-bottom: 13px;\n}\n.panel[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid var(--line);\n  border-radius: 9px;\n  padding: 13px;\n  min-width: 0;\n  box-shadow: 0 1px 2px rgba(16, 43, 59, 0.031372549);\n}\n.panel[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--ink);\n  margin: 0 0 10px;\n}\n.panel-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--muted);\n  margin: -5px 0 9px;\n}\n.section-gap[_ngcontent-%COMP%] {\n  margin-top: 12px !important;\n}\n.revenue-layout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.donut[_ngcontent-%COMP%] {\n  width: 142px;\n  height: 142px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  background:\n    conic-gradient(\n      #1769aa 0 58%,\n      #f39a24 58% 88%,\n      #218a62 88% 96%,\n      #7544ac 96% 98%,\n      #27a9c2 98% 99%,\n      #8996a3 99%);\n  position: relative;\n  display: grid;\n  place-items: center;\n}\n.donut[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  background: #fff;\n}\n.donut-label[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  text-align: center;\n  color: var(--ink);\n  font-weight: bold;\n  font-size: 13px;\n}\n.donut-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 9px;\n  font-weight: normal;\n  color: #71808d;\n  margin-top: 3px;\n}\n.legend[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.legend-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 5px;\n  border-bottom: 1px solid #eef1f3;\n  padding: 6px 0;\n  font-size: 10px;\n  color: #425466;\n}\n.legend-name[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.dot[_ngcontent-%COMP%] {\n  height: 9px;\n  width: 9px;\n  border-radius: 50%;\n  display: inline-block;\n  flex-shrink: 0;\n}\n.dept-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  align-items: stretch;\n}\n.dept-card[_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  margin: 0;\n  font: inherit;\n  line-height: inherit;\n  border: 1px solid #e2e7ea;\n  border-radius: 8px;\n  padding: 0;\n  cursor: pointer;\n  transition: box-shadow 0.15s, transform 0.15s;\n  background: #fff;\n  min-width: 0;\n  text-align: left;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  height: 100%;\n}\n.dept-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 13px rgba(23, 58, 91, 0.0941176471);\n  transform: translateY(-2px);\n}\n.dept-accent[_ngcontent-%COMP%] {\n  display: block;\n  height: 4px;\n  width: 100%;\n  flex-shrink: 0;\n  background: var(--dept);\n}\n.dept-body[_ngcontent-%COMP%] {\n  padding: 10px 9px;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n}\n.dept-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  color: var(--ink);\n  font-weight: bold;\n  font-size: 11px;\n  gap: 4px;\n  min-height: 34px;\n}\n.dept-emoji[_ngcontent-%COMP%] {\n  font-size: 17px;\n  line-height: 1;\n  flex-shrink: 0;\n}\n.dept-name[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  line-height: 1.25;\n  hyphens: auto;\n}\n.dept-chevron[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  color: #788896;\n  line-height: 1.25;\n}\n.dept-number[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: bold;\n  color: var(--ink);\n  margin: 11px 0 2px;\n}\n.dept-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #788896;\n  font-size: 9px;\n}\n.mini-stats[_ngcontent-%COMP%] {\n  border-top: 1px solid #edf0f2;\n  margin-top: auto;\n  padding-top: 7px;\n  display: grid;\n  gap: 5px;\n  font-size: 9px;\n}\n.dept-extra[_ngcontent-%COMP%] {\n  color: #425466;\n}\n.stat-done[_ngcontent-%COMP%] {\n  color: var(--green);\n}\n.stat-pending[_ngcontent-%COMP%] {\n  color: #c48720;\n}\n.stat-esc[_ngcontent-%COMP%] {\n  color: var(--red);\n}\n.offers-kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 7px;\n}\n.offer-box[_ngcontent-%COMP%] {\n  background: #f1f6fb;\n  border-radius: 6px;\n  padding: 10px;\n}\n.offer-box[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #607488;\n  font-size: 10px;\n}\n.offer-box[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: var(--ink);\n  font-size: 20px;\n  margin: 5px 0;\n}\n.offer-revenue[_ngcontent-%COMP%] {\n  margin: 10px 0;\n  color: var(--ink);\n  font-size: 22px;\n  font-weight: bold;\n}\n.offer-revenue[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #788896;\n  font-weight: normal;\n}\n.offer-list[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #425466;\n}\n.offer-list[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 6px 0;\n  border-bottom: 1px solid #eef1f3;\n}\n.lower-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr)) 1.05fr;\n  gap: 12px;\n  margin-bottom: 13px;\n}\n.status-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n.small-donut[_ngcontent-%COMP%] {\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n.small-donut[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  width: 47px;\n  height: 47px;\n  border-radius: 50%;\n  background: #fff;\n}\n.small-donut[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  font-size: 12px;\n  font-weight: bold;\n  color: var(--ink);\n}\n.status-legend[_ngcontent-%COMP%] {\n  font-size: 9px;\n  line-height: 1.9;\n  color: #526779;\n}\n.bars[_ngcontent-%COMP%] {\n  height: 78px;\n  display: flex;\n  align-items: end;\n  gap: 9px;\n  border-bottom: 1px solid #dfe5e9;\n  padding: 5px 4px 0;\n  margin-top: 6px;\n}\n.bar[_ngcontent-%COMP%] {\n  flex: 1;\n  background: #377eb8;\n  border-radius: 3px 3px 0 0;\n  min-width: 7px;\n}\n.bar.bar--hk[_ngcontent-%COMP%] {\n  background: #25865c;\n}\n.bar.bar--fo[_ngcontent-%COMP%] {\n  background: #7544ac;\n}\n.bar-labels--services[_ngcontent-%COMP%] {\n  justify-content: stretch;\n}\n.bar-labels--services[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.empty-chart[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  color: #788896;\n}\n.bar-labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 8px;\n  color: #788896;\n  margin-top: 5px;\n  gap: 4px;\n}\n.trend[_ngcontent-%COMP%] {\n  height: 130px;\n  width: 100%;\n  display: block;\n}\n.click-hint[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #8b969e;\n  margin-top: 6px;\n}\n.bottom-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.25fr 1fr 0.7fr;\n  gap: 12px;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  overflow: auto;\n}\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 10px;\n}\ntable[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  text-align: left;\n  color: var(--ink);\n  background: #f0f4f6;\n  padding: 9px 7px;\n  white-space: nowrap;\n}\ntable[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 9px 7px;\n  border-bottom: 1px solid #edf0f2;\n  color: #526779;\n  white-space: nowrap;\n}\n.status-pill[_ngcontent-%COMP%] {\n  padding: 4px 7px;\n  border-radius: 12px;\n  font-size: 9px;\n  background: #ffeded;\n  color: #a82c35;\n}\n.status-pill.warn[_ngcontent-%COMP%] {\n  background: #fff1d9;\n  color: #91600e;\n}\n.status-pill.info[_ngcontent-%COMP%] {\n  background: #e5f1fb;\n  color: #205b91;\n}\n.insight[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #425466;\n  line-height: 1.5;\n  margin: 8px 0;\n  display: flex;\n  gap: 7px;\n}\n.insight[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: #d99a00;\n}\n.focus[_ngcontent-%COMP%] {\n  background: #f1f6fb;\n  padding: 10px;\n  border-radius: 7px;\n  font-size: 10px;\n  color: var(--ink);\n  line-height: 1.8;\n  margin-top: 10px;\n}\n@media (max-width: 1200px) {\n  .kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .grid3[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .grid3[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%]:last-child {\n    grid-column: span 2;\n  }\n  .lower-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .bottom-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .bottom-grid[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%]:last-child {\n    grid-column: span 2;\n  }\n}\n@media (max-width: 760px) {\n  .kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .grid3[_ngcontent-%COMP%], \n   .lower-grid[_ngcontent-%COMP%], \n   .bottom-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .grid3[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%]:last-child, \n   .bottom-grid[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%]:last-child {\n    grid-column: auto;\n  }\n  .dept-list[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=hotel-overview-dashboard.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HotelOverviewDashboardComponent, { className: "HotelOverviewDashboardComponent", filePath: "src\\app\\admin-dashboard\\hotel-overview-dashboard\\hotel-overview-dashboard.component.ts", lineNumber: 47 });
})();

// src/app/kot-dashboard/kot-dashboard.component.ts
var KotDashboardComponent = class _KotDashboardComponent {
  static \u0275fac = function KotDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _KotDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _KotDashboardComponent, selectors: [["app-kot-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 0, consts: [[1, "main"], [1, "centered-container", "kot-dashboard-shell"]], template: function KotDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-hotel-overview-dashboard");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [CommonModule, AlertsComponent, HotelOverviewDashboardComponent], styles: ["\n\n.kot-dashboard-shell[_ngcontent-%COMP%] {\n  background-color: #f0f3f5;\n  min-height: calc(100vh - 80px);\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px 22px 28px;\n  box-shadow: none;\n  border-radius: 10px;\n  margin-top: 1%;\n}\n/*# sourceMappingURL=kot-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(KotDashboardComponent, { className: "KotDashboardComponent", filePath: "src\\app\\kot-dashboard\\kot-dashboard.component.ts", lineNumber: 13 });
})();

// src/app/fb-dashboard/fb-dashboard.service.ts
var FbDashboardService = class _FbDashboardService {
  overviewService;
  http;
  authTokenService;
  localStorage;
  constructor(overviewService, http, authTokenService, localStorage) {
    this.overviewService = overviewService;
    this.http = http;
    this.authTokenService = authTokenService;
    this.localStorage = localStorage;
  }
  fetchOffersByOutlet(outletId) {
    const fromStorage = Number(this.localStorage.get("outlet_id"));
    const resolvedOutletId = outletId ?? (Number.isFinite(fromStorage) && fromStorage > 0 ? fromStorage : 103);
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          outlet_id: resolvedOutletId
        }
      }
    };
    return this.http.post(ENDPOINTS.GET_OFFERS_BY_OUTLET, payload, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    }).pipe(map((resp) => {
      if (!(resp?.success === 1 || resp?.success === true)) {
        return 0;
      }
      const total = resp?.result?.total_count;
      if (typeof total === "number") {
        return total;
      }
      const data = resp?.result?.data;
      return Array.isArray(data) ? data.length : 0;
    }), catchError(() => of(0)));
  }
  fetchOfferPaymentReport() {
    const memberId = (this.localStorage.get("MemberId") || "").trim();
    if (!memberId) {
      return of({ total: 0, count: 0 });
    }
    return this.overviewService.fetchOrdersGetAll(memberId, {
      status: "Order Confirmed",
      purpose: "offer"
    }).pipe(map((resp) => {
      if (!(resp?.success === 1 || resp?.success === true)) {
        return { total: 0, count: 0 };
      }
      return this.overviewService.sumOrderConfirmedRevenue(resp?.result?.data || []);
    }), catchError(() => of({ total: 0, count: 0 })));
  }
  fetchMenuOrderingTasks() {
    return this.overviewService.fetchAllTasks().pipe(map((resp) => {
      if (!(resp?.success === 1 || resp?.success === true)) {
        return [];
      }
      return (resp.result?.data || []).filter((task) => this.isMenuOrderingTask(task));
    }), catchError(() => of([])));
  }
  isMenuOrderingTask(task) {
    return String(task?.service?.belongs_to ?? "").trim() === "Menu Ordering";
  }
  buildTrackingRows(tasks, limit = 20) {
    return [...tasks].sort((a, b) => this.taskSortTime(b) - this.taskSortTime(a)).slice(0, limit).map((task) => this.toTrackingRow(task));
  }
  buildEscalationTrackingRows(tasks, limit = 20) {
    const escalated = tasks.filter((t) => String(t?.status ?? "").trim() === "Escalated");
    return [...escalated].sort((a, b) => this.taskSortTime(b) - this.taskSortTime(a)).slice(0, limit).map((task) => __spreadProps(__spreadValues({}, this.toTrackingRow(task)), {
      type: this.escalationIssueLabel(task)
    }));
  }
  buildRecentEscalations(tasks, limit = 5) {
    const escalated = tasks.filter((t) => String(t?.status ?? "").trim() === "Escalated").sort((a, b) => this.taskSortTime(b) - this.taskSortTime(a)).slice(0, limit);
    return escalated.map((task, index2) => ({
      num: index2 + 1,
      order: this.formatTaskId(task),
      issue: this.escalationIssueLabel(task),
      restaurant: this.restaurantLabel(task),
      time: this.updatedTimeLabel(task),
      status: this.displayStatus(task)
    }));
  }
  distinctRestaurants(tasks) {
    const names2 = /* @__PURE__ */ new Set();
    for (const task of tasks) {
      const name = this.restaurantLabel(task);
      if (name && name !== "\u2014") {
        names2.add(name);
      }
    }
    return [...names2].sort((a, b) => a.localeCompare(b));
  }
  distinctServiceTypes(tasks) {
    const types = /* @__PURE__ */ new Set();
    for (const task of tasks) {
      const type = this.typeLabel(task);
      if (type && type !== "\u2014") {
        types.add(type);
      }
    }
    return [...types].sort((a, b) => a.localeCompare(b));
  }
  filterTodayTasks(tasks) {
    return (tasks || []).filter((task) => this.isTaskOnToday(task));
  }
  /** KPI counts for Menu Ordering tasks from task/getall. */
  buildTaskReportCounts(tasks) {
    const list = tasks || [];
    const status = (t) => String(t?.status ?? "").trim();
    return {
      delayed: list.filter((t) => this.isNotTimelyDelivered(t)).length,
      escalated: list.filter((t) => status(t) === "Escalated").length,
      delivered: list.filter((t) => ["Completed", "Delivered"].includes(status(t))).length
    };
  }
  isNotTimelyDelivered(task) {
    const value = task?.timely_delivered;
    if (value === false) {
      return true;
    }
    if (typeof value === "string") {
      return value.trim().toLowerCase() === "false";
    }
    return value === 0;
  }
  buildTodayOrderSummary(todayTasks) {
    const status = (t) => String(t?.status ?? "").trim();
    const terminal = /* @__PURE__ */ new Set(["Delivered", "Completed", "Cancelled", "Rejected"]);
    const active = todayTasks.filter((t) => !terminal.has(status(t)));
    const preparing = todayTasks.filter((t) => ["Processing", "ASAP", "Pending"].includes(status(t)));
    const outForDelivery = todayTasks.filter((t) => status(t) === "Assigned");
    const completedToday = todayTasks.filter((t) => ["Delivered", "Completed"].includes(status(t)));
    return {
      dateLabel: this.formatTodayLabel(),
      totalActive: active.length,
      preparing: preparing.length,
      outForDelivery: outForDelivery.length,
      completedToday: completedToday.length
    };
  }
  formatTodayLabel() {
    return (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }
  isTaskOnToday(task) {
    const taskDate = this.parseTaskDate(task);
    if (!taskDate) {
      return false;
    }
    const today = /* @__PURE__ */ new Date();
    return taskDate.getFullYear() === today.getFullYear() && taskDate.getMonth() === today.getMonth() && taskDate.getDate() === today.getDate();
  }
  parseTaskDate(task) {
    const raw = task?.order_date;
    if (!raw) {
      return null;
    }
    if (typeof raw === "string" && /^\d{2}-\d{2}-\d{4}$/.test(raw.trim())) {
      const [dd, mm, yyyy] = raw.trim().split("-").map(Number);
      const d2 = new Date(yyyy, mm - 1, dd);
      return Number.isNaN(d2.getTime()) ? null : d2;
    }
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  toTrackingRow(task) {
    return {
      id: this.formatTaskId(task),
      restaurant: this.restaurantLabel(task),
      type: this.typeLabel(task),
      status: this.displayStatus(task),
      time: this.updatedTimeLabel(task),
      sortTime: this.taskSortTime(task),
      task
    };
  }
  formatTaskId(task) {
    const raw = task?.id ?? task?.task_id;
    if (raw == null || raw === "") {
      return "\u2014";
    }
    return `#${raw}`;
  }
  restaurantLabel(task) {
    return task?.outlet_name || task?.outlet?.name || task?.pms_order_summary?.outlet_name || task?.pms_order_summary?.outletName || task?.service?.category || "\u2014";
  }
  typeLabel(task) {
    return task?.order_type || task?.service?.service_name || task?.service?.service_description || "Menu Ordering";
  }
  displayStatus(task) {
    const status = String(task?.status ?? "").trim();
    if (!status) {
      return "\u2014";
    }
    if (task?.timely_delivered === false && status !== "Escalated" && status !== "Cancelled") {
      return "Delayed";
    }
    return status;
  }
  escalationIssueLabel(task) {
    const timeline = task?.time_line || [];
    const esc = [...timeline].reverse().find((e) => e?.status === "Escalated");
    return esc?.remarks || task?.service?.service_name || "Escalation";
  }
  updatedTimeLabel(task) {
    const timeline = task?.time_line || [];
    const last = timeline.length ? timeline[timeline.length - 1] : null;
    const time = (last?.time || task?.order_time || "").trim();
    return time || "\u2014";
  }
  taskSortTime(task) {
    const timeline = task?.time_line || [];
    const last = timeline.length ? timeline[timeline.length - 1] : null;
    const timePart = last?.time || task?.order_time || "";
    const parsed = new Date(`${task?.order_date || ""} ${timePart}`.trim()).getTime();
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
    const created = new Date(task?.modified_on || task?.created_on || 0).getTime();
    return Number.isNaN(created) ? 0 : created;
  }
  static \u0275fac = function FbDashboardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FbDashboardService)(\u0275\u0275inject(HotelOverviewDashboardService), \u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(LocalStorageService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FbDashboardService, factory: _FbDashboardService.\u0275fac, providedIn: "root" });
};

// src/app/fb-dashboard/fb-department-head-dashboard/fb-department-head-dashboard.component.ts
function FbDepartmentHeadDashboardComponent_option_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    \u0275\u0275property("value", r_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r1);
  }
}
function FbDepartmentHeadDashboardComponent_option_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    \u0275\u0275property("value", t_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2);
  }
}
function FbDepartmentHeadDashboardComponent_tr_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 46);
    \u0275\u0275text(2, "Loading Menu Ordering tasks\u2026");
    \u0275\u0275elementEnd()();
  }
}
function FbDepartmentHeadDashboardComponent_tr_109_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.loadError);
  }
}
function FbDepartmentHeadDashboardComponent_tr_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 46);
    \u0275\u0275text(2, "No Menu Ordering tasks for today.");
    \u0275\u0275elementEnd()();
  }
}
function FbDepartmentHeadDashboardComponent_tr_111_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "span", 47);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "span", 48);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "button", 49);
    \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_tr_111_Template_button_click_14_listener() {
      const o_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openDetail(o_r5.id));
    });
    \u0275\u0275text(15, "View\u3000\u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const o_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r2.trackingMode === "Orders" ? "\u{1F535} " : "", "", o_r5.id, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(o_r5.restaurant);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(o_r5.type);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.statusClass(o_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(o_r5.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(o_r5.time);
  }
}
function FbDepartmentHeadDashboardComponent_tr_191_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 46);
    \u0275\u0275text(2, "No escalations.");
    \u0275\u0275elementEnd()();
  }
}
function FbDepartmentHeadDashboardComponent_tr_192_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span", 48);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const e_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r6.num);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r6.order);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r6.issue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r6.restaurant);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r6.time);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.statusClass(e_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r6.status);
  }
}
function FbDepartmentHeadDashboardComponent_div_208_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 51);
    \u0275\u0275element(8, "i");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.count);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", row_r7.pct, "%");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", row_r7.pct, "%")("background", row_r7.color);
  }
}
var FbDepartmentHeadDashboardComponent = class _FbDepartmentHeadDashboardComponent {
  fbDashboardService;
  trackingMode = "Orders";
  restaurantFilter = "All Restaurants";
  typeFilter = "All Order Types";
  loadingTasks = true;
  loadError = "";
  showModal = false;
  modalTitle = "";
  modalBodyHtml = "";
  restaurants = ["All Restaurants"];
  orderTypes = ["All Order Types"];
  menuOrderingTasks = [];
  orderRows = [];
  escalationRows = [];
  recentEscalations = [];
  todayOrderSummary = {
    dateLabel: "\u2014",
    totalActive: 0,
    preparing: 0,
    outForDelivery: 0,
    completedToday: 0
  };
  offerCountLabel = "\u2014";
  offerCountLoading = true;
  offerPaymentAmountLabel = "\u2014";
  offerPaymentOrderNote = "Order Confirmed \xB7 0 orders";
  offerPaymentLoading = true;
  taskReportCounts = { delayed: 0, escalated: 0, delivered: 0 };
  liveStatusRows = [
    { label: "\u{1F7E0} Preparing", count: 62, pct: 26, color: "#f2b64c" },
    { label: "\u{1F7E2} Ready", count: 48, pct: 20, color: "#55b79a" },
    { label: "\u{1F535} Out for Delivery", count: 38, pct: 16, color: "#4b95e8" },
    { label: "\u{1F7E2} Delivered", count: 97, pct: 40, color: "#55b79a" },
    { label: "\u{1F534} Cancelled", count: 12, pct: 5, color: "#e45a68" }
  ];
  constructor(fbDashboardService) {
    this.fbDashboardService = fbDashboardService;
  }
  ngOnInit() {
    this.loadOfferCount();
    this.loadOfferPaymentReport();
    this.loadMenuOrderingTasks();
  }
  loadOfferCount() {
    this.offerCountLoading = true;
    this.fbDashboardService.fetchOffersByOutlet().subscribe({
      next: (count) => {
        this.offerCountLabel = count.toLocaleString("en-IN");
        this.offerCountLoading = false;
      },
      error: () => {
        this.offerCountLabel = "0";
        this.offerCountLoading = false;
      }
    });
  }
  loadOfferPaymentReport() {
    this.offerPaymentLoading = true;
    this.fbDashboardService.fetchOfferPaymentReport().pipe(catchError(() => of({ total: 0, count: 0 }))).subscribe({
      next: ({ total, count }) => {
        this.offerPaymentAmountLabel = this.formatInr(total);
        this.offerPaymentOrderNote = count === 1 ? "Order Confirmed \xB7 1 order" : `Order Confirmed \xB7 ${count} orders`;
        this.offerPaymentLoading = false;
      },
      error: () => {
        this.offerPaymentAmountLabel = this.formatInr(0);
        this.offerPaymentOrderNote = "Order Confirmed \xB7 0 orders";
        this.offerPaymentLoading = false;
      }
    });
  }
  formatInr(amount) {
    const formatted = amount.toLocaleString("en-IN", {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
    return `\u20B9${formatted}`;
  }
  get liveClock() {
    return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  get filteredTrackingRows() {
    const source = this.trackingMode === "Escalations" ? this.escalationRows : this.orderRows;
    return source.filter((row) => (this.restaurantFilter === "All Restaurants" || row.restaurant === this.restaurantFilter) && (this.typeFilter === "All Order Types" || row.type === this.typeFilter));
  }
  setTracking(mode) {
    this.trackingMode = mode;
  }
  statusClass(status) {
    const s = String(status ?? "").trim();
    if (["Processing", "Assigned", "ASAP", "Pending", "In Progress"].includes(s)) {
      return "preparing";
    }
    if (["Ready", "Served", "Delivered", "Completed", "Resolved", "Paid", "Active"].includes(s)) {
      return "delivered";
    }
    if (s === "Out for Delivery") {
      return "out";
    }
    if (["Delayed", "Cancelled", "Rejected", "Open", "Failed", "Escalated"].includes(s)) {
      return "delayed";
    }
    return "preparing";
  }
  openDetail(id) {
    const row = [...this.orderRows, ...this.escalationRows].find((x) => x.id === id);
    if (!row?.task) {
      return;
    }
    const task = row.task;
    const room = task?.room_no != null && task?.room_no !== "" ? `Room ${task.room_no}` : "\u2014";
    this.modalTitle = `Task Details \u2014 ${row.id}`;
    this.modalBodyHtml = `<b>Restaurant / Outlet:</b> ${row.restaurant}<br><br><b>Service:</b> ${row.type}<br><br><b>${room}</b><br><br><b>Status:</b> ${row.status}<br><br><b>Updated:</b> ${row.time}<br><br><b>Guest:</b> ${task?.guest_name || task?.task_created_by || "\u2014"}`;
    this.showModal = true;
  }
  closeModal() {
    this.showModal = false;
  }
  loadMenuOrderingTasks() {
    this.loadingTasks = true;
    this.loadError = "";
    this.fbDashboardService.fetchMenuOrderingTasks().pipe(catchError(() => of([]))).subscribe({
      next: (tasks) => {
        this.menuOrderingTasks = tasks;
        this.taskReportCounts = this.fbDashboardService.buildTaskReportCounts(tasks);
        const todayTasks = this.fbDashboardService.filterTodayTasks(tasks);
        this.todayOrderSummary = this.fbDashboardService.buildTodayOrderSummary(todayTasks);
        this.orderRows = this.fbDashboardService.buildTrackingRows(todayTasks, 25);
        this.escalationRows = this.fbDashboardService.buildEscalationTrackingRows(todayTasks, 25);
        this.recentEscalations = this.fbDashboardService.buildRecentEscalations(todayTasks, 5);
        const restaurantNames = this.fbDashboardService.distinctRestaurants(todayTasks);
        this.restaurants = ["All Restaurants", ...restaurantNames];
        const types = this.fbDashboardService.distinctServiceTypes(todayTasks);
        this.orderTypes = ["All Order Types", ...types];
        this.loadingTasks = false;
      },
      error: () => {
        this.loadingTasks = false;
        this.taskReportCounts = { delayed: 0, escalated: 0, delivered: 0 };
        this.loadError = "Unable to load F&B tasks.";
      }
    });
  }
  static \u0275fac = function FbDepartmentHeadDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FbDepartmentHeadDashboardComponent)(\u0275\u0275directiveInject(FbDashboardService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FbDepartmentHeadDashboardComponent, selectors: [["app-fb-department-head-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 216, vars: 38, consts: [[1, "fnb-shell", "active"], [1, "fnb-main"], [1, "fnb-head"], [1, "fnb-head-actions"], [1, "fnb-live"], [1, "fnb-clock"], [1, "fnb-dashboard-home"], [1, "fnb-kpis"], [1, "fnb-kpi"], [1, "bubble"], [1, "change", "change-down"], [1, "fnb-columns"], [1, "fnb-panel"], [1, "fnb-panel-head"], [1, "fnb-filters"], [1, "fnb-filter", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [1, "fnb-filter", 3, "ngModelChange", "ngModel", "disabled"], [1, "fnb-tabs"], ["type", "button", 1, "fnb-tab", 3, "click"], [1, "table-wrap"], [1, "fnb-table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "fnb-order-summary"], [1, "fnb-sum"], [1, "up"], [1, "meta"], [1, "fnb-right-stack"], [1, "fnb-legend-hint"], [1, "fnb-donut-row"], [1, "fnb-donut"], [1, "fnb-donut-label"], [1, "fnb-legend"], [1, "dot", "dot-green"], [1, "dot", "dot-purple"], [1, "fnb-mini-title"], ["type", "button", 1, "fnb-view-all", 3, "click"], [1, "fnb-live-status"], [1, "fnb-live-row", "fnb-live-row-head"], ["class", "fnb-live-row", 4, "ngFor", "ngForOf"], [1, "fnb-modal", 3, "click"], [1, "fnb-modal-card", 3, "click"], [3, "innerHTML"], ["type", "button", 3, "click"], [3, "value"], ["colspan", "6", 1, "table-empty"], [1, "fnb-status"], [1, "fnb-status", 3, "ngClass"], ["type", "button", 1, "view", 3, "click"], [1, "fnb-live-row"], [1, "fnb-progress"]], template: function FbDepartmentHeadDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h2");
      \u0275\u0275text(5, "F&B Department Head");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7, "Restaurant offers, payments, delays, escalations, delivery and cancellations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 3)(9, "span", 4);
      \u0275\u0275text(10, "\u25CF Live Updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span", 5);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 6)(14, "div", 7)(15, "div", 8)(16, "div", 9);
      \u0275\u0275text(17, "\u25C7");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "h4");
      \u0275\u0275text(19, "Restaurant Offer Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "strong");
      \u0275\u0275text(21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "small");
      \u0275\u0275text(23, "Total Offer Orders");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 8)(25, "div", 9);
      \u0275\u0275text(26, "\u25A4");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "h4");
      \u0275\u0275text(28, "Offer Payment Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "strong");
      \u0275\u0275text(30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "small");
      \u0275\u0275text(32);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "div", 8)(34, "div", 9);
      \u0275\u0275text(35, "\u25F7");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "h4");
      \u0275\u0275text(37, "Delayed Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "strong");
      \u0275\u0275text(39);
      \u0275\u0275pipe(40, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "small");
      \u0275\u0275text(42, "Delayed Orders");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 8)(44, "div", 9);
      \u0275\u0275text(45, "!");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "h4");
      \u0275\u0275text(47, "Escalation Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "strong");
      \u0275\u0275text(49);
      \u0275\u0275pipe(50, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "small");
      \u0275\u0275text(52, "Total Escalations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "div", 8)(54, "div", 9);
      \u0275\u0275text(55, "\u25A3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "h4");
      \u0275\u0275text(57, "Delivery Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "strong");
      \u0275\u0275text(59);
      \u0275\u0275pipe(60, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "small");
      \u0275\u0275text(62, "Delivered Orders");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(63, "div", 8)(64, "div", 9);
      \u0275\u0275text(65, "\u2297");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "h4");
      \u0275\u0275text(67, "Order Cancellation Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "strong");
      \u0275\u0275text(69, "48");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "span", 10);
      \u0275\u0275text(71, "\u2193 20%");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "small");
      \u0275\u0275text(73, "Cancelled Orders");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(74, "div", 11)(75, "div", 12)(76, "div", 13)(77, "h3");
      \u0275\u0275text(78, "Live Tracking");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "div", 14)(80, "select", 15);
      \u0275\u0275twoWayListener("ngModelChange", function FbDepartmentHeadDashboardComponent_Template_select_ngModelChange_80_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.restaurantFilter, $event) || (ctx.restaurantFilter = $event);
        return $event;
      });
      \u0275\u0275template(81, FbDepartmentHeadDashboardComponent_option_81_Template, 2, 2, "option", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function FbDepartmentHeadDashboardComponent_Template_select_ngModelChange_82_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.typeFilter, $event) || (ctx.typeFilter = $event);
        return $event;
      });
      \u0275\u0275template(83, FbDepartmentHeadDashboardComponent_option_83_Template, 2, 2, "option", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "span", 4);
      \u0275\u0275text(85, "\u25CF Live");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(86, "div", 18)(87, "button", 19);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_button_click_87_listener() {
        return ctx.setTracking("Orders");
      });
      \u0275\u0275text(88, "Orders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "button", 19);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_button_click_89_listener() {
        return ctx.setTracking("Escalations");
      });
      \u0275\u0275text(90, "Escalations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "div", 20)(92, "table", 21)(93, "thead")(94, "tr")(95, "th");
      \u0275\u0275text(96, "Order #");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "th");
      \u0275\u0275text(98, "Restaurant");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "th");
      \u0275\u0275text(100, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "th");
      \u0275\u0275text(102, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "th");
      \u0275\u0275text(104, "Updated Time");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "th");
      \u0275\u0275text(106, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(107, "tbody");
      \u0275\u0275template(108, FbDepartmentHeadDashboardComponent_tr_108_Template, 3, 0, "tr", 22)(109, FbDepartmentHeadDashboardComponent_tr_109_Template, 3, 1, "tr", 22)(110, FbDepartmentHeadDashboardComponent_tr_110_Template, 3, 0, "tr", 22)(111, FbDepartmentHeadDashboardComponent_tr_111_Template, 16, 7, "tr", 23);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(112, "div", 24)(113, "div", 25)(114, "small");
      \u0275\u0275text(115, "\u25F7\u3000Total Active Orders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "strong");
      \u0275\u0275text(117);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(118, "small", 26);
      \u0275\u0275text(119);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 25)(121, "small");
      \u0275\u0275text(122, "\u25C7\u3000Preparing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(123, "strong");
      \u0275\u0275text(124);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(125, "small", 27);
      \u0275\u0275text(126, "Processing / ASAP");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(127, "div", 25)(128, "small");
      \u0275\u0275text(129, "\u25A3\u3000Out for Delivery");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(130, "strong");
      \u0275\u0275text(131);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(132, "small", 27);
      \u0275\u0275text(133, "Assigned");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(134, "div", 25)(135, "small");
      \u0275\u0275text(136, "\u2713\u3000Completed Today");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(137, "strong");
      \u0275\u0275text(138);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(139, "small", 27);
      \u0275\u0275text(140, "Delivered / Completed");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(141, "div", 28)(142, "div", 12)(143, "div", 13)(144, "h3");
      \u0275\u0275text(145, "Order & Escalation Overview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(146, "span", 29);
      \u0275\u0275text(147, "\u{1F7E2} Orders\u3000\u{1F7E3} Escalations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(148, "div", 30)(149, "div", 31)(150, "div", 32);
      \u0275\u0275text(151, "Total");
      \u0275\u0275element(152, "br");
      \u0275\u0275text(153, "Orders & Escalations");
      \u0275\u0275elementStart(154, "b");
      \u0275\u0275text(155, "437");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(156, "div", 33)(157, "div");
      \u0275\u0275element(158, "i", 34);
      \u0275\u0275text(159, "Orders ");
      \u0275\u0275elementStart(160, "strong");
      \u0275\u0275text(161, "405");
      \u0275\u0275elementEnd();
      \u0275\u0275text(162, " 93%");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(163, "div");
      \u0275\u0275element(164, "i", 35);
      \u0275\u0275text(165, "Escalations ");
      \u0275\u0275elementStart(166, "strong");
      \u0275\u0275text(167, "32");
      \u0275\u0275elementEnd();
      \u0275\u0275text(168, " 7%");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(169, "div", 36)(170, "h4");
      \u0275\u0275text(171, "Recent Escalations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(172, "button", 37);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_button_click_172_listener() {
        return ctx.setTracking("Escalations");
      });
      \u0275\u0275text(173, "View All");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(174, "div", 20)(175, "table", 21)(176, "thead")(177, "tr")(178, "th");
      \u0275\u0275text(179, "#");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(180, "th");
      \u0275\u0275text(181, "Order #");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(182, "th");
      \u0275\u0275text(183, "Issue Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(184, "th");
      \u0275\u0275text(185, "Restaurant");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(186, "th");
      \u0275\u0275text(187, "Time");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(188, "th");
      \u0275\u0275text(189, "Status");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(190, "tbody");
      \u0275\u0275template(191, FbDepartmentHeadDashboardComponent_tr_191_Template, 3, 0, "tr", 22)(192, FbDepartmentHeadDashboardComponent_tr_192_Template, 14, 7, "tr", 23);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(193, "div", 12)(194, "div", 36)(195, "h4");
      \u0275\u0275text(196, "Live Order Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(197, "button", 37);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_button_click_197_listener() {
        return ctx.setTracking("Orders");
      });
      \u0275\u0275text(198, "View All");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(199, "div", 38)(200, "div", 39)(201, "span");
      \u0275\u0275text(202, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(203, "span");
      \u0275\u0275text(204, "Count");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(205, "span");
      \u0275\u0275text(206, "%");
      \u0275\u0275elementEnd();
      \u0275\u0275element(207, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275template(208, FbDepartmentHeadDashboardComponent_div_208_Template, 9, 7, "div", 40);
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(209, "div", 41);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_div_click_209_listener() {
        return ctx.closeModal();
      });
      \u0275\u0275elementStart(210, "div", 42);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_div_click_210_listener($event) {
        return $event.stopPropagation();
      });
      \u0275\u0275elementStart(211, "h3");
      \u0275\u0275text(212);
      \u0275\u0275elementEnd();
      \u0275\u0275element(213, "p", 43);
      \u0275\u0275elementStart(214, "button", 44);
      \u0275\u0275listener("click", function FbDepartmentHeadDashboardComponent_Template_button_click_214_listener() {
        return ctx.closeModal();
      });
      \u0275\u0275text(215, "Close");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate1("", ctx.liveClock, "\u3000\u27F3");
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.offerCountLoading ? "\u2026" : ctx.offerCountLabel);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.offerPaymentLoading ? "\u2026" : ctx.offerPaymentAmountLabel);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.offerPaymentOrderNote);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.loadingTasks ? "\u2026" : \u0275\u0275pipeBind1(40, 32, ctx.taskReportCounts.delayed));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.loadingTasks ? "\u2026" : \u0275\u0275pipeBind1(50, 34, ctx.taskReportCounts.escalated));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.loadingTasks ? "\u2026" : \u0275\u0275pipeBind1(60, 36, ctx.taskReportCounts.delivered));
      \u0275\u0275advance(21);
      \u0275\u0275twoWayProperty("ngModel", ctx.restaurantFilter);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.restaurants);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.typeFilter);
      \u0275\u0275property("disabled", ctx.trackingMode === "Escalations");
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.orderTypes);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("active", ctx.trackingMode === "Orders");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.trackingMode === "Escalations");
      \u0275\u0275advance(19);
      \u0275\u0275property("ngIf", ctx.loadingTasks);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loadingTasks && ctx.loadError);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loadingTasks && !ctx.loadError && ctx.filteredTrackingRows.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.filteredTrackingRows);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.todayOrderSummary.totalActive);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Today \xB7 ", ctx.todayOrderSummary.dateLabel, "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.todayOrderSummary.preparing);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.todayOrderSummary.outForDelivery);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.todayOrderSummary.completedToday);
      \u0275\u0275advance(53);
      \u0275\u0275property("ngIf", !ctx.loadingTasks && ctx.recentEscalations.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.recentEscalations);
      \u0275\u0275advance(16);
      \u0275\u0275property("ngForOf", ctx.liveStatusRows);
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.showModal);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.modalTitle);
      \u0275\u0275advance();
      \u0275\u0275property("innerHTML", ctx.modalBodyHtml, \u0275\u0275sanitizeHtml);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  overflow-x: hidden;\n}\n.fnb-shell[_ngcontent-%COMP%] {\n  display: block;\n  min-height: calc(100vh - 120px);\n  background: #f3f6f7;\n  border: 1px solid #e2e7ea;\n  border-radius: 10px;\n  overflow: hidden;\n  box-shadow: 0 1px 2px rgba(16, 43, 59, 0.031372549);\n  width: 100%;\n  max-width: 100%;\n  box-sizing: border-box;\n}\n.fnb-main[_ngcontent-%COMP%] {\n  padding: 19px 21px 24px;\n  min-width: 0;\n  background: #f3f6f7;\n}\n.fnb-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 17px;\n}\n.fnb-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 21px;\n  color: #243746;\n  margin: 0 0 5px;\n}\n.fnb-head[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #62758b;\n  font-size: 12px;\n}\n.fnb-dashboard-home[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n}\n.fnb-head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.fnb-live[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #218a62;\n  white-space: nowrap;\n}\n.fnb-clock[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #62758b;\n}\n.fnb-kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 11px;\n  margin-bottom: 14px;\n  width: 100%;\n}\n.fnb-kpi[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e2e7ea;\n  border-radius: 9px;\n  padding: 13px;\n  min-width: 0;\n  min-height: 145px;\n  box-shadow: 0 1px 2px rgba(16, 43, 59, 0.031372549);\n}\n.fnb-kpi[_ngcontent-%COMP%]   .bubble[_ngcontent-%COMP%] {\n  width: 43px;\n  height: 43px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-size: 21px;\n  margin-bottom: 11px;\n  background: #fff4d8;\n  color: #850024;\n}\n.fnb-kpi[_ngcontent-%COMP%]:nth-child(2)   .bubble[_ngcontent-%COMP%], \n.fnb-kpi[_ngcontent-%COMP%]:nth-child(5)   .bubble[_ngcontent-%COMP%] {\n  background: #f9e9ed;\n}\n.fnb-kpi[_ngcontent-%COMP%]:nth-child(3)   .bubble[_ngcontent-%COMP%], \n.fnb-kpi[_ngcontent-%COMP%]:nth-child(4)   .bubble[_ngcontent-%COMP%], \n.fnb-kpi[_ngcontent-%COMP%]:nth-child(6)   .bubble[_ngcontent-%COMP%] {\n  background: #fff4d8;\n  color: #b27b00;\n}\n.fnb-kpi[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #183354;\n  margin: 0 0 11px;\n  line-height: 1.35;\n  min-height: 28px;\n}\n.fnb-kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: #142f53;\n  white-space: normal;\n  word-break: break-word;\n}\n.fnb-kpi[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #71839a;\n  display: block;\n  margin-top: 8px;\n}\n.fnb-kpi[_ngcontent-%COMP%]   .change[_ngcontent-%COMP%] {\n  font-size: 10px;\n  margin-left: 8px;\n  color: #1a9a70;\n}\n.fnb-kpi[_ngcontent-%COMP%]   .change.change-down[_ngcontent-%COMP%] {\n  color: #d43c4b;\n}\n.fnb-columns[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.42fr) minmax(0, 1fr);\n  gap: 12px;\n  width: 100%;\n}\n.fnb-panel[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e2e7ea;\n  border-radius: 9px;\n  padding: 13px;\n  min-width: 0;\n  box-shadow: 0 1px 2px rgba(16, 43, 59, 0.031372549);\n}\n.fnb-panel[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #243746;\n  margin: 0;\n}\n.fnb-panel-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.fnb-filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 7px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.fnb-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 18px;\n  border-bottom: 1px solid #e7edf2;\n  margin: 0 0 8px;\n}\n.fnb-tab[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  padding: 9px 3px;\n  color: #273e5b;\n  font-size: 11px;\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n}\n.fnb-tab.active[_ngcontent-%COMP%] {\n  color: #850024;\n  border-color: #850024;\n  font-weight: 700;\n}\n.fnb-filter[_ngcontent-%COMP%] {\n  border: 1px solid #dce5ec;\n  background: #fff;\n  border-radius: 6px;\n  padding: 8px 9px;\n  color: #29435f;\n  font-size: 10px;\n}\n.fnb-filter[_ngcontent-%COMP%]:focus, \n.fnb-filter[_ngcontent-%COMP%]:hover {\n  border-color: #850024;\n}\n.table-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 100%;\n  overflow-x: hidden;\n  overflow-y: visible;\n}\n.fnb-table[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 100%;\n  border-collapse: collapse;\n  font-size: 10px;\n  table-layout: fixed;\n}\n.fnb-table[_ngcontent-%COMP%]   .table-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #788896;\n  padding: 18px 7px !important;\n}\n.fnb-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f4f7fa;\n  color: #29425e;\n  text-align: left;\n  padding: 8px 5px;\n  white-space: normal;\n  word-break: break-word;\n  font-size: 9px;\n}\n.fnb-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 8px 5px;\n  border-bottom: 1px solid #edf1f4;\n  color: #41566f;\n  white-space: normal;\n  word-break: break-word;\n  font-size: 9px;\n}\n.fnb-table[_ngcontent-%COMP%]   .view[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: #850024;\n  cursor: pointer;\n  font-size: 10px;\n}\n.fnb-status[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 5px 8px;\n  border-radius: 13px;\n  font-size: 9px;\n  background: #edf3f9;\n  color: #36516e;\n}\n.fnb-status.preparing[_ngcontent-%COMP%] {\n  background: #fff2d9;\n  color: #a56700;\n}\n.fnb-status.ready[_ngcontent-%COMP%], \n.fnb-status.served[_ngcontent-%COMP%], \n.fnb-status.delivered[_ngcontent-%COMP%] {\n  background: #dff6ed;\n  color: #13835e;\n}\n.fnb-status.out[_ngcontent-%COMP%] {\n  background: #e1efff;\n  color: #1768b8;\n}\n.fnb-status.delayed[_ngcontent-%COMP%], \n.fnb-status.cancelled[_ngcontent-%COMP%] {\n  background: #ffe8e9;\n  color: #bd3542;\n}\n.fnb-order-summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  background: #faf7f7;\n  border: 1px solid #eadfe2;\n  border-radius: 8px;\n  margin-top: 12px;\n}\n.fnb-sum[_ngcontent-%COMP%] {\n  padding: 13px 10px;\n  border-right: 1px solid #e4ebf1;\n}\n.fnb-sum[_ngcontent-%COMP%]:last-child {\n  border-right: 0;\n}\n.fnb-sum[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  color: #6a7d92;\n  font-size: 9px;\n}\n.fnb-sum[_ngcontent-%COMP%]   small.up[_ngcontent-%COMP%] {\n  color: #169c69;\n}\n.fnb-sum[_ngcontent-%COMP%]   small.meta[_ngcontent-%COMP%] {\n  color: #788896;\n}\n.fnb-sum[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #243746;\n  font-size: 19px;\n  margin: 5px 0;\n}\n.fnb-right-stack[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n  align-content: start;\n}\n.fnb-donut-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-around;\n  gap: 10px;\n  padding: 6px 0 14px;\n  flex-wrap: wrap;\n}\n.fnb-donut[_ngcontent-%COMP%] {\n  height: 148px;\n  width: 148px;\n  border-radius: 50%;\n  background: conic-gradient(#218a62 0 93%, #850024 93% 100%);\n  display: grid;\n  place-items: center;\n  position: relative;\n  flex-shrink: 0;\n}\n.fnb-donut[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  width: 91px;\n  height: 91px;\n  border-radius: 50%;\n  background: #fff;\n}\n.fnb-donut-label[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  text-align: center;\n  color: #173656;\n  font-size: 10px;\n}\n.fnb-donut-label[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 19px;\n  margin-top: 5px;\n}\n.fnb-legend[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #304b68;\n  min-width: 130px;\n}\n.fnb-legend[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 13px 0;\n}\n.fnb-legend[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.dot[_ngcontent-%COMP%] {\n  height: 9px;\n  width: 9px;\n  border-radius: 50%;\n  display: inline-block;\n  flex-shrink: 0;\n}\n.dot.dot-green[_ngcontent-%COMP%] {\n  background: #218a62;\n}\n.dot.dot-purple[_ngcontent-%COMP%] {\n  background: #850024;\n}\n.fnb-legend-hint[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #6b7e91;\n}\n.fnb-mini-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin: 6px 0 8px;\n}\n.fnb-mini-title[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #243746;\n  font-size: 12px;\n}\n.fnb-view-all[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: #850024;\n  font-size: 10px;\n  cursor: pointer;\n}\n.fnb-live-status[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0;\n}\n.fnb-live-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 40px 35px 1fr;\n  gap: 8px;\n  align-items: center;\n  padding: 8px 4px;\n  border-bottom: 1px solid #edf1f4;\n  font-size: 10px;\n  color: #425a73;\n}\n.fnb-live-row.fnb-live-row-head[_ngcontent-%COMP%] {\n  font-weight: bold;\n}\n.fnb-progress[_ngcontent-%COMP%] {\n  height: 7px;\n  background: #edf2f7;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.fnb-progress[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: 8px;\n  background: #218a62;\n}\n.fnb-report-page[_ngcontent-%COMP%] {\n  display: none;\n}\n.fnb-report-page.active[_ngcontent-%COMP%] {\n  display: block;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #788896;\n  font-size: 11px;\n  margin-top: 4px;\n}\n.back[_ngcontent-%COMP%] {\n  border: 1px solid #e2e7ea;\n  background: #fff;\n  border-radius: 6px;\n  padding: 8px 12px;\n  color: #173a5b;\n  cursor: pointer;\n  font-size: 12px;\n}\n.row-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 3px;\n  border-bottom: 1px solid #edf0f2;\n}\n.row-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n.row-item[_ngcontent-%COMP%]   .grow[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.fnb-modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(11, 29, 50, 0.6588235294);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 20;\n  padding: 20px;\n}\n.fnb-modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.fnb-modal-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 22px;\n  width: min(460px, 100%);\n  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);\n}\n.fnb-modal-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  color: #173656;\n}\n.fnb-modal-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #5d7187;\n  font-size: 13px;\n  line-height: 1.6;\n}\n.fnb-modal-card[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: #850024;\n  color: #fff;\n  border: 0;\n  border-radius: 6px;\n  padding: 9px 18px;\n  cursor: pointer;\n  margin-top: 8px;\n}\n@media (max-width: 1250px) {\n  .fnb-kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .fnb-columns[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .fnb-right-stack[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 760px) {\n  .fnb-main[_ngcontent-%COMP%] {\n    padding: 12px 9px;\n  }\n  .fnb-kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 7px;\n  }\n  .fnb-kpi[_ngcontent-%COMP%] {\n    padding: 10px;\n    min-height: 130px;\n  }\n  .fnb-kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 19px;\n  }\n  .fnb-right-stack[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .fnb-order-summary[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .fnb-sum[_ngcontent-%COMP%]:nth-child(2) {\n    border-right: 0;\n  }\n  .fnb-sum[_ngcontent-%COMP%]:nth-child(-n+2) {\n    border-bottom: 1px solid #e4ebf1;\n  }\n  .fnb-head[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=fb-department-head-dashboard.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FbDepartmentHeadDashboardComponent, { className: "FbDepartmentHeadDashboardComponent", filePath: "src\\app\\fb-dashboard\\fb-department-head-dashboard\\fb-department-head-dashboard.component.ts", lineNumber: 32 });
})();

// src/app/fb-dashboard/fb-dashboard.component.ts
var FbDashboardComponent = class _FbDashboardComponent {
  static \u0275fac = function FbDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FbDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FbDashboardComponent, selectors: [["app-fb-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 0, consts: [[1, "main"], [1, "centered-container", "fb-dashboard-shell"]], template: function FbDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-fb-department-head-dashboard");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [CommonModule, AlertsComponent, FbDepartmentHeadDashboardComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  max-width: 100%;\n  overflow-x: hidden;\n}\n.main[_ngcontent-%COMP%] {\n  margin-left: 19%;\n  width: 81%;\n  max-width: 81%;\n  box-sizing: border-box;\n  min-height: 100vh;\n  overflow-x: hidden;\n}\n.fb-dashboard-shell[_ngcontent-%COMP%] {\n  background-color: #f0f3f5;\n  min-height: calc(100vh - 80px);\n  width: 100%;\n  max-width: 100%;\n  margin: 0;\n  padding: 20px 22px 28px;\n  box-shadow: none;\n  border-radius: 10px;\n  margin-top: 1%;\n  box-sizing: border-box;\n  overflow-x: hidden;\n}\n@media (max-width: 992px) {\n  .main[_ngcontent-%COMP%] {\n    margin-left: 0;\n    width: 100%;\n    max-width: 100%;\n  }\n  .fb-dashboard-shell[_ngcontent-%COMP%] {\n    margin-top: 0;\n    border-radius: 0;\n    padding: 16px 12px 24px;\n  }\n}\n/*# sourceMappingURL=fb-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FbDashboardComponent, { className: "FbDashboardComponent", filePath: "src\\app\\fb-dashboard\\fb-dashboard.component.ts", lineNumber: 13 });
})();

// src/app/fo-dashboard/fo-operations-dashboard/fo-operations-dashboard.component.ts
function FoOperationsDashboardComponent_div_148_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 77)(1, "select", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.dateFilter, $event) || (ctx_r1.dateFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "option", 79);
    \u0275\u0275text(3, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "option");
    \u0275\u0275text(5, "Today");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "option");
    \u0275\u0275text(7, "Yesterday");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "select", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_select_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.timeFilter, $event) || (ctx_r1.timeFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(9, "option", 79);
    \u0275\u0275text(10, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "option");
    \u0275\u0275text(12, "Morning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option");
    \u0275\u0275text(14, "Afternoon");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "select", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_select_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.roomFilter, $event) || (ctx_r1.roomFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(16, "option", 79);
    \u0275\u0275text(17, "Room");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "option");
    \u0275\u0275text(19, "101");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option");
    \u0275\u0275text(21, "205");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "option");
    \u0275\u0275text(23, "308");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option");
    \u0275\u0275text(25, "402");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "input", 80);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.guestFilter, $event) || (ctx_r1.guestFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "select", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_select_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.typeFilter, $event) || (ctx_r1.typeFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(28, "option", 79);
    \u0275\u0275text(29, "Order type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option");
    \u0275\u0275text(31, "Regular Check-in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option");
    \u0275\u0275text(33, "Group Check-in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option");
    \u0275\u0275text(35, "Express Check-out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "option");
    \u0275\u0275text(37, "Late Check-out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "option");
    \u0275\u0275text(39, "Mobile Key Activation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "option");
    \u0275\u0275text(41, "General Inquiry");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "select", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_select_ngModelChange_42_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.staffFilter, $event) || (ctx_r1.staffFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(43, "option", 79);
    \u0275\u0275text(44, "Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "option");
    \u0275\u0275text(46, "John Selan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "option");
    \u0275\u0275text(48, "John Alam");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "option");
    \u0275\u0275text(50, "Janv Sleen");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "option");
    \u0275\u0275text(52, "Staff Assigned");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "select", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FoOperationsDashboardComponent_div_148_Template_select_ngModelChange_53_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.statusFilter, $event) || (ctx_r1.statusFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(54, "option", 79);
    \u0275\u0275text(55, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "option");
    \u0275\u0275text(57, "Completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "option");
    \u0275\u0275text(59, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "option");
    \u0275\u0275text(61, "Escalated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "option");
    \u0275\u0275text(63, "Processing");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.dateFilter);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.timeFilter);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.roomFilter);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.guestFilter);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.typeFilter);
    \u0275\u0275advance(15);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.staffFilter);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.statusFilter);
  }
}
function FoOperationsDashboardComponent_tr_172_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 81);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span", 82);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 83);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "button", 84);
    \u0275\u0275listener("click", function FoOperationsDashboardComponent_tr_172_Template_button_click_19_listener() {
      const r_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewRequest(r_r4));
    });
    \u0275\u0275text(20, "View \u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.room);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.guest);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.staff);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusClass(r_r4.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r4.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.eta);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.delayClass(r_r4.delay));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r4.delay);
  }
}
var FoOperationsDashboardComponent = class _FoOperationsDashboardComponent {
  records = [
    {
      id: "H821837",
      room: "205",
      guest: "Steon Ravny",
      type: "Regular Check-in",
      staff: "Staff Assigned",
      status: "Completed",
      eta: "23 min",
      delay: "-2h",
      date: "Today",
      time: "Morning"
    },
    {
      id: "H821823",
      room: "308",
      guest: "Paul Fantor",
      type: "Regular Check-in",
      staff: "John Selan",
      status: "Completed",
      eta: "30 min",
      delay: "0",
      date: "Today",
      time: "Morning"
    },
    {
      id: "H821834",
      room: "101",
      guest: "Elevin Hiraston",
      type: "Group Check-in",
      staff: "John Alam",
      status: "Completed",
      eta: "30 min",
      delay: "0",
      date: "Today",
      time: "Morning"
    },
    {
      id: "H821635",
      room: "402",
      guest: "May Kanch",
      type: "Late Check-out",
      staff: "Janv Sleen",
      status: "Pending",
      eta: "20 min",
      delay: "-13m",
      date: "Today",
      time: "Afternoon"
    },
    {
      id: "H821637",
      room: "205",
      guest: "Steon Sanily",
      type: "Regular Check-in",
      staff: "Staff Assigned",
      status: "Pending",
      eta: "20 min",
      delay: "0",
      date: "Today",
      time: "Afternoon"
    },
    {
      id: "H821638",
      room: "308",
      guest: "May Oridin",
      type: "Express Check-out",
      staff: "John Alam",
      status: "Completed",
      eta: "23 min",
      delay: "-1 min",
      date: "Today",
      time: "Afternoon"
    },
    {
      id: "H821839",
      room: "402",
      guest: "May Inareson",
      type: "Late Check-out",
      staff: "John Selan",
      status: "Escalated",
      eta: "33 min",
      delay: "-13m",
      date: "Today",
      time: "Afternoon"
    },
    {
      id: "H821880",
      room: "101",
      guest: "Steran Ravee",
      type: "Regular Check-in",
      staff: "John Alam",
      status: "Processing",
      eta: "25 min",
      delay: "0",
      date: "Today",
      time: "Afternoon"
    },
    {
      id: "H821781",
      room: "205",
      guest: "Senan Milanner",
      type: "Regular Check-in",
      staff: "Janv Sleen",
      status: "Pending",
      eta: "20 min",
      delay: "0",
      date: "Yesterday",
      time: "Morning"
    },
    {
      id: "H821882",
      room: "308",
      guest: "Chait Lonray",
      type: "General Inquiry",
      staff: "Staff Assigned",
      status: "Completed",
      eta: "25 min",
      delay: "0",
      date: "Yesterday",
      time: "Afternoon"
    },
    {
      id: "H821833",
      room: "402",
      guest: "Sesan Senan",
      type: "Group Check-in",
      staff: "John Alam",
      status: "Completed",
      eta: "25 min",
      delay: "0",
      date: "Yesterday",
      time: "Morning"
    }
  ];
  dateFilter = "";
  timeFilter = "";
  roomFilter = "";
  guestFilter = "";
  typeFilter = "";
  staffFilter = "";
  statusFilter = "";
  filtersVisible = true;
  showModal = false;
  modalTitle = "Details";
  modalHtml = "";
  get liveClock() {
    return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  get filteredRecords() {
    const guest = this.guestFilter.trim().toLowerCase();
    return this.records.filter((r) => {
      if (this.dateFilter && r.date.toLowerCase() !== this.dateFilter.toLowerCase()) {
        return false;
      }
      if (this.timeFilter && r.time.toLowerCase() !== this.timeFilter.toLowerCase()) {
        return false;
      }
      if (this.roomFilter && r.room !== this.roomFilter) {
        return false;
      }
      if (guest && !r.guest.toLowerCase().includes(guest)) {
        return false;
      }
      if (this.typeFilter && r.type.toLowerCase() !== this.typeFilter.toLowerCase()) {
        return false;
      }
      if (this.staffFilter && r.staff.toLowerCase() !== this.staffFilter.toLowerCase()) {
        return false;
      }
      if (this.statusFilter && r.status.toLowerCase() !== this.statusFilter.toLowerCase()) {
        return false;
      }
      return true;
    });
  }
  toggleFilters() {
    this.filtersVisible = !this.filtersVisible;
  }
  statusClass(status) {
    if (status === "Completed") {
      return "delivered";
    }
    if (status === "Pending") {
      return "pending";
    }
    if (status === "Escalated") {
      return "escalated";
    }
    return "processing";
  }
  delayClass(delay) {
    return delay !== "0" ? "delay-bad" : "delay-good";
  }
  viewRequest(record) {
    this.openModal(`Service Request \xB7 ${record.id}`, `Guest: ${record.guest}<br>Room: ${record.room}<br>Request: ${record.type}<br>Assigned staff: ${record.staff}<br>Status: ${record.status}<br>ETA: ${record.eta}<br>Delay: ${record.delay}`);
  }
  quickAction(name) {
    this.openModal(name, `${name} workflow selected. This is a UI prototype; the action form and backend operation will be added after the screen design is approved.`);
  }
  openTeamFocusModal() {
    this.openModal("FO Team", "Front Office team roster and HOD view will open here when connected to staff and task APIs.");
  }
  openModal(title, html) {
    this.modalTitle = title;
    this.modalHtml = html;
    this.showModal = true;
  }
  closeModal() {
    this.showModal = false;
  }
  onModalBackdropClick(event) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
  static \u0275fac = function FoOperationsDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FoOperationsDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FoOperationsDashboardComponent, selectors: [["app-fo-operations-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 272, vars: 8, consts: [[1, "fo-root"], [1, "fo-main"], [1, "fo-overview"], [1, "page-heading"], [1, "live-label"], [1, "clock-muted"], [1, "section-label"], [1, "kpi-metrics-row"], [1, "card", "kpi"], [1, "kpi-top"], [1, "kpi-icon", "kpi-icon-gold"], [1, "kpi-value"], [1, "trend-up"], [1, "kpi-foot"], [1, "card", "kpi", "complete"], [1, "kpi-icon", "kpi-icon-green"], [1, "text-green"], [1, "card", "kpi", "pending"], [1, "kpi-icon", "kpi-icon-orange"], [1, "text-orange"], [1, "card", "kpi", "escalated"], [1, "kpi-icon", "kpi-icon-red"], [1, "text-red"], [1, "kpi-charts-row"], [1, "card", "kpi", "kpi-activities"], [1, "muted-icon"], [1, "activity-layout"], [1, "donut"], [1, "donut-center"], [1, "legend"], [1, "legend-row"], [1, "dot", "dot-blue"], [1, "dot", "dot-teal"], [1, "dot", "dot-gold"], [1, "dot", "dot-coral"], [1, "dot", "dot-purple"], [1, "dot", "dot-amber"], [1, "card", "kpi", "kpi-delayed"], [1, "kpi-value", "kpi-value-sm"], [1, "delayed-list"], [1, "bar-mini"], [2, "height", "70%"], [2, "height", "90%"], [2, "height", "45%"], [2, "height", "60%"], [1, "bar-accent", 2, "height", "100%"], [2, "height", "76%"], [2, "height", "24%"], [2, "height", "40%"], [2, "height", "33%"], [1, "middle-grid"], [1, "card", "report-card"], [1, "card-heading"], ["type", "button", 1, "outline-btn", 3, "click"], ["class", "filters", 4, "ngIf"], [1, "table-scroll"], [4, "ngFor", "ngForOf"], [1, "kpi-foot", "row-count"], [1, "right-column"], [1, "card", "right-card"], [1, "service-list"], [1, "service-item"], [1, "service-icon"], [1, "service-icon", "service-icon-2"], [1, "service-icon", "service-icon-3"], [1, "quick-grid"], ["type", "button", 1, "quick", 3, "click"], [1, "summary-grid"], [1, "focus-head"], ["type", "button", 3, "click"], [1, "focus-list"], [1, "modal", 3, "click"], [1, "modal-box"], [3, "innerHTML"], [1, "modal-actions"], ["type", "button", 1, "secondary-btn", 3, "click"], ["type", "button", 1, "primary-btn", 3, "click"], [1, "filters"], [3, "ngModelChange", "ngModel"], ["value", ""], ["placeholder", "Guest", 3, "ngModelChange", "ngModel"], [1, "req-id"], [1, "status", 3, "ngClass"], [3, "ngClass"], ["type", "button", 1, "view-link", 3, "click"]], template: function FoOperationsDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "section", 2)(3, "div", 3)(4, "div")(5, "h1");
      \u0275\u0275text(6, "Front Office Operations Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Real-time FO data \xB7 Guest service and arrival operations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 4);
      \u0275\u0275text(10, "\u25CF Live Updates ");
      \u0275\u0275elementStart(11, "span", 5);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 6);
      \u0275\u0275text(14, "Real-time FO data");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 7)(16, "div", 8)(17, "div", 9);
      \u0275\u0275text(18, " Total FO Requests ");
      \u0275\u0275elementStart(19, "span", 10);
      \u0275\u0275text(20, "\u22EE");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 11);
      \u0275\u0275text(22, "95 ");
      \u0275\u0275elementStart(23, "span", 12);
      \u0275\u0275text(24, "\u2191");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 13)(26, "span", 12);
      \u0275\u0275text(27, "+10%");
      \u0275\u0275elementEnd();
      \u0275\u0275text(28, " vs. last week");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 14)(30, "div", 9);
      \u0275\u0275text(31, " Completed ");
      \u0275\u0275elementStart(32, "span", 15);
      \u0275\u0275text(33, "\u2713");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 11);
      \u0275\u0275text(35, "88");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "div", 13)(37, "span", 16);
      \u0275\u0275text(38, "93%");
      \u0275\u0275elementEnd();
      \u0275\u0275text(39, " completion");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 17)(41, "div", 9);
      \u0275\u0275text(42, " Pending ");
      \u0275\u0275elementStart(43, "span", 18);
      \u0275\u0275text(44, "!");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "div", 11);
      \u0275\u0275text(46, "5");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "div", 13)(48, "span", 19);
      \u0275\u0275text(49, "5%");
      \u0275\u0275elementEnd();
      \u0275\u0275text(50, " pending");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "div", 20)(52, "div", 9);
      \u0275\u0275text(53, " Escalated ");
      \u0275\u0275elementStart(54, "span", 21);
      \u0275\u0275text(55, "!");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 11);
      \u0275\u0275text(57, "2");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "div", 13)(59, "span", 22);
      \u0275\u0275text(60, "2%");
      \u0275\u0275elementEnd();
      \u0275\u0275text(61, " escalated");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(62, "div", 23)(63, "div", 24)(64, "div", 9);
      \u0275\u0275text(65, " Front Office Activities (24 Hours) ");
      \u0275\u0275elementStart(66, "span", 25);
      \u0275\u0275text(67, "\u22EE");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "div", 26)(69, "div", 27)(70, "div", 28);
      \u0275\u0275text(71, "Activities");
      \u0275\u0275elementStart(72, "b");
      \u0275\u0275text(73, "100%");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(74, "div", 29)(75, "div", 30);
      \u0275\u0275element(76, "i", 31);
      \u0275\u0275text(77, "Regular Check-in ");
      \u0275\u0275elementStart(78, "b");
      \u0275\u0275text(79, "40%");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "div", 30);
      \u0275\u0275element(81, "i", 32);
      \u0275\u0275text(82, "Group Check-in ");
      \u0275\u0275elementStart(83, "b");
      \u0275\u0275text(84, "15%");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(85, "div", 30);
      \u0275\u0275element(86, "i", 33);
      \u0275\u0275text(87, "Express Check-out ");
      \u0275\u0275elementStart(88, "b");
      \u0275\u0275text(89, "10%");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "div", 30);
      \u0275\u0275element(91, "i", 34);
      \u0275\u0275text(92, "Late Check-out Request ");
      \u0275\u0275elementStart(93, "b");
      \u0275\u0275text(94, "10%");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "div", 30);
      \u0275\u0275element(96, "i", 35);
      \u0275\u0275text(97, "Mobile Key Activation ");
      \u0275\u0275elementStart(98, "b");
      \u0275\u0275text(99, "10%");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(100, "div", 30);
      \u0275\u0275element(101, "i", 36);
      \u0275\u0275text(102, "General Inquiry ");
      \u0275\u0275elementStart(103, "b");
      \u0275\u0275text(104, "15%");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(105, "div", 37)(106, "div", 9);
      \u0275\u0275text(107, " Delayed Arrivals ");
      \u0275\u0275elementStart(108, "span", 25);
      \u0275\u0275text(109, "\u22EE");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(110, "div", 38);
      \u0275\u0275text(111, "9 requests");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "div", 39)(113, "div");
      \u0275\u0275element(114, "i", 31);
      \u0275\u0275text(115, "Regular Check-in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "div");
      \u0275\u0275element(117, "i", 32);
      \u0275\u0275text(118, "Group Check-in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(119, "div");
      \u0275\u0275element(120, "i", 33);
      \u0275\u0275text(121, "Express Check-out");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "div");
      \u0275\u0275element(123, "i", 34);
      \u0275\u0275text(124, "Late Check-out Request");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(125, "div");
      \u0275\u0275element(126, "i", 35);
      \u0275\u0275text(127, "Mobile Key Activation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(128, "div");
      \u0275\u0275element(129, "i", 36);
      \u0275\u0275text(130, "General Inquiry");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(131, "div", 40);
      \u0275\u0275element(132, "i", 41)(133, "i", 42)(134, "i", 43)(135, "i", 44)(136, "i", 45)(137, "i", 46)(138, "i", 47)(139, "i", 48)(140, "i", 49);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(141, "div", 50)(142, "div", 51)(143, "div", 52)(144, "h2");
      \u0275\u0275text(145, "Detailed FO Service Report");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(146, "button", 53);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_146_listener() {
        return ctx.toggleFilters();
      });
      \u0275\u0275text(147, "\u2637 \xA0Filter");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(148, FoOperationsDashboardComponent_div_148_Template, 64, 7, "div", 54);
      \u0275\u0275elementStart(149, "div", 55)(150, "table")(151, "thead")(152, "tr")(153, "th");
      \u0275\u0275text(154, "Request ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(155, "th");
      \u0275\u0275text(156, "Room");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "th");
      \u0275\u0275text(158, "Guest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(159, "th");
      \u0275\u0275text(160, "Request Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(161, "th");
      \u0275\u0275text(162, "Staff Assigned");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(163, "th");
      \u0275\u0275text(164, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(165, "th");
      \u0275\u0275text(166, "ETA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(167, "th");
      \u0275\u0275text(168, "Delay");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(169, "th");
      \u0275\u0275text(170, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(171, "tbody");
      \u0275\u0275template(172, FoOperationsDashboardComponent_tr_172_Template, 21, 10, "tr", 56);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(173, "div", 57);
      \u0275\u0275text(174);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(175, "div", 58)(176, "div", 59)(177, "h3");
      \u0275\u0275text(178, "Key Services Overview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(179, "div", 60)(180, "div", 61)(181, "div", 62);
      \u0275\u0275text(182, "\u25A3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(183, "span");
      \u0275\u0275text(184, "Mobile Keys");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(185, "b");
      \u0275\u0275text(186, "12");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(187, "div", 61)(188, "div", 63);
      \u0275\u0275text(189, "\u21E5");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(190, "span");
      \u0275\u0275text(191, "App Check-outs");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(192, "b");
      \u0275\u0275text(193, "8");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(194, "div", 61)(195, "div", 64);
      \u0275\u0275text(196, "\u25A4");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(197, "span");
      \u0275\u0275text(198, "Late Check-out Payments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(199, "b");
      \u0275\u0275text(200, "1");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(201, "div", 59)(202, "h3");
      \u0275\u0275text(203, "Quick Action Modules");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(204, "div", 65)(205, "button", 66);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_205_listener() {
        return ctx.quickAction("New Reservation");
      });
      \u0275\u0275text(206, " New Reservation ");
      \u0275\u0275elementStart(207, "span");
      \u0275\u0275text(208, "\uFF0B");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(209, "button", 66);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_209_listener() {
        return ctx.quickAction("Process Check-In");
      });
      \u0275\u0275text(210, " Process Check-In ");
      \u0275\u0275elementStart(211, "span");
      \u0275\u0275text(212, "\u2659");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(213, "button", 66);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_213_listener() {
        return ctx.quickAction("Assign Room");
      });
      \u0275\u0275text(214, " Assign Room ");
      \u0275\u0275elementStart(215, "span");
      \u0275\u0275text(216, "\u2667");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(217, "button", 66);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_217_listener() {
        return ctx.quickAction("Group Check-in");
      });
      \u0275\u0275text(218, " Group Check-in ");
      \u0275\u0275elementStart(219, "span");
      \u0275\u0275text(220, "\u25A4");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(221, "button", 66);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_221_listener() {
        return ctx.quickAction("Issue Mobile Key");
      });
      \u0275\u0275text(222, " Issue Mobile Key ");
      \u0275\u0275elementStart(223, "span");
      \u0275\u0275text(224, "\u25A3");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(225, "button", 66);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_225_listener() {
        return ctx.quickAction("Create Invoice");
      });
      \u0275\u0275text(226, " Create Invoice ");
      \u0275\u0275elementStart(227, "span");
      \u0275\u0275text(228, "\u25A4");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(229, "div", 59)(230, "h3");
      \u0275\u0275text(231, "Front Office Escalation Summary");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(232, "div", 67)(233, "div");
      \u0275\u0275text(234, "Open");
      \u0275\u0275elementStart(235, "b", 22);
      \u0275\u0275text(236, "2");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(237, "div");
      \u0275\u0275text(238, "In Progress");
      \u0275\u0275elementStart(239, "b");
      \u0275\u0275text(240, "3");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(241, "div");
      \u0275\u0275text(242, "Resolved");
      \u0275\u0275elementStart(243, "b", 16);
      \u0275\u0275text(244, "8");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(245, "div");
      \u0275\u0275text(246, "Avg Delay");
      \u0275\u0275elementStart(247, "b");
      \u0275\u0275text(248, "32 min");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(249, "div", 59)(250, "div", 68)(251, "h3");
      \u0275\u0275text(252, "Team Focus Areas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(253, "button", 69);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_253_listener() {
        return ctx.openTeamFocusModal();
      });
      \u0275\u0275text(254, "HOD View");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(255, "div", 70)(256, "div");
      \u0275\u0275text(257, "Reduce FO Escalations by 15%");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(258, "div");
      \u0275\u0275text(259, "Monitor Late Arrival check-ins");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(260, "div");
      \u0275\u0275text(261, "Review Group Check-in process");
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(262, "div", 71);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_div_click_262_listener($event) {
        return ctx.onModalBackdropClick($event);
      });
      \u0275\u0275elementStart(263, "div", 72)(264, "h3");
      \u0275\u0275text(265);
      \u0275\u0275elementEnd();
      \u0275\u0275element(266, "p", 73);
      \u0275\u0275elementStart(267, "div", 74)(268, "button", 75);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_268_listener() {
        return ctx.closeModal();
      });
      \u0275\u0275text(269, "Close");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(270, "button", 76);
      \u0275\u0275listener("click", function FoOperationsDashboardComponent_Template_button_click_270_listener() {
        return ctx.closeModal();
      });
      \u0275\u0275text(271, "OK");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate1("", ctx.liveClock, "\u3000\u27F3");
      \u0275\u0275advance(136);
      \u0275\u0275property("ngIf", ctx.filtersVisible);
      \u0275\u0275advance(24);
      \u0275\u0275property("ngForOf", ctx.filteredRecords);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Showing ", ctx.filteredRecords.length, " service requests");
      \u0275\u0275advance(88);
      \u0275\u0275classProp("show", ctx.showModal);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.modalTitle);
      \u0275\u0275advance();
      \u0275\u0275property("innerHTML", ctx.modalHtml, \u0275\u0275sanitizeHtml);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n}\n.fo-root[_ngcontent-%COMP%] {\n  --maroon: #735b60;\n  --burgundy: #850024;\n  --gold: #e4a400;\n  --ink: #263746;\n  --muted: #788896;\n  --line: #e2e7ea;\n  --bg: transparent;\n  --green: #218a62;\n  --orange: #d88b19;\n  --red: #b32631;\n  color: var(--ink);\n  font:\n    14px Arial,\n    Helvetica,\n    sans-serif;\n  width: 100%;\n  max-width: 100%;\n  box-sizing: border-box;\n}\n.fo-root[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \n.fo-root[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.fo-root[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  font: inherit;\n}\n.fo-main[_ngcontent-%COMP%] {\n  min-width: 0;\n  width: 100%;\n  max-width: 100%;\n  padding: 0;\n  margin: 0;\n  box-sizing: border-box;\n}\n.fo-overview[_ngcontent-%COMP%] {\n  display: block;\n}\n.page-heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 12px;\n  margin-bottom: 15px;\n  flex-wrap: wrap;\n}\n.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 19px;\n  color: #173a5b;\n  margin: 0 0 5px;\n}\n.page-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--muted);\n  margin: 0;\n}\n.live-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--green);\n  white-space: nowrap;\n  padding-top: 7px;\n}\n.clock-muted[_ngcontent-%COMP%] {\n  color: #788896;\n}\n.section-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  margin: 0 0 9px;\n  color: #334657;\n}\n.kpi-metrics-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 12px;\n  width: 100%;\n}\n.kpi-charts-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 15px;\n  width: 100%;\n}\n.card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid var(--line);\n  border-radius: 9px;\n  padding: 13px;\n  min-width: 0;\n  box-shadow: 0 1px 2px rgba(16, 43, 59, 0.031372549);\n}\n.kpi[_ngcontent-%COMP%] {\n  min-height: 117px;\n  position: relative;\n}\n.kpi-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #394d5e;\n}\n.kpi-icon[_ngcontent-%COMP%] {\n  height: 27px;\n  width: 27px;\n  border-radius: 8px;\n  display: grid;\n  place-items: center;\n  font-size: 15px;\n}\n.kpi-icon-gold[_ngcontent-%COMP%] {\n  background: #fff4d8;\n  color: #9b6a00;\n}\n.kpi-icon-green[_ngcontent-%COMP%] {\n  background: #d9f1e3;\n  color: #218a62;\n}\n.kpi-icon-orange[_ngcontent-%COMP%] {\n  background: #ffe9c9;\n  color: #c17a0b;\n}\n.kpi-icon-red[_ngcontent-%COMP%] {\n  background: #f9dfe1;\n  color: #b32631;\n}\n.kpi-value[_ngcontent-%COMP%] {\n  font-size: 27px;\n  font-weight: 700;\n  color: #263746;\n  margin: 8px 0 4px;\n}\n.kpi-value-sm[_ngcontent-%COMP%] {\n  font-size: 23px;\n}\n.kpi-foot[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--muted);\n}\n.row-count[_ngcontent-%COMP%] {\n  padding-top: 9px;\n}\n.trend-up[_ngcontent-%COMP%] {\n  color: var(--green);\n  font-weight: bold;\n  margin-left: 5px;\n}\n.text-green[_ngcontent-%COMP%] {\n  color: var(--green);\n}\n.text-orange[_ngcontent-%COMP%] {\n  color: #bd7816;\n}\n.text-red[_ngcontent-%COMP%] {\n  color: var(--red);\n}\n.muted-icon[_ngcontent-%COMP%] {\n  color: #788896;\n}\n.kpi.complete[_ngcontent-%COMP%] {\n  background: #f0faf5;\n  border-color: #c5e6d5;\n}\n.kpi.pending[_ngcontent-%COMP%] {\n  background: #fff8ed;\n  border-color: #f0d8b3;\n}\n.kpi.escalated[_ngcontent-%COMP%] {\n  background: #fff0f0;\n  border-color: #edc4c7;\n}\n.activity-layout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: 8px;\n  flex-wrap: wrap;\n}\n.donut[_ngcontent-%COMP%] {\n  height: 100px;\n  width: 100px;\n  border-radius: 50%;\n  background:\n    conic-gradient(\n      #397fc5 0 40%,\n      #299a69 40% 55%,\n      #e4a400 55% 65%,\n      #e45138 65% 75%,\n      #b94f8d 75% 85%,\n      #d88b19 85% 100%);\n  display: grid;\n  place-items: center;\n  position: relative;\n  flex-shrink: 0;\n}\n.donut[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  background: #fff;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n}\n.donut-center[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  text-align: center;\n  font-size: 9px;\n  color: #657789;\n}\n.donut-center[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 16px;\n  color: #263746;\n  margin-top: 3px;\n}\n.legend[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 7px;\n  font-size: 10px;\n  color: #536779;\n}\n.legend-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  white-space: normal;\n}\n.dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  display: inline-block;\n  flex-shrink: 0;\n}\n.dot-blue[_ngcontent-%COMP%] {\n  background: #397fc5;\n}\n.dot-teal[_ngcontent-%COMP%] {\n  background: #299a69;\n}\n.dot-gold[_ngcontent-%COMP%] {\n  background: #e4a400;\n}\n.dot-coral[_ngcontent-%COMP%] {\n  background: #e45138;\n}\n.dot-purple[_ngcontent-%COMP%] {\n  background: #b94f8d;\n}\n.dot-amber[_ngcontent-%COMP%] {\n  background: #d88b19;\n}\n.delayed-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 7px;\n  margin-top: 9px;\n  font-size: 10px;\n  color: #536779;\n}\n.delayed-list[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.bar-mini[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  align-items: end;\n  height: 24px;\n  margin-top: 10px;\n}\n.bar-mini[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  flex: 1;\n  background: #cbd4dc;\n  border-radius: 2px 2px 0 0;\n}\n.bar-mini[_ngcontent-%COMP%]   .bar-accent[_ngcontent-%COMP%] {\n  background: #e4a400;\n}\n.middle-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);\n  gap: 12px;\n  width: 100%;\n  align-items: start;\n}\n.card-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 11px;\n}\n.card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #263746;\n  margin: 0;\n}\n.outline-btn[_ngcontent-%COMP%] {\n  border: 1px solid #dce3e8;\n  background: #fff;\n  color: #4d6070;\n  border-radius: 6px;\n  padding: 7px 10px;\n  font-size: 11px;\n  cursor: pointer;\n}\n.filters[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));\n  gap: 7px;\n  margin-bottom: 10px;\n}\n.filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  border: 1px solid #dce3e8;\n  background: #fff;\n  border-radius: 6px;\n  padding: 8px 7px;\n  font-size: 10px;\n  color: #4a5e70;\n}\n.table-scroll[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow: visible;\n}\ntable[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  width: 100%;\n  font-size: 10px;\n  table-layout: fixed;\n}\nth[_ngcontent-%COMP%] {\n  background: #f0f3f5;\n  color: #3c4f60;\n  text-align: left;\n  padding: 8px 5px;\n  white-space: normal;\n  word-break: break-word;\n  font-weight: 700;\n  font-size: 9px;\n}\ntd[_ngcontent-%COMP%] {\n  padding: 8px 5px;\n  border-bottom: 1px solid #e9edef;\n  color: #4d5e6c;\n  white-space: normal;\n  word-break: break-word;\n  font-size: 9px;\n}\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #fcf9fa;\n}\n.req-id[_ngcontent-%COMP%] {\n  color: #174e79;\n  font-weight: 700;\n}\n.status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  border-radius: 6px;\n  padding: 5px 8px;\n  font-size: 9px;\n  background: #e5f4eb;\n  color: #218a62;\n}\n.status[_ngcontent-%COMP%]::before {\n  content: "";\n  height: 7px;\n  width: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.status.pending[_ngcontent-%COMP%] {\n  background: #fff0d9;\n  color: #bb7813;\n}\n.status.escalated[_ngcontent-%COMP%] {\n  background: #fde8e9;\n  color: #b32631;\n}\n.status.processing[_ngcontent-%COMP%] {\n  background: #e8f1fb;\n  color: #1769aa;\n}\n.status.delivered[_ngcontent-%COMP%] {\n  background: #e5f4eb;\n  color: #218a62;\n}\n.delay-bad[_ngcontent-%COMP%] {\n  color: #b32631;\n  font-weight: 700;\n}\n.delay-good[_ngcontent-%COMP%] {\n  color: #218a62;\n}\n.view-link[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: #850024;\n  cursor: pointer;\n  font-size: 10px;\n}\n.right-column[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 12px;\n  align-content: start;\n  min-width: 0;\n}\n.right-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #263746;\n  margin: 0 0 11px;\n}\n.service-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n}\n.service-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n.service-icon[_ngcontent-%COMP%] {\n  height: 34px;\n  width: 34px;\n  border-radius: 8px;\n  background: #fff3dc;\n  color: #850024;\n  display: grid;\n  place-items: center;\n  font-size: 16px;\n}\n.service-icon-2[_ngcontent-%COMP%] {\n  background: #e5f5ed;\n  color: #218a62;\n}\n.service-icon-3[_ngcontent-%COMP%] {\n  background: #fff0df;\n  color: #bd7816;\n}\n.service-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #536779;\n  flex: 1;\n}\n.service-item[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #263746;\n}\n.quick-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 7px;\n}\n.quick[_ngcontent-%COMP%] {\n  min-height: 51px;\n  border: 1px solid #eadfe2;\n  border-radius: 7px;\n  background: #faf6f7;\n  color: #263746;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 5px;\n  padding: 8px;\n  font-size: 10px;\n  text-align: left;\n  cursor: pointer;\n}\n.quick[_ngcontent-%COMP%]:hover {\n  background: #f5e9ec;\n  border-color: #d8b9c2;\n}\n.quick[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  font-size: 16px;\n  color: #850024;\n}\n.summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n.summary-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #536779;\n}\n.summary-grid[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  display: block;\n  color: #263746;\n  font-size: 21px;\n  margin-top: 3px;\n}\n.focus-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 10px;\n  font-size: 11px;\n  color: #536779;\n  line-height: 1.4;\n}\n.focus-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n.focus-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.focus-head[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: #850024;\n  font-size: 10px;\n  cursor: pointer;\n}\n.page-module[_ngcontent-%COMP%] {\n  display: none;\n}\n.page-module.active[_ngcontent-%COMP%] {\n  display: block;\n}\n.module-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid var(--line);\n  border-radius: 9px;\n  padding: 16px;\n}\n.module-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  font-size: 16px;\n  color: #263746;\n}\n.module-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n.module-toolbar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.module-toolbar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  border: 1px solid #dce3e8;\n  border-radius: 6px;\n  padding: 9px 10px;\n  background: #fff;\n  font-size: 11px;\n}\n.modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(23, 43, 58, 0.5333333333);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  z-index: 30;\n  padding: 18px;\n}\n.modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.modal-box[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 10px;\n  padding: 20px;\n  width: min(470px, 100%);\n  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);\n}\n.modal-box[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  color: #263746;\n}\n.modal-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  line-height: 1.6;\n  color: #5b6d7c;\n}\n.modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 16px;\n}\n.primary-btn[_ngcontent-%COMP%] {\n  border: 0;\n  background: var(--burgundy);\n  color: #fff;\n  border-radius: 6px;\n  padding: 9px 14px;\n  cursor: pointer;\n}\n.secondary-btn[_ngcontent-%COMP%] {\n  border: 1px solid var(--line);\n  background: #fff;\n  color: #4d6070;\n  border-radius: 6px;\n  padding: 9px 14px;\n  cursor: pointer;\n}\n@media (max-width: 1200px) {\n  .kpi-metrics-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .kpi-charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .middle-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 850px) {\n  .fo-main[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .kpi-metrics-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .kpi-charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .filters[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .right-column[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 480px) {\n  .kpi-metrics-row[_ngcontent-%COMP%], \n   .kpi-charts-row[_ngcontent-%COMP%] {\n    gap: 7px;\n  }\n  .kpi[_ngcontent-%COMP%] {\n    padding: 10px;\n  }\n  .kpi-value[_ngcontent-%COMP%] {\n    font-size: 23px;\n  }\n  .activity-layout[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .donut[_ngcontent-%COMP%] {\n    height: 100px;\n    width: 100px;\n  }\n  .donut[_ngcontent-%COMP%]::after {\n    height: 55px;\n    width: 55px;\n  }\n  .legend[_ngcontent-%COMP%] {\n    font-size: 9px;\n  }\n  .filters[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .page-heading[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=fo-operations-dashboard.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FoOperationsDashboardComponent, { className: "FoOperationsDashboardComponent", filePath: "src\\app\\fo-dashboard\\fo-operations-dashboard\\fo-operations-dashboard.component.ts", lineNumber: 25 });
})();

// src/app/fo-dashboard/fo-dashboard.component.ts
var FoDashboardComponent = class _FoDashboardComponent {
  static \u0275fac = function FoDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FoDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FoDashboardComponent, selectors: [["app-fo-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 0, consts: [[1, "main"], [1, "centered-container", "fo-dashboard-shell"]], template: function FoDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-fo-operations-dashboard");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [CommonModule, AlertsComponent, FoOperationsDashboardComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.main[_ngcontent-%COMP%] {\n  margin-left: 19%;\n  width: 81%;\n  max-width: 81%;\n  box-sizing: border-box;\n  min-height: 100vh;\n  overflow-x: hidden;\n}\n.fo-dashboard-shell[_ngcontent-%COMP%] {\n  background-color: #f0f3f5;\n  min-height: calc(100vh - 80px);\n  width: 100%;\n  max-width: 100%;\n  margin: 0;\n  padding: 20px 22px 28px;\n  box-shadow: none;\n  border-radius: 10px;\n  margin-top: 1%;\n  box-sizing: border-box;\n  overflow-x: hidden;\n}\n@media (max-width: 992px) {\n  .main[_ngcontent-%COMP%] {\n    margin-left: 0;\n    width: 100%;\n    max-width: 100%;\n  }\n  .fo-dashboard-shell[_ngcontent-%COMP%] {\n    width: 100%;\n    margin-top: 0;\n    border-radius: 0;\n    padding: 16px 12px 24px;\n  }\n}\n/*# sourceMappingURL=fo-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FoDashboardComponent, { className: "FoDashboardComponent", filePath: "src\\app\\fo-dashboard\\fo-dashboard.component.ts", lineNumber: 13 });
})();

// src/app/hk-dashboard/hk-dashboard.service.ts
var HK_TASK_GETALL_STATUSES = [
  "ASAP",
  "Assigned",
  "Acknowledged",
  "Scheduled",
  "Processing",
  "Escalated",
  "Completed",
  "Delivered",
  "Cancelled",
  "Rejected"
];
var HkDashboardService = class _HkDashboardService {
  overviewService;
  serviceDetailService;
  taskManagementService;
  constructor(overviewService, serviceDetailService, taskManagementService) {
    this.overviewService = overviewService;
    this.serviceDetailService = serviceDetailService;
    this.taskManagementService = taskManagementService;
  }
  /** Tasks for HK board: member tasks filtered by services/getall (excl. F&B / FO). */
  fetchHousekeepingTasks() {
    return this.fetchHousekeepingBoardData().pipe(map((data) => data.tasks));
  }
  fetchHousekeepingBoardData() {
    const memberId = this.overviewService.getMemberId();
    return forkJoin({
      services: this.fetchMemberServices(memberId),
      tasksResp: this.overviewService.fetchAllTasks(),
      staff: this.fetchMemberStaff(memberId)
    }).pipe(map(({ services, tasksResp, staff }) => {
      const allTasks = tasksResp?.success === 1 || tasksResp?.success === true ? tasksResp.result?.data || [] : [];
      const allowedServices = this.filterHousekeepingServices(services);
      const tasks = this.filterTasksByAllowedServices(allTasks, allowedServices);
      const staffForBoard = this.filterStaffForHousekeeping(staff, allowedServices);
      return { tasks, services: allowedServices, staff: staffForBoard };
    }), catchError(() => of({ tasks: [], services: [], staff: [] })));
  }
  fetchMemberStaff(memberId) {
    if (!memberId) {
      return of([]);
    }
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        },
        pagination: true,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    return this.taskManagementService.getAllStaves(payload).pipe(map((resp) => {
      if (!(resp?.success === 1 || resp?.success === true)) {
        return [];
      }
      return resp.result?.data || [];
    }), catchError(() => of([])));
  }
  /** Staff whose hierarchy department matches HK service departments (e.g. Service). */
  filterStaffForHousekeeping(staff, allowedServices) {
    const departments = this.departmentsFromServices(allowedServices);
    if (!departments.size) {
      departments.add("Service");
    }
    return (staff || []).filter((member) => departments.has(this.resolveStaffMemberDepartment(member)));
  }
  departmentsFromServices(services) {
    const departments = /* @__PURE__ */ new Set();
    for (const service of this.filterHousekeepingServices(services)) {
      const dept = String(service?.department ?? "").trim();
      if (dept) {
        departments.add(dept);
      }
    }
    return departments;
  }
  resolveStaffMemberDepartment(staff) {
    const fromHierarchy = staff?.hierarchy?.[0]?.department;
    if (fromHierarchy) {
      return String(fromHierarchy).trim();
    }
    return String(staff?.higher_level_hierarchy?.[0]?.department ?? "").trim();
  }
  distinctStaffDisplayNames(staff) {
    const names2 = /* @__PURE__ */ new Set();
    for (const member of staff || []) {
      const name = String(member?.full_name ?? "").trim();
      if (name) {
        names2.add(name);
      }
    }
    return [...names2].sort((a, b) => a.localeCompare(b));
  }
  fetchMemberServices(memberId) {
    if (!memberId) {
      return of([]);
    }
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        }
      }
    };
    return this.serviceDetailService.getAllServices(payload).pipe(map((resp) => {
      if (!(resp?.success === 1 || resp?.success === true)) {
        return [];
      }
      return resp.result?.data || [];
    }), catchError(() => of([])));
  }
  filterHousekeepingServices(services) {
    return (services || []).filter((service) => !this.isExcludedServiceRecord(service));
  }
  /** Service names from member services/getall (excl. Menu Ordering, Checkout, Late checkout). */
  distinctServiceNames(services) {
    const names2 = /* @__PURE__ */ new Set();
    for (const service of this.filterHousekeepingServices(services)) {
      const name = this.resolveServiceName(service);
      if (name) {
        names2.add(name);
      }
    }
    return [...names2].sort((a, b) => a.localeCompare(b));
  }
  /** @deprecated Use distinctServiceNames — departments are often identical (e.g. all "Service"). */
  distinctServiceCategories(services) {
    return this.distinctServiceNames(services);
  }
  filterTasksByAllowedServices(tasks, allowedServices) {
    const list = tasks || [];
    if (!allowedServices.length) {
      return list.filter((task) => this.isHousekeepingTask(task));
    }
    const allowedIds = new Set(allowedServices.map((s) => Number(s?.id)).filter((id) => Number.isFinite(id) && id > 0));
    const allowedKeys = new Set(allowedServices.map((s) => this.serviceMatchKey(s)));
    return list.filter((task) => {
      if (this.isExcludedTaskService(task)) {
        return false;
      }
      const serviceId = Number(task?.service?.service_id);
      if (Number.isFinite(serviceId) && serviceId > 0 && allowedIds.has(serviceId)) {
        return true;
      }
      return allowedKeys.has(this.taskServiceMatchKey(task));
    });
  }
  isExcludedServiceRecord(service) {
    return this.isExcludedServiceLabel(service?.belongs_to) || this.isExcludedServiceLabel(service?.name) || this.isExcludedServiceLabel(service?.service_name);
  }
  isExcludedTaskService(task) {
    return this.isExcludedServiceLabel(task?.service?.belongs_to) || this.isExcludedServiceLabel(task?.service?.service_name);
  }
  isExcludedServiceLabel(value) {
    const normalized = String(value ?? "").trim().toLowerCase().replace(/\s+/g, "");
    if (!normalized) {
      return false;
    }
    if (normalized === "menuordering" || normalized.includes("menuordering")) {
      return true;
    }
    if (normalized === "checkout") {
      return true;
    }
    return normalized === "latecheckout" || normalized.includes("latecheckout");
  }
  serviceMatchKey(service) {
    const belongs = String(service?.belongs_to ?? "").trim().toLowerCase();
    const name = String(service?.name ?? service?.service_name ?? "").trim().toLowerCase();
    return `${belongs}::${name}`;
  }
  taskServiceMatchKey(task) {
    const belongs = String(task?.service?.belongs_to ?? "").trim().toLowerCase();
    const name = String(task?.service?.service_name ?? "").trim().toLowerCase();
    return `${belongs}::${name}`;
  }
  mapTasks(apiTasks, allowedServices = []) {
    return [...apiTasks || []].sort((a, b) => this.taskSortTime(b) - this.taskSortTime(a)).map((task) => this.toHkTask(task, allowedServices));
  }
  buildPerformanceCounts(tasks) {
    const list = tasks || [];
    let completed = 0;
    let processing = 0;
    let escalated = 0;
    let awaiting = 0;
    for (const task of list) {
      if (this.hasStatus(task, "Cancelled", "Rejected")) {
        continue;
      }
      if (this.hasStatus(task, "Completed", "Delivered")) {
        completed++;
      } else if (this.hasStatus(task, "Escalated")) {
        escalated++;
      } else if (this.hasStatus(task, "Processing")) {
        processing++;
      } else {
        awaiting++;
      }
    }
    const total = completed + processing + escalated + awaiting;
    const delayed = list.filter((t) => this.isDelayedTask(t)).length;
    return {
      total,
      completed,
      completedPct: total ? Math.round(completed / total * 100) : 0,
      processing,
      escalated,
      awaiting,
      delayed
    };
  }
  buildCategoryOverview(services, tasks) {
    const serviceNames = this.distinctServiceNames(services);
    if (!serviceNames.length) {
      return [];
    }
    const today = this.filterTodayTasks(tasks);
    const counts = /* @__PURE__ */ new Map();
    for (const label of serviceNames) {
      counts.set(label, 0);
    }
    for (const task of today) {
      const name = this.resolveTaskServiceName(task, services);
      if (counts.has(name)) {
        counts.set(name, (counts.get(name) ?? 0) + 1);
      }
    }
    const max = Math.max(...[...counts.values()], 1);
    const barClasses = ["", "barrow-gold", "barrow-blue"];
    return serviceNames.map((label, index2) => {
      const count = counts.get(label) ?? 0;
      return {
        label,
        count,
        widthPct: Math.round(count / max * 100),
        barClass: barClasses[index2 % barClasses.length]
      };
    });
  }
  buildEscalationSummary(tasks) {
    const escalated = (tasks || []).filter((t) => this.hasStatus(t, "Escalated"));
    let level1 = 0;
    let level2 = 0;
    let level3 = 0;
    const resolutionMinutes = [];
    for (const task of escalated) {
      const depth = this.escalationDepth(task);
      if (depth >= 3) {
        level3++;
      } else if (depth === 2) {
        level2++;
      } else {
        level1++;
      }
    }
    for (const task of tasks || []) {
      if (!this.hasStatus(task, "Completed", "Delivered")) {
        continue;
      }
      if (this.escalationDepth(task) > 0) {
        const actual = Number(task?.actual_time_to_close_the_task ?? 0);
        if (Number.isFinite(actual) && actual > 0) {
          resolutionMinutes.push(actual);
        }
      }
    }
    const avg = resolutionMinutes.length > 0 ? Math.round(resolutionMinutes.reduce((s, n) => s + n, 0) / resolutionMinutes.length) : null;
    return {
      level1,
      level2,
      level3,
      avgResolutionMin: avg != null ? `${avg} min` : "\u2014"
    };
  }
  distinctStaffNames(tasks) {
    const names2 = /* @__PURE__ */ new Set();
    for (const task of tasks || []) {
      const name = String(task?.assigned_staff_name ?? "").trim();
      if (name) {
        names2.add(name);
      }
    }
    return [...names2].sort((a, b) => a.localeCompare(b));
  }
  filterTodayTasks(tasks) {
    return (tasks || []).filter((task) => this.isTaskOnToday(task));
  }
  /** Status dropdown: canonical API labels, plus any extra values present in the payload. */
  buildStatusFilterOptions(tasks) {
    const present = /* @__PURE__ */ new Set();
    for (const task of tasks || []) {
      const s = String(task?.status ?? "").trim();
      if (s) {
        present.add(s);
      }
    }
    const ordered = [];
    for (const s of HK_TASK_GETALL_STATUSES) {
      if (present.size === 0 || present.has(s)) {
        ordered.push(s);
      }
    }
    for (const s of present) {
      if (!ordered.includes(s)) {
        ordered.push(s);
      }
    }
    return ordered.map((value) => ({ value, label: value }));
  }
  matchesStatusFilter(task, filter) {
    const f = filter.trim();
    if (!f) {
      return true;
    }
    return task.apiStatus === f;
  }
  statusPillClassForApi(apiStatus) {
    const s = String(apiStatus ?? "").trim();
    if (s === "Completed" || s === "Delivered") {
      return "";
    }
    if (s === "ASAP" || s === "Assigned" || s === "Acknowledged" || s === "Scheduled") {
      return "pending";
    }
    if (s === "Escalated") {
      return "escalated";
    }
    if (s === "Processing") {
      return "processing";
    }
    if (s === "Cancelled" || s === "Rejected") {
      return "cancelled";
    }
    return "";
  }
  hasStatus(task, ...statuses) {
    const current = String(task?.status ?? "").trim().toLowerCase();
    return statuses.some((s) => s.toLowerCase() === current);
  }
  isHousekeepingTask(task) {
    if (this.isMenuOrderingTask(task) || this.isFrontOfficeTask(task)) {
      return false;
    }
    return true;
  }
  isDelayedTask(task) {
    if (this.hasStatus(task, "Cancelled", "Rejected")) {
      return false;
    }
    const value = task?.timely_delivered;
    if (value === false) {
      return true;
    }
    if (typeof value === "string") {
      return value.trim().toLowerCase() === "false";
    }
    if (value === 0) {
      return true;
    }
    const target = Number(task?.service?.time_bound_value ?? 0);
    const actual = Number(task?.actual_time_to_close_the_task ?? 0);
    if (target > 0 && actual > target) {
      return true;
    }
    return false;
  }
  toHkTask(task, allowedServices = []) {
    const apiStatus = String(task?.status ?? "").trim();
    const target = Number(task?.service?.time_bound_value ?? 0) || 0;
    const actual = Number(task?.actual_time_to_close_the_task ?? 0) || 0;
    const cat = this.resolveTaskCategory(task, allowedServices);
    const serviceName = this.resolveTaskServiceName(task, allowedServices);
    return {
      id: `HK-${task?.id ?? task?._id ?? ""}`,
      apiStatus,
      room: String(task?.room_no ?? "\u2014"),
      guest: String(task?.guest_name ?? "\u2014"),
      cat,
      service: serviceName,
      time: this.formatRequestTime(task),
      staff: String(task?.assigned_staff_name ?? "").trim() || "\u2014",
      response: this.formatResponseTime(task),
      status: apiStatus,
      eta: this.formatEtaDelay(task, target, actual),
      level: this.formatEscalationLevel(task),
      target,
      actual,
      reason: this.escalationReason(task),
      source: task
    };
  }
  resolveServiceName(service) {
    return String(service?.name ?? service?.service_name ?? "").trim();
  }
  resolveTaskServiceName(task, allowedServices = []) {
    const serviceId = Number(task?.service?.service_id);
    if (Number.isFinite(serviceId) && serviceId > 0) {
      const match = (allowedServices || []).find((s) => Number(s?.id) === serviceId);
      if (match) {
        return this.resolveServiceName(match);
      }
    }
    const key = this.taskServiceMatchKey(task);
    const byKey = (allowedServices || []).find((s) => this.serviceMatchKey(s) === key);
    if (byKey) {
      return this.resolveServiceName(byKey);
    }
    return String(task?.service?.service_name ?? task?.service?.name ?? "").trim();
  }
  resolveServiceCategory(service) {
    const dept = String(service?.department ?? service?.category ?? "").trim();
    return dept || "General";
  }
  resolveTaskCategory(task, allowedServices = []) {
    const serviceId = Number(task?.service?.service_id);
    if (Number.isFinite(serviceId) && serviceId > 0) {
      const match = (allowedServices || []).find((s) => Number(s?.id) === serviceId);
      if (match) {
        return this.resolveServiceCategory(match);
      }
    }
    const fromTask = String(task?.service?.category ?? task?.service?.department ?? "").trim();
    if (fromTask) {
      return fromTask;
    }
    return this.resolveHkCategory(task);
  }
  resolveHkCategory(task) {
    const cat = String(task?.service?.category ?? "").trim();
    const name = String(task?.service?.service_name ?? "").toLowerCase();
    const belongs = String(task?.service?.belongs_to ?? "").toLowerCase();
    const blob = `${cat} ${name} ${belongs}`.toLowerCase();
    if (/laundry/.test(blob)) {
      return "Laundry";
    }
    if (/clean|checkout room|occupied room|turndown|housekeeping|room service/.test(blob)) {
      return "Room Cleaning";
    }
    if (/amenit|towel|iron|pillow|blanket|soap|sewing|spray/.test(blob)) {
      return "Amenities";
    }
    if (cat && !/^(default|f&b|fo)$/i.test(cat)) {
      return cat;
    }
    if (belongs && belongs !== "menu ordering") {
      return belongs.replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return "Amenities";
  }
  formatRequestTime(task) {
    const dateRaw = task?.order_date;
    const time = String(task?.order_time ?? "").trim();
    if (!dateRaw) {
      return time || "\u2014";
    }
    const d = this.parseTaskDate(task);
    if (!d) {
      return `${dateRaw} ${time}`.trim();
    }
    const day = d.getDate().toString().padStart(2, "0");
    const month = d.toLocaleString("en-GB", { month: "short" });
    const year = d.getFullYear();
    return time ? `${day} ${month} ${year} ${time}` : `${day} ${month} ${year}`;
  }
  formatResponseTime(task) {
    const timeline = task?.time_line || [];
    const start = this.timelineTimestamp(task?.order_date, timeline[0]?.time || task?.order_time);
    const assigned = timeline.find((e) => e?.status === "Assigned" || e?.status === "Processing");
    if (!start || !assigned?.time) {
      return task?.assigned_staff_name ? "\u2014" : "Not accepted";
    }
    const end = this.timelineTimestamp(assigned.date || task?.order_date, assigned.time);
    if (!end || end <= start) {
      return "\u2014";
    }
    const mins = Math.max(1, Math.round((end - start) / 6e4));
    return `${mins} min`;
  }
  formatEtaDelay(task, target, actual) {
    const apiStatus = String(task?.status ?? "").trim();
    if (apiStatus === "Completed" || apiStatus === "Delivered") {
      return "Delivered";
    }
    if (apiStatus === "Cancelled" || apiStatus === "Rejected") {
      return "\u2014";
    }
    if (this.isDelayedTask(task)) {
      if (target > 0 && actual > target) {
        return `+${actual - target} min`;
      }
      return "Overdue";
    }
    if (target > 0) {
      return `${target} min`;
    }
    return "\u2014";
  }
  formatEscalationLevel(task) {
    if (!this.hasStatus(task, "Escalated")) {
      const depth2 = this.escalationDepth(task);
      if (depth2 === 0) {
        return "\u2014";
      }
    }
    const depth = Math.max(1, this.escalationDepth(task));
    if (depth >= 3) {
      return "L3";
    }
    if (depth === 2) {
      return "L2";
    }
    return "L1";
  }
  escalationDepth(task) {
    const timeline = task?.time_line || [];
    return timeline.filter((e) => e?.status === "Escalated").length;
  }
  escalationReason(task) {
    const timeline = task?.time_line || [];
    const entries = timeline.filter((e) => e?.status === "Escalated");
    const last = entries[entries.length - 1];
    const remark = String(last?.remark ?? task?.help_remarks ?? "").trim();
    return remark || "\u2014";
  }
  timelineTimestamp(dateRaw, timeRaw) {
    if (!dateRaw || !timeRaw) {
      return null;
    }
    const parsed = new Date(`${dateRaw} ${timeRaw}`.trim()).getTime();
    return Number.isNaN(parsed) ? null : parsed;
  }
  taskSortTime(task) {
    const parsed = new Date(`${task?.order_date || ""} ${task?.order_time || ""}`.trim()).getTime();
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
    const created = new Date(task?.modified_on || task?.created_on || 0).getTime();
    return Number.isNaN(created) ? 0 : created;
  }
  isTaskOnToday(task) {
    const taskDate = this.parseTaskDate(task);
    if (!taskDate) {
      return false;
    }
    const today = /* @__PURE__ */ new Date();
    return taskDate.getFullYear() === today.getFullYear() && taskDate.getMonth() === today.getMonth() && taskDate.getDate() === today.getDate();
  }
  parseTaskDate(task) {
    const raw = task?.order_date;
    if (!raw) {
      return null;
    }
    if (typeof raw === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) {
      const d2 = new Date(raw.trim());
      return Number.isNaN(d2.getTime()) ? null : d2;
    }
    if (typeof raw === "string" && /^\d{2}-\d{2}-\d{4}$/.test(raw.trim())) {
      const [dd, mm, yyyy] = raw.trim().split("-").map(Number);
      const d2 = new Date(yyyy, mm - 1, dd);
      return Number.isNaN(d2.getTime()) ? null : d2;
    }
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  isMenuOrderingTask(task) {
    return String(task?.service?.belongs_to ?? "").trim() === "Menu Ordering";
  }
  isFrontOfficeTask(task) {
    const belongs = String(task?.service?.belongs_to ?? "").trim().toLowerCase();
    const serviceName = String(task?.service?.service_name ?? "").trim().toLowerCase();
    return belongs === "checkout" || belongs === "late checkout" || serviceName === "checkout" || serviceName === "late checkout";
  }
  static \u0275fac = function HkDashboardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HkDashboardService)(\u0275\u0275inject(HotelOverviewDashboardService), \u0275\u0275inject(ServiceDetailService), \u0275\u0275inject(TaskManagementService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HkDashboardService, factory: _HkDashboardService.\u0275fac, providedIn: "root" });
};

// src/app/hk-dashboard/hk-operations-dashboard/hk-operations-dashboard.component.ts
function HkOperationsDashboardComponent_p_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.performanceLoadError);
  }
}
function HkOperationsDashboardComponent_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" + ", ctx_r1.performanceCounts.awaiting, " awaiting");
  }
}
function HkOperationsDashboardComponent_option_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    \u0275\u0275property("value", c_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r3);
  }
}
function HkOperationsDashboardComponent_option_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r4 = ctx.$implicit;
    \u0275\u0275property("value", opt_r4.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r4.label);
  }
}
function HkOperationsDashboardComponent_option_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = ctx.$implicit;
    \u0275\u0275property("value", s_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r5);
  }
}
function HkOperationsDashboardComponent_tr_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 55);
    \u0275\u0275text(2, "Loading tasks\u2026");
    \u0275\u0275elementEnd()();
  }
}
function HkOperationsDashboardComponent_tr_126_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.tasksLoadError || "No housekeeping tasks for this hotel.");
  }
}
function HkOperationsDashboardComponent_tr_127_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span", 57);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "button", 58);
    \u0275\u0275listener("click", function HkOperationsDashboardComponent_tr_127_Template_button_click_19_listener() {
      const t_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewTask(t_r7.id));
    });
    \u0275\u0275text(20, "View \u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7.room);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7.guest);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", t_r7.cat, " \xB7 ", t_r7.service, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7.staff);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusPillClass(t_r7.apiStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r7.apiStatus);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7.response);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r7.eta);
  }
}
function HkOperationsDashboardComponent_div_137_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 62);
    \u0275\u0275element(4, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "b");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("barrow-gold", row_r8.barClass === "barrow-gold")("barrow-blue", row_r8.barClass === "barrow-blue");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r8.label);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", row_r8.widthPct || 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.loadingPerformance ? "\u2026" : row_r8.count);
  }
}
function HkOperationsDashboardComponent_div_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, HkOperationsDashboardComponent_div_137_div_1_Template, 7, 8, "div", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.categoryOverview);
  }
}
function HkOperationsDashboardComponent_ng_template_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "No services loaded for this member.");
    \u0275\u0275elementEnd();
  }
}
function HkOperationsDashboardComponent_div_211_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "small");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r9.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r9.value);
  }
}
function HkOperationsDashboardComponent_div_211_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275template(1, HkOperationsDashboardComponent_div_211_div_1_Template, 5, 2, "div", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.moduleSummary);
  }
}
function HkOperationsDashboardComponent_option_224_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r10);
  }
}
function HkOperationsDashboardComponent_th_229_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r11);
  }
}
function HkOperationsDashboardComponent_tr_231_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 64);
    \u0275\u0275text(2, "No records available");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.moduleHeads.length || 1);
  }
}
function HkOperationsDashboardComponent_tr_232_td_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r12);
  }
}
function HkOperationsDashboardComponent_tr_232_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275template(1, HkOperationsDashboardComponent_tr_232_td_1_Template, 2, 1, "td", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", row_r13);
  }
}
var HkOperationsDashboardComponent = class _HkOperationsDashboardComponent {
  hkDashboardService;
  activeView = "overview";
  activeModule = "Tasks";
  moduleStatusFilter = "";
  tasks = [];
  apiTasks = [];
  housekeepingServices = [];
  categoryOptions = [];
  categoryOverview = [
    { label: "Room Cleaning", count: 0, widthPct: 0, barClass: "" },
    { label: "Amenities", count: 0, widthPct: 0, barClass: "barrow-gold" },
    { label: "Laundry", count: 0, widthPct: 0, barClass: "barrow-blue" }
  ];
  escalationSummary = {
    level1: 0,
    level2: 0,
    level3: 0,
    avgResolutionMin: "\u2014"
  };
  staffOptions = [];
  statusFilterOptions = [];
  catFilter = "";
  statusFilter = "";
  staffFilter = "";
  roomFilter = "";
  guestFilter = "";
  moduleSearch = "";
  showModal = false;
  modalTitle = "";
  modalHtml = "";
  moduleHeads = [];
  moduleRows = [];
  moduleSummary = [];
  performanceCounts = {
    total: 0,
    completed: 0,
    completedPct: 0,
    processing: 0,
    escalated: 0,
    awaiting: 0,
    delayed: 0
  };
  loadingPerformance = true;
  performanceLoadError = "";
  tasksLoadError = "";
  constructor(hkDashboardService) {
    this.hkDashboardService = hkDashboardService;
  }
  ngOnInit() {
    this.loadTasksFromApi();
  }
  refreshPerformance() {
    this.loadTasksFromApi();
  }
  loadTasksFromApi() {
    this.loadingPerformance = true;
    this.performanceLoadError = "";
    this.tasksLoadError = "";
    this.hkDashboardService.fetchHousekeepingBoardData().pipe(catchError(() => of({ tasks: [], services: [], staff: [] }))).subscribe({
      next: ({ tasks: apiTasks, services, staff }) => {
        this.apiTasks = apiTasks;
        this.housekeepingServices = services;
        this.categoryOptions = this.hkDashboardService.distinctServiceNames(services);
        this.tasks = this.hkDashboardService.mapTasks(apiTasks, services);
        this.performanceCounts = this.hkDashboardService.buildPerformanceCounts(apiTasks);
        this.categoryOverview = this.hkDashboardService.buildCategoryOverview(services, apiTasks);
        this.escalationSummary = this.hkDashboardService.buildEscalationSummary(apiTasks);
        this.staffOptions = this.hkDashboardService.distinctStaffDisplayNames(staff);
        this.statusFilterOptions = this.hkDashboardService.buildStatusFilterOptions(apiTasks);
        this.loadingPerformance = false;
        if (this.activeView === "module") {
          this.buildModuleView(this.activeModule, this.moduleStatusFilter);
        }
      },
      error: () => {
        this.apiTasks = [];
        this.housekeepingServices = [];
        this.categoryOptions = [];
        this.tasks = [];
        this.performanceCounts = this.hkDashboardService.buildPerformanceCounts([]);
        this.performanceLoadError = "Could not load task counts.";
        this.tasksLoadError = "Could not load housekeeping tasks.";
        this.loadingPerformance = false;
      }
    });
  }
  get liveClock() {
    return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  get filteredHomeTasks() {
    const guest = this.guestFilter.trim().toLowerCase();
    const room = this.roomFilter.trim();
    return this.tasks.filter((t) => {
      if (this.catFilter && t.service.toLowerCase() !== this.catFilter.toLowerCase()) {
        return false;
      }
      if (this.statusFilter && !this.hkDashboardService.matchesStatusFilter(t, this.statusFilter)) {
        return false;
      }
      if (this.staffFilter && t.staff.toLowerCase() !== this.staffFilter.toLowerCase()) {
        return false;
      }
      if (room && !t.room.includes(room)) {
        return false;
      }
      if (guest && !t.guest.toLowerCase().includes(guest)) {
        return false;
      }
      return true;
    });
  }
  get filteredModuleRows() {
    const q = this.moduleSearch.trim().toLowerCase();
    if (!q) {
      return this.moduleRows;
    }
    return this.moduleRows.filter((row) => row.some((cell) => String(cell).toLowerCase().includes(q)));
  }
  applyHomeFilters() {
  }
  goOverview() {
    this.activeView = "overview";
    this.moduleStatusFilter = "";
  }
  goModule(name, statusFilter = "") {
    if (name === "Overview") {
      this.goOverview();
      return;
    }
    this.activeModule = name;
    this.moduleStatusFilter = statusFilter;
    this.moduleSearch = "";
    this.activeView = "module";
    this.buildModuleView(name, statusFilter);
  }
  statusPillClass(apiStatus) {
    return this.hkDashboardService.statusPillClassForApi(apiStatus);
  }
  viewTask(id) {
    const t = this.tasks.find((x) => x.id === id);
    if (!t) {
      return;
    }
    this.openModal(`Housekeeping Task \xB7 ${id}`, `Guest: ${t.guest}<br>Room: ${t.room}<br>Category: ${t.cat}<br>Service: ${t.service}<br>Request time: ${t.time}<br>Assigned staff: ${t.staff}<br>Response time: ${t.response}<br>Status: ${t.apiStatus}<br>Escalation level: ${t.level}<br>Target time: ${t.target ? t.target + " minutes" : "\u2014"}<br>Actual time: ${t.actual ? t.actual + " minutes" : "Not completed"}<br>Delay / ETA: ${t.eta}<br>Delay reason: ${t.reason}`);
  }
  quickAction(label) {
    this.openModal(label, `${label} selected. The task form and backend workflow will be added after the UI is approved.`);
  }
  exportCsv() {
    this.openModal("Export CSV", "The export action will be connected to the hotel reporting service.");
  }
  openModal(title, html) {
    this.modalTitle = title;
    this.modalHtml = html;
    this.showModal = true;
  }
  closeModal() {
    this.showModal = false;
  }
  onModalBackdropClick(event) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
  moduleTaskList(name, filter) {
    const cat = name === "Room Cleaning" ? "Room Cleaning" : name === "Amenities" ? "Amenities" : name === "Laundry" ? "Laundry" : "";
    return this.tasks.filter((t) => {
      if (cat && t.cat !== cat) {
        return false;
      }
      if (!filter) {
        return true;
      }
      if (filter === "Processing") {
        return t.apiStatus === "Processing";
      }
      if (filter === "Completed") {
        return t.apiStatus === "Completed" || t.apiStatus === "Delivered";
      }
      return this.hkDashboardService.matchesStatusFilter(t, filter);
    });
  }
  buildModuleView(name, filter) {
    this.moduleSummary = [];
    this.moduleHeads = [];
    this.moduleRows = [];
    if (["Tasks", "Room Cleaning", "Amenities", "Laundry"].includes(name)) {
      const list = this.moduleTaskList(name, filter);
      this.moduleHeads = [
        "Request ID",
        "Guest",
        "Room",
        "Category",
        "Service Requested",
        "Request Time",
        "Assigned Staff",
        "Response Time",
        "Status",
        "Escalation"
      ];
      this.moduleRows = list.map((t) => [
        t.id,
        t.guest,
        t.room,
        t.cat,
        t.service,
        t.time,
        t.staff,
        t.response,
        t.status,
        t.level
      ]);
      this.moduleSummary = [
        { label: "Total Requests", value: list.length },
        {
          label: "Completed",
          value: list.filter((t) => t.apiStatus === "Completed" || t.apiStatus === "Delivered").length
        },
        {
          label: "In Progress",
          value: list.filter((t) => t.apiStatus === "Processing").length
        }
      ];
      return;
    }
    if (name === "Staff & Assignments") {
      const byStaff = /* @__PURE__ */ new Map();
      for (const t of this.tasks) {
        const nameKey = t.staff === "\u2014" ? "Unassigned" : t.staff;
        const row = byStaff.get(nameKey) || { assigned: 0, completed: 0, pending: 0, escalated: 0 };
        row.assigned++;
        if (t.apiStatus === "Completed" || t.apiStatus === "Delivered") {
          row.completed++;
        } else if (t.apiStatus === "Escalated") {
          row.escalated++;
        } else if (t.apiStatus !== "Cancelled" && t.apiStatus !== "Rejected") {
          row.pending++;
        }
        byStaff.set(nameKey, row);
      }
      this.moduleHeads = [
        "Staff Member",
        "Role",
        "Shift",
        "Tasks Assigned",
        "Completed",
        "Pending",
        "Escalated"
      ];
      this.moduleRows = [...byStaff.entries()].map(([staff, stats]) => [
        staff,
        "\u2014",
        "\u2014",
        String(stats.assigned),
        String(stats.completed),
        String(stats.pending),
        String(stats.escalated)
      ]);
      return;
    }
    if (name === "Service Delivery") {
      this.moduleHeads = [
        "Service Name",
        "Category",
        "Request Count",
        "Target Time",
        "Avg. Actual Time",
        "Within SLA",
        "On-time Rate"
      ];
      const serviceNames = [...new Set(this.tasks.map((t) => t.service))].sort();
      this.moduleRows = serviceNames.map((serviceName) => {
        const subset = this.tasks.filter((t) => t.service === serviceName);
        const done = subset.filter((t) => t.actual > 0);
        const avg = done.length ? Math.round(done.reduce((sum, t) => sum + t.actual, 0) / done.length) : 0;
        const within = done.filter((t) => t.target > 0 && t.actual <= t.target).length;
        return [
          serviceName,
          subset[0]?.cat || "\u2014",
          String(subset.length),
          subset[0]?.target ? `${subset[0].target} min` : "\u2014",
          avg ? `${avg} min` : "\u2014",
          String(within),
          done.length ? `${Math.round(within / done.length * 100)}%` : "\u2014"
        ];
      });
      const onTime = this.tasks.filter((t) => t.target > 0 && t.actual > 0 && t.actual <= t.target).length;
      const withActual = this.tasks.filter((t) => t.actual > 0).length;
      this.moduleSummary = [
        { label: "Total Requests", value: this.tasks.length },
        {
          label: "On-time Delivery Rate",
          value: withActual ? `${Math.round(onTime / withActual * 100)}%` : "\u2014"
        }
      ];
      return;
    }
    if (name === "Delayed Tasks") {
      const list = this.tasks.filter((t) => this.hkDashboardService.isDelayedTask(t.source));
      this.moduleHeads = [
        "Guest",
        "Room",
        "Date / Time",
        "Service",
        "Target",
        "Actual",
        "Delay Reason",
        "Assigned Staff",
        "Delay"
      ];
      this.moduleRows = list.map((t) => [
        t.guest,
        t.room,
        t.time,
        t.service,
        t.target ? `${t.target} min` : "\u2014",
        t.actual ? `${t.actual} min` : "\u2014",
        t.reason,
        t.staff,
        t.eta
      ]);
      this.moduleSummary = [{ label: "Delayed Tickets", value: list.length }];
      return;
    }
    if (name === "Escalations") {
      const list = this.tasks.filter((t) => t.apiStatus === "Escalated" || t.level !== "\u2014");
      this.moduleHeads = [
        "Guest",
        "Room",
        "Request Time",
        "Service",
        "Escalation Level",
        "Trigger Reason",
        "Assigned Staff",
        "Status"
      ];
      this.moduleRows = list.map((t) => [
        t.guest,
        t.room,
        t.time,
        t.service,
        t.level,
        t.reason,
        t.staff,
        t.status
      ]);
      this.moduleSummary = [
        { label: "Total Escalations", value: list.filter((t) => t.apiStatus === "Escalated").length },
        { label: "Avg. Resolution Time", value: this.escalationSummary.avgResolutionMin }
      ];
      return;
    }
    if (name === "Delivery Report") {
      const list = this.tasks.filter((t) => t.apiStatus === "Completed" || t.apiStatus === "Delivered");
      this.moduleHeads = [
        "Guest",
        "Room",
        "Request Time",
        "Service",
        "Assigned Staff",
        "Target Time",
        "Actual Time",
        "Guest Acknowledgement",
        "Status"
      ];
      this.moduleRows = list.map((t) => [
        t.guest,
        t.room,
        t.time,
        t.service,
        t.staff,
        t.target ? `${t.target} min` : "\u2014",
        t.actual ? `${t.actual} min` : "\u2014",
        "\u2014",
        t.status
      ]);
      this.moduleSummary = [
        { label: "Total Delivered", value: list.length },
        {
          label: "Completion Rate",
          value: this.performanceCounts.total ? `${this.performanceCounts.completedPct}%` : "\u2014"
        }
      ];
      return;
    }
    if (name === "Cancellation Report") {
      const list = this.tasks.filter((t) => t.apiStatus === "Cancelled" || t.apiStatus === "Rejected");
      this.moduleHeads = [
        "Request ID",
        "Guest",
        "Room",
        "Request Time",
        "Service",
        "Assigned Staff",
        "Initiator",
        "Time Before Cancellation",
        "Reason"
      ];
      this.moduleRows = list.map((t) => [
        t.id,
        t.guest,
        t.room,
        t.time,
        t.service,
        t.staff,
        "\u2014",
        "\u2014",
        t.reason
      ]);
      this.moduleSummary = [{ label: "Cancelled Requests", value: list.length }];
    }
  }
  static \u0275fac = function HkOperationsDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HkOperationsDashboardComponent)(\u0275\u0275directiveInject(HkDashboardService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HkOperationsDashboardComponent, selectors: [["app-hk-operations-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 241, vars: 49, consts: [["noCategoryBars", ""], [1, "hk-root"], [1, "hk-module"], [1, "heading"], [1, "live"], [1, "clock-muted"], ["type", "button", "aria-label", "Refresh", 1, "refresh-btn", 3, "click", "disabled"], [1, "section-label"], ["class", "load-hint muted", 4, "ngIf"], [1, "metrics"], [1, "card", "metric"], [1, "label"], [4, "ngIf"], [1, "card", "metric", "good"], [1, "card", "metric", "blue"], [1, "card", "metric", "bad"], [1, "card", "metric", "warn"], [1, "statuses"], ["type", "button", 1, "status", 3, "click"], [1, "metric-icon"], ["type", "button", 1, "status", "done", 3, "click"], ["type", "button", 1, "status", "alert", 3, "click"], [1, "grid"], [1, "card"], [1, "panel-head"], ["type", "button", 1, "outline", 3, "click"], [1, "filters"], [3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["placeholder", "Room no.", 3, "ngModelChange", "ngModel"], ["placeholder", "Guest name", 3, "ngModelChange", "ngModel"], [1, "scroll"], [4, "ngFor", "ngForOf"], [1, "muted", "count-line"], [1, "stack"], [1, "muted"], ["class", "bars", 4, "ngIf", "ngIfElse"], [1, "card-title"], [1, "quick"], ["type", "button", 3, "click"], [1, "twocol"], [1, "card", "wide"], [1, "focus"], [1, "module-card"], ["class", "summary", 4, "ngIf"], [1, "toolbar"], [3, "ngModelChange", "ngModel", "placeholder"], [1, "modal", 3, "click"], [1, "modal-box"], [3, "innerHTML"], [1, "actions"], ["type", "button", 1, "primary", 3, "click"], [1, "load-hint", "muted"], [3, "value"], ["colspan", "9", 1, "empty-cell"], [1, "id"], [1, "pill", 3, "ngClass"], ["type", "button", 1, "link", 3, "click"], [1, "bars"], ["class", "barrow", 3, "barrow-gold", "barrow-blue", 4, "ngFor", "ngForOf"], [1, "barrow"], [1, "track"], [1, "summary"], [1, "empty-cell"]], template: function HkOperationsDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "section", 2)(2, "div", 3)(3, "div")(4, "h1");
      \u0275\u0275text(5, "Housekeeping Operations Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7, "Monitor room cleaning, guest amenities, laundry and task fulfilment");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 4);
      \u0275\u0275text(9, "\u25CF Live Updates ");
      \u0275\u0275elementStart(10, "span", 5);
      \u0275\u0275text(11);
      \u0275\u0275elementStart(12, "button", 6);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_12_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.refreshPerformance());
      });
      \u0275\u0275text(13, "\u27F3");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(14, "div", 7);
      \u0275\u0275text(15, "Housekeeping performance");
      \u0275\u0275elementEnd();
      \u0275\u0275template(16, HkOperationsDashboardComponent_p_16_Template, 2, 1, "p", 8);
      \u0275\u0275elementStart(17, "div", 9)(18, "div", 10)(19, "div", 11);
      \u0275\u0275text(20, "Total Requests");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "strong");
      \u0275\u0275text(22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "small");
      \u0275\u0275text(24, "Completed + Processing + Escalated");
      \u0275\u0275template(25, HkOperationsDashboardComponent_ng_container_25_Template, 2, 1, "ng-container", 12);
      \u0275\u0275text(26, " (excl. cancelled)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 13)(28, "div", 11);
      \u0275\u0275text(29, "Completed");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "strong");
      \u0275\u0275text(31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "small");
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 14)(35, "div", 11);
      \u0275\u0275text(36, "Processing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "strong");
      \u0275\u0275text(38);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "small");
      \u0275\u0275text(40, "Status: Processing");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div", 15)(42, "div", 11);
      \u0275\u0275text(43, "Escalated");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "strong");
      \u0275\u0275text(45);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "small");
      \u0275\u0275text(47, "Requires supervisor attention");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 16)(49, "div", 11);
      \u0275\u0275text(50, "Delayed Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "strong");
      \u0275\u0275text(52);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "small");
      \u0275\u0275text(54, "SLA flag \xB7 may overlap completed/processing");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "div", 17)(56, "button", 18);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_56_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.goModule("Tasks", "Processing"));
      });
      \u0275\u0275elementStart(57, "span", 19);
      \u0275\u0275text(58, "\u21BB");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "div")(60, "b");
      \u0275\u0275text(61);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "small");
      \u0275\u0275text(63, "Processing \xB7 View active tasks");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(64, "button", 20);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_64_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.goModule("Tasks", "Completed"));
      });
      \u0275\u0275elementStart(65, "span");
      \u0275\u0275text(66, "\u2713");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "div")(68, "b");
      \u0275\u0275text(69);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "small");
      \u0275\u0275text(71, "Delivered / Completed \xB7 View completed tasks");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(72, "button", 21);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_72_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.goModule("Escalations"));
      });
      \u0275\u0275elementStart(73, "span");
      \u0275\u0275text(74, "!");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "div")(76, "b");
      \u0275\u0275text(77);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "small");
      \u0275\u0275text(79, "Escalated \xB7 Requires action");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(80, "div", 22)(81, "div", 23)(82, "div", 24)(83, "h2");
      \u0275\u0275text(84, "Housekeeping Task Board");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "button", 25);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_85_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.goModule("Tasks"));
      });
      \u0275\u0275text(86, "View All Tasks \u203A");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(87, "div", 26)(88, "select", 27);
      \u0275\u0275twoWayListener("ngModelChange", function HkOperationsDashboardComponent_Template_select_ngModelChange_88_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.catFilter, $event) || (ctx.catFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function HkOperationsDashboardComponent_Template_select_ngModelChange_88_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyHomeFilters());
      });
      \u0275\u0275elementStart(89, "option", 28);
      \u0275\u0275text(90, "All Services");
      \u0275\u0275elementEnd();
      \u0275\u0275template(91, HkOperationsDashboardComponent_option_91_Template, 2, 2, "option", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "select", 27);
      \u0275\u0275twoWayListener("ngModelChange", function HkOperationsDashboardComponent_Template_select_ngModelChange_92_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function HkOperationsDashboardComponent_Template_select_ngModelChange_92_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyHomeFilters());
      });
      \u0275\u0275elementStart(93, "option", 28);
      \u0275\u0275text(94, "All Statuses");
      \u0275\u0275elementEnd();
      \u0275\u0275template(95, HkOperationsDashboardComponent_option_95_Template, 2, 2, "option", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "select", 27);
      \u0275\u0275twoWayListener("ngModelChange", function HkOperationsDashboardComponent_Template_select_ngModelChange_96_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.staffFilter, $event) || (ctx.staffFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function HkOperationsDashboardComponent_Template_select_ngModelChange_96_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyHomeFilters());
      });
      \u0275\u0275elementStart(97, "option", 28);
      \u0275\u0275text(98, "All Staff");
      \u0275\u0275elementEnd();
      \u0275\u0275template(99, HkOperationsDashboardComponent_option_99_Template, 2, 2, "option", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(100, "input", 30);
      \u0275\u0275twoWayListener("ngModelChange", function HkOperationsDashboardComponent_Template_input_ngModelChange_100_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.roomFilter, $event) || (ctx.roomFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function HkOperationsDashboardComponent_Template_input_ngModelChange_100_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyHomeFilters());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "input", 31);
      \u0275\u0275twoWayListener("ngModelChange", function HkOperationsDashboardComponent_Template_input_ngModelChange_101_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.guestFilter, $event) || (ctx.guestFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function HkOperationsDashboardComponent_Template_input_ngModelChange_101_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyHomeFilters());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(102, "div", 32)(103, "table")(104, "thead")(105, "tr")(106, "th");
      \u0275\u0275text(107, "Request ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "th");
      \u0275\u0275text(109, "Room");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "th");
      \u0275\u0275text(111, "Guest");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "th");
      \u0275\u0275text(113, "Department / Service");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(114, "th");
      \u0275\u0275text(115, "Assigned Staff");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "th");
      \u0275\u0275text(117, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(118, "th");
      \u0275\u0275text(119, "Response");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(120, "th");
      \u0275\u0275text(121, "ETA / Delay");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "th");
      \u0275\u0275text(123, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(124, "tbody");
      \u0275\u0275template(125, HkOperationsDashboardComponent_tr_125_Template, 3, 0, "tr", 12)(126, HkOperationsDashboardComponent_tr_126_Template, 3, 1, "tr", 12)(127, HkOperationsDashboardComponent_tr_127_Template, 21, 10, "tr", 33);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(128, "div", 34);
      \u0275\u0275text(129);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(130, "div", 35)(131, "div", 23)(132, "div", 24)(133, "h2");
      \u0275\u0275text(134, "Services Overview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(135, "span", 36);
      \u0275\u0275text(136, "Today");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(137, HkOperationsDashboardComponent_div_137_Template, 2, 1, "div", 37)(138, HkOperationsDashboardComponent_ng_template_138_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "div", 23)(141, "h2", 38);
      \u0275\u0275text(142, "Quick Actions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(143, "div", 39)(144, "button", 40);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_144_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.quickAction("Assign Task"));
      });
      \u0275\u0275text(145, "Assign Task ");
      \u0275\u0275elementStart(146, "b");
      \u0275\u0275text(147, "\uFF0B");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(148, "button", 40);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_148_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.quickAction("Room Cleaning Request"));
      });
      \u0275\u0275text(149, "Room Cleaning ");
      \u0275\u0275elementStart(150, "b");
      \u0275\u0275text(151, "\u25A3");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(152, "button", 40);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_152_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.quickAction("Amenities Request"));
      });
      \u0275\u0275text(153, "Amenities ");
      \u0275\u0275elementStart(154, "b");
      \u0275\u0275text(155, "\u2667");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(156, "button", 40);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_156_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.quickAction("Laundry Request"));
      });
      \u0275\u0275text(157, "Laundry ");
      \u0275\u0275elementStart(158, "b");
      \u0275\u0275text(159, "\u25A6");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(160, "div", 23)(161, "h2", 38);
      \u0275\u0275text(162, "Escalation Summary");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(163, "div", 41)(164, "div")(165, "span", 36);
      \u0275\u0275text(166, "Level 1 \xB7 Supervisor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(167, "h2");
      \u0275\u0275text(168);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(169, "div")(170, "span", 36);
      \u0275\u0275text(171, "Level 2 \xB7 Dept. Manager");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(172, "h2");
      \u0275\u0275text(173);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(174, "div")(175, "span", 36);
      \u0275\u0275text(176, "Level 3 \xB7 GM");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(177, "h2");
      \u0275\u0275text(178);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(179, "div")(180, "span", 36);
      \u0275\u0275text(181, "Avg. Resolution");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(182, "h2");
      \u0275\u0275text(183);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(184, "div", 42)(185, "h2", 38);
      \u0275\u0275text(186, "Housekeeping Focus Areas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(187, "div", 43)(188, "div");
      \u0275\u0275text(189, "Monitor room cleaning turnaround time");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(190, "div");
      \u0275\u0275text(191, "Respond to extra towel and iron box requests");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(192, "div");
      \u0275\u0275text(193, "Track laundry fulfilment and delays");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(194, "div");
      \u0275\u0275text(195, "Resolve unassigned tasks before escalation");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(196, "section", 2)(197, "div", 3)(198, "div")(199, "h1");
      \u0275\u0275text(200);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(201, "p");
      \u0275\u0275text(202);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(203, "button", 25);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_203_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.goOverview());
      });
      \u0275\u0275text(204, "\u2190 Back to Overview");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(205, "div", 44)(206, "div", 24)(207, "h2");
      \u0275\u0275text(208);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(209, "button", 25);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_209_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.exportCsv());
      });
      \u0275\u0275text(210, "Export CSV \u2193");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(211, HkOperationsDashboardComponent_div_211_Template, 2, 1, "div", 45);
      \u0275\u0275elementStart(212, "div", 46)(213, "input", 47);
      \u0275\u0275twoWayListener("ngModelChange", function HkOperationsDashboardComponent_Template_input_ngModelChange_213_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.moduleSearch, $event) || (ctx.moduleSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(214, "select")(215, "option");
      \u0275\u0275text(216, "Today");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(217, "option");
      \u0275\u0275text(218, "Yesterday");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(219, "option");
      \u0275\u0275text(220, "This Week");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(221, "select")(222, "option");
      \u0275\u0275text(223, "All Staff");
      \u0275\u0275elementEnd();
      \u0275\u0275template(224, HkOperationsDashboardComponent_option_224_Template, 2, 1, "option", 33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(225, "div", 32)(226, "table")(227, "thead")(228, "tr");
      \u0275\u0275template(229, HkOperationsDashboardComponent_th_229_Template, 2, 1, "th", 33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(230, "tbody");
      \u0275\u0275template(231, HkOperationsDashboardComponent_tr_231_Template, 3, 1, "tr", 12)(232, HkOperationsDashboardComponent_tr_232_Template, 2, 1, "tr", 33);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(233, "div", 48);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_div_click_233_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalBackdropClick($event));
      });
      \u0275\u0275elementStart(234, "div", 49)(235, "h3");
      \u0275\u0275text(236);
      \u0275\u0275elementEnd();
      \u0275\u0275element(237, "p", 50);
      \u0275\u0275elementStart(238, "div", 51)(239, "button", 52);
      \u0275\u0275listener("click", function HkOperationsDashboardComponent_Template_button_click_239_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeModal());
      });
      \u0275\u0275text(240, "Close");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      const noCategoryBars_r14 = \u0275\u0275reference(139);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.activeView === "overview");
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1("", ctx.liveClock, "\u3000");
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loadingPerformance);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.performanceLoadError);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.total);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.performanceCounts.awaiting);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.completed);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Completed & Delivered \xB7 ", ctx.performanceCounts.completedPct, "%");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.processing);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.escalated);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.delayed);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.processing);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.completed);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.performanceCounts.escalated);
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.catFilter);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.categoryOptions);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.statusFilterOptions);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.staffFilter);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.staffOptions);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.roomFilter);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.guestFilter);
      \u0275\u0275advance(24);
      \u0275\u0275property("ngIf", ctx.loadingPerformance);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loadingPerformance && !ctx.filteredHomeTasks.length);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.filteredHomeTasks);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Showing ", ctx.filteredHomeTasks.length, " housekeeping tasks");
      \u0275\u0275advance(8);
      \u0275\u0275property("ngIf", ctx.categoryOverview.length)("ngIfElse", noCategoryBars_r14);
      \u0275\u0275advance(31);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.escalationSummary.level1);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.escalationSummary.level2);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.escalationSummary.level3);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.loadingPerformance ? "\u2026" : ctx.escalationSummary.avgResolutionMin);
      \u0275\u0275advance(13);
      \u0275\u0275classProp("active", ctx.activeView === "module");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.activeModule);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.activeModule, " \xB7 Housekeeping department");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.activeModule);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.moduleSummary.length);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.moduleSearch);
      \u0275\u0275property("placeholder", "Search " + ctx.activeModule.toLowerCase() + "...");
      \u0275\u0275advance(11);
      \u0275\u0275property("ngForOf", ctx.staffOptions);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.moduleHeads);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.filteredModuleRows.length);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.filteredModuleRows);
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.showModal);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.modalTitle);
      \u0275\u0275advance();
      \u0275\u0275property("innerHTML", ctx.modalHtml, \u0275\u0275sanitizeHtml);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 100%;\n  overflow-x: hidden;\n}\n.hk-root[_ngcontent-%COMP%] {\n  --red: #850024;\n  --ink: #263746;\n  --muted: #788896;\n  --line: #e2e7ea;\n  --green: #218a62;\n  --gold: #e4a400;\n  --danger: #b32631;\n  --blue: #1769aa;\n  color: var(--ink);\n  font: 14px Arial, sans-serif;\n  width: 100%;\n  max-width: 100%;\n  box-sizing: border-box;\n}\n.hk-root[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \n.hk-root[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.hk-root[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  font: inherit;\n}\n.heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 15px;\n  flex-wrap: wrap;\n}\n.heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 19px;\n  margin: 0 0 5px;\n  color: #173a5b;\n}\n.heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--muted);\n  margin: 0;\n}\n.live[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--green);\n  white-space: nowrap;\n}\n.clock-muted[_ngcontent-%COMP%] {\n  color: #788896;\n}\n.section-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: bold;\n  margin-bottom: 9px;\n}\n.metrics[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 10px;\n  margin-bottom: 12px;\n  width: 100%;\n}\n.card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid var(--line);\n  border-radius: 9px;\n  padding: 13px;\n  min-width: 0;\n  box-shadow: 0 1px 2px rgba(16, 43, 59, 0.031372549);\n}\n.metric[_ngcontent-%COMP%] {\n  min-height: 108px;\n}\n.metric[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: bold;\n  color: #46596a;\n}\n.metric[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 25px;\n  margin: 9px 0 4px;\n}\n.metric[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--muted);\n}\n.metric.good[_ngcontent-%COMP%] {\n  background: #f0faf5;\n  border-color: #c5e6d5;\n}\n.metric.warn[_ngcontent-%COMP%] {\n  background: #fff8ed;\n  border-color: #f0d8b3;\n}\n.metric.bad[_ngcontent-%COMP%] {\n  background: #fff0f0;\n  border-color: #edc4c7;\n}\n.metric.blue[_ngcontent-%COMP%] {\n  background: #eef5fc;\n  border-color: #cbddef;\n}\n.statuses[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n  margin-bottom: 13px;\n  width: 100%;\n}\n.status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n  background: #fff;\n  border: 1px solid var(--line);\n  border-left: 4px solid var(--blue);\n  border-radius: 9px;\n  padding: 11px 14px;\n  cursor: pointer;\n  width: 100%;\n}\n.status.done[_ngcontent-%COMP%] {\n  border-left-color: var(--green);\n}\n.status.alert[_ngcontent-%COMP%] {\n  border-left-color: var(--danger);\n}\n.status[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.status[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  color: var(--muted);\n  font-size: 10px;\n  margin-top: 3px;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr);\n  gap: 12px;\n  width: 100%;\n}\n.panel-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 11px;\n}\n.panel-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 15px;\n  margin: 0;\n}\n.outline[_ngcontent-%COMP%] {\n  border: 1px solid #dce3e8;\n  background: #fff;\n  color: #4d6070;\n  border-radius: 6px;\n  padding: 7px 10px;\n  font-size: 10px;\n  cursor: pointer;\n}\n.filters[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));\n  gap: 7px;\n  margin-bottom: 10px;\n}\n.filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.toolbar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.toolbar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n  border: 1px solid #dce3e8;\n  border-radius: 6px;\n  background: #fff;\n  padding: 8px;\n  font-size: 10px;\n  color: #4a5e70;\n}\n.scroll[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 100%;\n  overflow-x: hidden;\n}\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 10px;\n  table-layout: fixed;\n}\nth[_ngcontent-%COMP%] {\n  background: #f0f3f5;\n  color: #3c4f60;\n  text-align: left;\n  padding: 8px 5px;\n  white-space: normal;\n  word-break: break-word;\n  font-size: 9px;\n}\ntd[_ngcontent-%COMP%] {\n  padding: 8px 5px;\n  border-bottom: 1px solid #e9edef;\n  color: #4d5e6c;\n  white-space: normal;\n  word-break: break-word;\n  font-size: 9px;\n}\n.id[_ngcontent-%COMP%] {\n  color: #174e79;\n  font-weight: bold;\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  border-radius: 6px;\n  padding: 5px 8px;\n  font-size: 9px;\n  background: #e5f4eb;\n  color: var(--green);\n}\n.pill.pending[_ngcontent-%COMP%] {\n  background: #fff0d9;\n  color: #bb7813;\n}\n.pill.escalated[_ngcontent-%COMP%] {\n  background: #fde8e9;\n  color: var(--danger);\n}\n.pill.processing[_ngcontent-%COMP%] {\n  background: #e8f1fb;\n  color: var(--blue);\n}\n.pill.cancelled[_ngcontent-%COMP%] {\n  background: #f0eef2;\n  color: #6f6578;\n}\n.link[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: var(--red);\n  cursor: pointer;\n  font-size: 10px;\n}\n.muted[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--muted);\n}\n.count-line[_ngcontent-%COMP%] {\n  padding-top: 9px;\n}\n.stack[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n  align-content: start;\n  min-width: 0;\n}\n.bars[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n}\n.barrow[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 105px 1fr 30px;\n  gap: 8px;\n  align-items: center;\n  font-size: 10px;\n  color: #536779;\n}\n.barrow[_ngcontent-%COMP%]   .track[_ngcontent-%COMP%] {\n  height: 8px;\n  background: #edf1f4;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.barrow[_ngcontent-%COMP%]   .track[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  background: var(--green);\n  border-radius: 10px;\n}\n.barrow-gold[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background: var(--gold);\n}\n.barrow-blue[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background: var(--blue);\n}\n.quick[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 7px;\n}\n.quick[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 1px solid #eadfe2;\n  background: #faf6f7;\n  border-radius: 7px;\n  padding: 10px;\n  text-align: left;\n  font-size: 10px;\n  cursor: pointer;\n}\n.quick[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: #f5e9ec;\n}\n.quick[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  float: right;\n  color: var(--red);\n  font-size: 15px;\n}\n.card-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0 0 12px;\n}\n.twocol[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.twocol[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n  font-size: 20px;\n}\n.focus[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 9px;\n  font-size: 11px;\n  color: #536779;\n}\n.focus[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]::before {\n  content: "\\2022";\n  color: var(--gold);\n  margin-right: 8px;\n}\n.hk-module[_ngcontent-%COMP%] {\n  display: none;\n  width: 100%;\n}\n.hk-module.active[_ngcontent-%COMP%] {\n  display: block;\n}\n.module-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid var(--line);\n  border-radius: 9px;\n  padding: 15px;\n}\n.module-card[_ngcontent-%COMP%]    > .panel-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 12px 0;\n}\n.toolbar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  max-width: 240px;\n  flex: 1;\n  min-width: 120px;\n}\n.toolbar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: auto;\n}\n.summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n  margin-bottom: 12px;\n}\n.summary[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  background: #faf7f7;\n  border: 1px solid #eadfe2;\n  border-radius: 7px;\n  padding: 11px;\n}\n.summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--muted);\n}\n.summary[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 20px;\n  margin-top: 5px;\n}\n.empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 25px;\n  color: #788896;\n}\n.modal[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(23, 43, 58, 0.5333333333);\n  z-index: 20;\n  align-items: center;\n  justify-content: center;\n  padding: 18px;\n}\n.modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.modal-box[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 10px;\n  padding: 20px;\n  width: min(480px, 100%);\n}\n.modal-box[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n}\n.modal-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  line-height: 1.7;\n  color: #536779;\n}\n.actions[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.primary[_ngcontent-%COMP%] {\n  background: var(--red);\n  color: white;\n  border: 0;\n  border-radius: 6px;\n  padding: 9px 14px;\n  cursor: pointer;\n}\n@media (max-width: 1250px) {\n  .metrics[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .stack[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .stack[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%] {\n    grid-column: span 2;\n  }\n}\n@media (max-width: 800px) {\n  .metrics[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .statuses[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .stack[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .stack[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%] {\n    grid-column: auto;\n  }\n  .heading[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .summary[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=hk-operations-dashboard.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HkOperationsDashboardComponent, { className: "HkOperationsDashboardComponent", filePath: "src\\app\\hk-dashboard\\hk-operations-dashboard\\hk-operations-dashboard.component.ts", lineNumber: 71 });
})();

// src/app/hk-dashboard/hk-dashboard.component.ts
var HkDashboardComponent = class _HkDashboardComponent {
  static \u0275fac = function HkDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HkDashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HkDashboardComponent, selectors: [["app-hk-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 4, vars: 0, consts: [[1, "main"], [1, "centered-container", "hk-dashboard-shell"]], template: function HkDashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-hk-operations-dashboard");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [CommonModule, AlertsComponent, HkOperationsDashboardComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  max-width: 100%;\n  overflow-x: hidden;\n}\n.main[_ngcontent-%COMP%] {\n  margin-left: 19%;\n  width: 81%;\n  max-width: 81%;\n  box-sizing: border-box;\n  min-height: 100vh;\n  overflow-x: hidden;\n}\n.hk-dashboard-shell[_ngcontent-%COMP%] {\n  background-color: #f0f3f5;\n  min-height: calc(100vh - 80px);\n  width: 100%;\n  max-width: 100%;\n  margin: 0;\n  padding: 20px 22px 28px;\n  border-radius: 10px;\n  margin-top: 1%;\n  box-sizing: border-box;\n  overflow-x: hidden;\n}\n@media (max-width: 992px) {\n  .main[_ngcontent-%COMP%] {\n    margin-left: 0;\n    width: 100%;\n    max-width: 100%;\n  }\n  .hk-dashboard-shell[_ngcontent-%COMP%] {\n    margin-top: 0;\n    border-radius: 0;\n    padding: 16px 12px 24px;\n  }\n}\n/*# sourceMappingURL=hk-dashboard.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HkDashboardComponent, { className: "HkDashboardComponent", filePath: "src\\app\\hk-dashboard\\hk-dashboard.component.ts", lineNumber: 13 });
})();

// src/app/admin-dashboard/admin-dashboard-routing.module.ts
var routes = [
  { path: "dashboard", component: AdminDashboardComponent },
  { path: "kot-dashboard", redirectTo: "overview-dashboard", pathMatch: "full" },
  { path: "overview-dashboard", component: KotDashboardComponent },
  { path: "fb/dashboard", component: FbDashboardComponent },
  { path: "fo/dashboard", component: FoDashboardComponent },
  { path: "hk/dashboard", component: HkDashboardComponent }
];
var AdminDashboardRoutingModule = class _AdminDashboardRoutingModule {
  static \u0275fac = function AdminDashboardRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboardRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AdminDashboardRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/admin-dashboard/admin-dashboard.module.ts
var AdminDashboarModule = class _AdminDashboarModule {
  static \u0275fac = function AdminDashboarModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDashboarModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AdminDashboarModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    AdminDashboardRoutingModule
  ] });
};
export {
  AdminDashboarModule
};
/*! Bundled license information:

@kurkle/color/dist/color.esm.js:
  (*!
   * @kurkle/color v0.3.4
   * https://github.com/kurkle/color#readme
   * (c) 2024 Jukka Kurkela
   * Released under the MIT License
   *)

chart.js/dist/chunks/helpers.dataset.js:
  (*!
   * Chart.js v4.4.9
   * https://www.chartjs.org
   * (c) 2025 Chart.js Contributors
   * Released under the MIT License
   *)

chart.js/dist/chart.js:
  (*!
   * Chart.js v4.4.9
   * https://www.chartjs.org
   * (c) 2025 Chart.js Contributors
   * Released under the MIT License
   *)
*/
//# sourceMappingURL=chunk-UEYK2ML6.js.map
