(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([[76],{

/***/ 3114:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ Taro; }
});

// NAMESPACE OBJECT: ./node_modules/@tarojs/api/dist/interceptor/interceptors.js
var interceptors_namespaceObject = {};
__webpack_require__.r(interceptors_namespaceObject);
__webpack_require__.d(interceptors_namespaceObject, {
  logInterceptor: function() { return logInterceptor; },
  timeoutInterceptor: function() { return timeoutInterceptor; }
});

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/current.js
var current = __webpack_require__(5518);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/options.js
var options = __webpack_require__(9489);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/next-tick.js
var next_tick = __webpack_require__(8322);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/emitter/emitter.js
var emitter = __webpack_require__(3896);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/event-emitter.js
var event_emitter = __webpack_require__(7819);
;// CONCATENATED MODULE: ./node_modules/@tarojs/api/dist/env.js
var ENV_TYPE = {
  ASCF: 'ASCF',
  WEAPP: 'WEAPP',
  SWAN: 'SWAN',
  ALIPAY: 'ALIPAY',
  TT: 'TT',
  QQ: 'QQ',
  JD: 'JD',
  WEB: 'WEB',
  RN: 'RN',
  HARMONY: 'HARMONY',
  QUICKAPP: 'QUICKAPP',
  HARMONYHYBRID: 'HARMONYHYBRID'
};
function getEnv() {
  if (true) {
    return ENV_TYPE.WEAPP;
  } else {}
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/is.js
var is = __webpack_require__(7766);
;// CONCATENATED MODULE: ./node_modules/@tarojs/api/dist/interceptor/chain.js



var Chain = /*#__PURE__*/function () {
  function Chain(requestParams, interceptors, index) {
    (0,classCallCheck/* default */.A)(this, Chain);
    this.index = index || 0;
    this.requestParams = requestParams || {};
    this.interceptors = interceptors || [];
  }
  return (0,createClass/* default */.A)(Chain, [{
    key: "proceed",
    value: function proceed() {
      var requestParams = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      this.requestParams = requestParams;
      if (this.index >= this.interceptors.length) {
        throw new Error('chain 参数错误, 请勿直接修改 request.chain');
      }
      var nextInterceptor = this._getNextInterceptor();
      var nextChain = this._getNextChain();
      var p = nextInterceptor(nextChain);
      var res = p.catch(function (err) {
        return Promise.reject(err);
      });
      Object.keys(p).forEach(function (k) {
        return (0,is/* isFunction */.Tn)(p[k]) && (res[k] = p[k]);
      });
      return res;
    }
  }, {
    key: "_getNextInterceptor",
    value: function _getNextInterceptor() {
      return this.interceptors[this.index];
    }
  }, {
    key: "_getNextChain",
    value: function _getNextChain() {
      return new Chain(this.requestParams, this.interceptors, this.index + 1);
    }
  }]);
}();

;// CONCATENATED MODULE: ./node_modules/@tarojs/api/dist/interceptor/index.js



var Link = /*#__PURE__*/function () {
  function Link(interceptor) {
    (0,classCallCheck/* default */.A)(this, Link);
    this.taroInterceptor = interceptor;
    this.chain = new Chain();
  }
  return (0,createClass/* default */.A)(Link, [{
    key: "request",
    value: function request(requestParams) {
      var chain = this.chain;
      var taroInterceptor = this.taroInterceptor;
      chain.interceptors = chain.interceptors.filter(function (interceptor) {
        return interceptor !== taroInterceptor;
      }).concat(taroInterceptor);
      return chain.proceed(Object.assign({}, requestParams));
    }
  }, {
    key: "addInterceptor",
    value: function addInterceptor(interceptor) {
      this.chain.interceptors.push(interceptor);
    }
  }, {
    key: "cleanInterceptors",
    value: function cleanInterceptors() {
      this.chain = new Chain();
    }
  }]);
}();
function interceptorify(promisifyApi) {
  return new Link(function (chain) {
    return promisifyApi(chain.requestParams);
  });
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/api/dist/interceptor/interceptors.js

function timeoutInterceptor(chain) {
  var requestParams = chain.requestParams;
  var p;
  var res = new Promise(function (resolve, reject) {
    var timeout = setTimeout(function () {
      clearTimeout(timeout);
      reject(new Error('网络链接超时,请稍后再试！'));
    }, requestParams && requestParams.timeout || 60000);
    p = chain.proceed(requestParams);
    p.then(function (res) {
      if (!timeout) return;
      clearTimeout(timeout);
      resolve(res);
    }).catch(function (err) {
      timeout && clearTimeout(timeout);
      reject(err);
    });
  });
  // @ts-ignore
  if (!(0,is/* isUndefined */.b0)(p) && (0,is/* isFunction */.Tn)(p.abort)) res.abort = p.abort;
  return res;
}
function logInterceptor(chain) {
  var requestParams = chain.requestParams;
  var method = requestParams.method,
    data = requestParams.data,
    url = requestParams.url;
  // eslint-disable-next-line no-console
  console.log("http ".concat(method || 'GET', " --> ").concat(url, " data: "), data);
  var p = chain.proceed(requestParams);
  var res = p.then(function (res) {
    // eslint-disable-next-line no-console
    console.log("http <-- ".concat(url, " result:"), res);
    return res;
  });
  // @ts-ignore
  if ((0,is/* isFunction */.Tn)(p.abort)) res.abort = p.abort;
  return res;
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
;// CONCATENATED MODULE: ./node_modules/@tarojs/api/dist/tools.js


function Behavior(options) {
  return options;
}
function getPreload(current) {
  return function (key, val) {
    current.preloadData = (0,is/* isObject */.Gv)(key) ? key : (0,defineProperty/* default */.A)({}, key, val);
  };
}
var defaultDesignWidth = 750;
var defaultDesignRatio = {
  640: 2.34 / 2,
  750: 1,
  828: 1.81 / 2
};
var defaultBaseFontSize = 20;
var defaultUnitPrecision = 5;
var defaultTargetUnit = 'rpx';
function getInitPxTransform(taro) {
  return function (config) {
    var _config$designWidth = config.designWidth,
      designWidth = _config$designWidth === void 0 ? defaultDesignWidth : _config$designWidth,
      _config$deviceRatio = config.deviceRatio,
      deviceRatio = _config$deviceRatio === void 0 ? defaultDesignRatio : _config$deviceRatio,
      _config$baseFontSize = config.baseFontSize,
      baseFontSize = _config$baseFontSize === void 0 ? defaultBaseFontSize : _config$baseFontSize,
      _config$targetUnit = config.targetUnit,
      targetUnit = _config$targetUnit === void 0 ? defaultTargetUnit : _config$targetUnit,
      _config$unitPrecision = config.unitPrecision,
      unitPrecision = _config$unitPrecision === void 0 ? defaultUnitPrecision : _config$unitPrecision;
    taro.config = taro.config || {};
    taro.config.designWidth = designWidth;
    taro.config.deviceRatio = deviceRatio;
    taro.config.baseFontSize = baseFontSize;
    taro.config.targetUnit = targetUnit;
    taro.config.unitPrecision = unitPrecision;
  };
}
function getPxTransform(taro) {
  return function (size) {
    var config = taro.config || {};
    var baseFontSize = config.baseFontSize;
    var deviceRatio = config.deviceRatio || defaultDesignRatio;
    var designWidth = function () {
      var input = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      return (0,is/* isFunction */.Tn)(config.designWidth) ? config.designWidth(input) : config.designWidth || defaultDesignWidth;
    }(size);
    if (!(designWidth in deviceRatio)) {
      throw new Error("deviceRatio \u914D\u7F6E\u4E2D\u4E0D\u5B58\u5728 ".concat(designWidth, " \u7684\u8BBE\u7F6E\uFF01"));
    }
    var targetUnit = config.targetUnit || defaultTargetUnit;
    var unitPrecision = config.unitPrecision || defaultUnitPrecision;
    var formatSize = ~~size;
    var rootValue = 1 / deviceRatio[designWidth];
    switch (targetUnit) {
      case 'rem':
        rootValue *= baseFontSize * 2;
        break;
      case 'px':
        rootValue *= 2;
        break;
    }
    var val = formatSize / rootValue;
    if (unitPrecision >= 0 && unitPrecision <= 100) {
      val = Number(val.toFixed(unitPrecision));
    }
    return val + targetUnit;
  };
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/api/dist/index.js






/* eslint-disable camelcase */
var Taro = {
  Behavior: Behavior,
  getEnv: getEnv,
  ENV_TYPE: ENV_TYPE,
  Link: Link,
  interceptors: interceptors_namespaceObject,
  Current: current/* Current */.E,
  getCurrentInstance: current/* getCurrentInstance */.n,
  options: options/* options */.f,
  nextTick: next_tick/* nextTick */.d,
  eventCenter: emitter/* eventCenter */.k,
  Events: event_emitter/* Events */.s,
  getInitPxTransform: getInitPxTransform,
  interceptorify: interceptorify
};
Taro.initPxTransform = getInitPxTransform(Taro);
Taro.preload = getPreload(current/* Current */.E);
Taro.pxTransform = getPxTransform(Taro);


/***/ }),

/***/ 118:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BM: function() { return /* binding */ ScrollView; },
/* harmony export */   EY: function() { return /* binding */ Text; },
/* harmony export */   LC: function() { return /* binding */ Picker; },
/* harmony export */   Ss: function() { return /* binding */ View; },
/* harmony export */   TM: function() { return /* binding */ Textarea; },
/* harmony export */   _V: function() { return /* binding */ Image; },
/* harmony export */   pd: function() { return /* binding */ Input; }
/* harmony export */ });
/* unused harmony exports Ad, AdCustom, Audio, Block, Button, Camera, Canvas, ChannelLive, ChannelVideo, Checkbox, CheckboxGroup, CoverImage, CoverView, CustomWrapper, DoubleTapGestureHandler, DraggableSheet, Editor, ForcePressGestureHandler, Form, FunctionalPageNavigator, GridBuilder, GridView, HorizontalDragGestureHandler, Icon, KeyboardAccessory, Label, ListBuilder, ListView, LivePlayer, LivePusher, LongPressGestureHandler, Map, MatchMedia, MovableArea, MovableView, NativeSlot, NavigationBar, Navigator, NestedScrollBody, NestedScrollHeader, OfficialAccount, OpenContainer, OpenData, PageContainer, PageMeta, PanGestureHandler, PickerView, PickerViewColumn, Progress, Radio, RadioGroup, RichText, RootPortal, ScaleGestureHandler, ShareElement, Slider, Slot, Snapshot, Span, StickyHeader, StickySection, Swiper, SwiperItem, Switch, TapGestureHandler, VerticalDragGestureHandler, Video, VoipRoom, WebView */
var View = 'view';
var Icon = 'icon';
var Progress = 'progress';
var RichText = 'rich-text';
var Text = 'text';
var Button = 'button';
var Checkbox = 'checkbox';
var CheckboxGroup = 'checkbox-group';
var Form = 'form';
var Input = 'input';
var Label = 'label';
var Picker = 'picker';
var PickerView = 'picker-view';
var PickerViewColumn = 'picker-view-column';
var Radio = 'radio';
var RadioGroup = 'radio-group';
var Slider = 'slider';
var Switch = 'switch';
var CoverImage = 'cover-image';
var Textarea = 'textarea';
var CoverView = 'cover-view';
var MovableArea = 'movable-area';
var MovableView = 'movable-view';
var ScrollView = 'scroll-view';
var Swiper = 'swiper';
var SwiperItem = 'swiper-item';
var Navigator = 'navigator';
var Audio = 'audio';
var Camera = 'camera';
var Image = 'image';
var LivePlayer = 'live-player';
var Video = 'video';
var Canvas = 'canvas';
var Ad = 'ad';
var WebView = 'web-view';
var Block = 'block';
var Map = 'map';
var Slot = 'slot';
var NativeSlot = 'native-slot';
var CustomWrapper = 'custom-wrapper';

// For React.createElement's type
var Editor = 'editor';
var MatchMedia = 'match-media';
var FunctionalPageNavigator = 'functional-page-navigator';
var LivePusher = 'live-pusher';
var OfficialAccount = 'official-account';
var OpenData = 'open-data';
var NavigationBar = 'navigation-bar';
var PageMeta = 'page-meta';
var VoipRoom = 'voip-room';
var AdCustom = 'ad-custom';
var PageContainer = 'page-container';
var ShareElement = 'share-element';
var KeyboardAccessory = 'keyboard-accessory';
var RootPortal = 'root-portal';
var ChannelLive = 'channel-live';
var ChannelVideo = 'channel-video';
var ListView = 'list-view';
var ListBuilder = 'list-builder';
var GridView = 'grid-view';
var GridBuilder = 'grid-builder';
var StickyHeader = 'sticky-header';
var StickySection = 'sticky-section';
var Snapshot = 'snapshot';
var Span = 'span';
var OpenContainer = 'open-container';
var DraggableSheet = 'draggable-sheet';
var NestedScrollHeader = 'nested-scroll-header';
var NestedScrollBody = 'nested-scroll-body';
var DoubleTapGestureHandler = 'double-tap-gesture-handler';
var ForcePressGestureHandler = 'force-press-gesture-handler';
var HorizontalDragGestureHandler = 'horizontal-drag-gesture-handler';
var LongPressGestureHandler = 'long-press-gesture-handler';
var PanGestureHandler = 'pan-gesture-handler';
var ScaleGestureHandler = 'scale-gesture-handler';
var TapGestureHandler = 'tap-gesture-handler';
var VerticalDragGestureHandler = 'vertical-drag-gesture-handler';


/***/ }),

/***/ 831:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   D: function() { return /* binding */ parseUrl; },
/* harmony export */   l: function() { return /* binding */ TaroURLProvider; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2901);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1635);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7766);
/* harmony import */ var _URLSearchParams_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1389);






var _TaroURL_hash, _TaroURL_hostname, _TaroURL_pathname, _TaroURL_port, _TaroURL_protocol, _TaroURL_search;
var TaroURL = /*#__PURE__*/function () {
  function TaroURL(url, base) {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, TaroURL);
    /* private property */
    _TaroURL_hash.set(this, '');
    _TaroURL_hostname.set(this, '');
    _TaroURL_pathname.set(this, '');
    _TaroURL_port.set(this, '');
    _TaroURL_protocol.set(this, '');
    _TaroURL_search.set(this, void 0);
    if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(url)) url = String(url);
    var parseResult = parseUrlBase(url, base);
    var hash = parseResult.hash,
      hostname = parseResult.hostname,
      pathname = parseResult.pathname,
      port = parseResult.port,
      protocol = parseResult.protocol,
      search = parseResult.search;
    (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_hash, hash, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_hostname, hostname, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_pathname, pathname || '/', "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_port, port, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_protocol, protocol, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_search, new _URLSearchParams_js__WEBPACK_IMPORTED_MODULE_3__/* .URLSearchParams */ .I(search), "f");
  }
  /* public property */
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(TaroURL, [{
    key: "protocol",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_protocol, "f");
    },
    set: function set(val) {
      (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val) && (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_protocol, val.trim(), "f");
    }
  }, {
    key: "host",
    get: function get() {
      return this.hostname + (this.port ? ':' + this.port : '');
    },
    set: function set(val) {
      if (val && (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val)) {
        val = val.trim();
        var _parseUrl = parseUrl("//".concat(val)),
          hostname = _parseUrl.hostname,
          port = _parseUrl.port;
        this.hostname = hostname;
        this.port = port;
      }
    }
  }, {
    key: "hostname",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_hostname, "f");
    },
    set: function set(val) {
      val && (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val) && (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_hostname, val.trim(), "f");
    }
  }, {
    key: "port",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_port, "f");
    },
    set: function set(val) {
      (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val) && (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_port, val.trim(), "f");
    }
  }, {
    key: "pathname",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_pathname, "f");
    },
    set: function set(val) {
      if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val)) {
        val = val.trim();
        var HEAD_REG = /^(\/|\.\/|\.\.\/)/;
        var temp = val;
        while (HEAD_REG.test(temp)) {
          temp = temp.replace(HEAD_REG, '');
        }
        if (temp) (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_pathname, '/' + temp, "f");else (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_pathname, '/', "f");
      }
    }
  }, {
    key: "search",
    get: function get() {
      var val = (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_search, "f").toString();
      return val.length === 0 || val.startsWith('?') ? val : "?".concat(val);
    },
    set: function set(val) {
      if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val)) {
        val = val.trim();
        (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_search, new _URLSearchParams_js__WEBPACK_IMPORTED_MODULE_3__/* .URLSearchParams */ .I(val), "f");
      }
    }
  }, {
    key: "hash",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_hash, "f");
    },
    set: function set(val) {
      if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val)) {
        val = val.trim();
        if (val) (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_hash, val.startsWith('#') ? val : "#".concat(val), "f");else (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldSet */ .GG)(this, _TaroURL_hash, '', "f");
      }
    }
  }, {
    key: "href",
    get: function get() {
      return "".concat(this.protocol, "//").concat(this.host).concat(this.pathname).concat(this.search).concat(this.hash);
    },
    set: function set(val) {
      if (val && (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val)) {
        val = val.trim();
        var _parseUrl2 = parseUrl(val),
          protocol = _parseUrl2.protocol,
          hostname = _parseUrl2.hostname,
          port = _parseUrl2.port,
          hash = _parseUrl2.hash,
          search = _parseUrl2.search,
          pathname = _parseUrl2.pathname;
        this.protocol = protocol;
        this.hostname = hostname;
        this.pathname = pathname;
        this.port = port;
        this.hash = hash;
        this.search = search;
      }
    }
  }, {
    key: "origin",
    get: function get() {
      return "".concat(this.protocol, "//").concat(this.host);
    },
    set: function set(val) {
      if (val && (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(val)) {
        val = val.trim();
        var _parseUrl3 = parseUrl(val),
          protocol = _parseUrl3.protocol,
          hostname = _parseUrl3.hostname,
          port = _parseUrl3.port;
        this.protocol = protocol;
        this.hostname = hostname;
        this.port = port;
      }
    }
  }, {
    key: "searchParams",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _TaroURL_search, "f");
    }
    // public method
  }, {
    key: "toString",
    value: function toString() {
      return this.href;
    }
  }, {
    key: "toJSON",
    value: function toJSON() {
      return this.toString();
    }
    // convenient for deconstructor
  }, {
    key: "_toRaw",
    value: function _toRaw() {
      return {
        protocol: this.protocol,
        port: this.port,
        host: this.host,
        hostname: this.hostname,
        pathname: this.pathname,
        hash: this.hash,
        search: this.search,
        origin: this.origin,
        href: this.href
      };
    }
  }], [{
    key: "createObjectURL",
    value: function createObjectURL() {
      throw new Error('Oops, not support URL.createObjectURL() in miniprogram.');
    }
  }, {
    key: "revokeObjectURL",
    value: function revokeObjectURL() {
      throw new Error('Oops, not support URL.revokeObjectURL() in miniprogram.');
    }
  }]);
}();
_TaroURL_hash = new WeakMap(), _TaroURL_hostname = new WeakMap(), _TaroURL_pathname = new WeakMap(), _TaroURL_port = new WeakMap(), _TaroURL_protocol = new WeakMap(), _TaroURL_search = new WeakMap();
// Note: 小程序端 vite 打包成 commonjs，const URL = xxx 会报错，所以把 URL 改为 TaroURLProvider
var TaroURLProvider =  false ? 0 : TaroURL;
function parseUrl() {
  var url = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var result = {
    href: '',
    origin: '',
    protocol: '',
    hostname: '',
    host: '',
    port: '',
    pathname: '',
    search: '',
    hash: ''
  };
  if (!url || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isString */ .Kg)(url)) return result;
  url = url.trim();
  var PATTERN = /^(([^:/?#]+):)?\/\/(([^/?#]+):(.+)@)?([^/?#:]*)(:(\d+))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  var matches = url.match(PATTERN);
  if (!matches) return result;
  // TODO: username & password ?
  result.protocol = matches[1] || 'https:';
  result.hostname = matches[6] || 'taro.com';
  result.port = matches[8] || '';
  result.pathname = matches[9] || '/';
  result.search = matches[10] || '';
  result.hash = matches[12] || '';
  result.href = url;
  result.origin = result.protocol + '//' + result.hostname + (result.port ? ":".concat(result.port) : '');
  result.host = result.hostname + (result.port ? ":".concat(result.port) : '');
  return result;
}
function parseUrlBase(url, base) {
  var VALID_URL = /^(https?:)\/\//i;
  var fullUrl = '';
  var parsedBase = null;
  if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .isUndefined */ .b0)(base)) {
    base = String(base).trim();
    if (!VALID_URL.test(base)) throw new TypeError("Failed to construct 'URL': Invalid base URL");
    parsedBase = parseUrl(base);
  }
  url = String(url).trim();
  if (VALID_URL.test(url)) {
    fullUrl = url;
  } else if (parsedBase) {
    if (url) {
      if (url.startsWith('//')) {
        fullUrl = parsedBase.protocol + url;
      } else {
        fullUrl = parsedBase.origin + (url.startsWith('/') ? url : "/".concat(url));
      }
    } else {
      fullUrl = parsedBase.href;
    }
  } else {
    throw new TypeError("Failed to construct 'URL': Invalid URL");
  }
  return parseUrl(fullUrl);
}


/***/ }),

/***/ 1389:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   I: function() { return /* binding */ URLSearchParams; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2901);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1635);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7766);





var _dict, _a;
var findReg = /[!'()~]|%20|%00/g;
var plusReg = /\+/g;
var replaceCharMap = {
  '!': '%21',
  "'": '%27',
  '(': '%28',
  ')': '%29',
  '~': '%7E',
  '%20': '+',
  '%00': '\x00'
};
function replacer(match) {
  return replaceCharMap[match];
}
function appendTo(dict, name, value) {
  var res = (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .isArray */ .cy)(value) ? value.join(',') : value;
  if (name in dict) dict[name].push(res);else dict[name] = [res];
}
function addEach(value, key) {
  appendTo(this, key, value);
}
function decode(str) {
  return decodeURIComponent(str.replace(plusReg, ' '));
}
function encode(str) {
  return encodeURIComponent(str).replace(findReg, replacer);
}
var URLSearchParams =  false ? 0 : (_a = /*#__PURE__*/function () {
  function _a(query) {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, _a);
    _dict.set(this, Object.create(null));
    query !== null && query !== void 0 ? query : query = '';
    var dict = (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f");
    if (typeof query === 'string') {
      if (query.charAt(0) === '?') {
        query = query.slice(1);
      }
      for (var pairs = query.split('&'), i = 0, length = pairs.length; i < length; i++) {
        var value = pairs[i];
        var index = value.indexOf('=');
        // 针对不规范的 url 参数做容错处理，如：word=你%好
        try {
          if (index > -1) {
            appendTo(dict, decode(value.slice(0, index)), decode(value.slice(index + 1)));
          } else if (value.length) {
            appendTo(dict, decode(value), '');
          }
        } catch (err) {
          if (false) {}
        }
      }
    } else {
      if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .isArray */ .cy)(query)) {
        for (var _i = 0, _length = query.length; _i < _length; _i++) {
          var _value = query[_i];
          appendTo(dict, _value[0], _value[1]);
        }
      } else if (query.forEach) {
        query.forEach(addEach, dict);
      } else {
        for (var key in query) {
          appendTo(dict, key, query[key]);
        }
      }
    }
  }
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)(_a, [{
    key: "append",
    value: function append(name, value) {
      appendTo((0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f"), name, value);
    }
  }, {
    key: "delete",
    value: function _delete(name) {
      delete (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f")[name];
    }
  }, {
    key: "get",
    value: function get(name) {
      var dict = (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f");
      return name in dict ? dict[name][0] : null;
    }
  }, {
    key: "getAll",
    value: function getAll(name) {
      var dict = (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f");
      return name in dict ? dict[name].slice(0) : [];
    }
  }, {
    key: "has",
    value: function has(name) {
      return name in (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f");
    }
  }, {
    key: "keys",
    value: function keys() {
      return Object.keys((0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f"));
    }
  }, {
    key: "set",
    value: function set(name, value) {
      (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f")[name] = ['' + value];
    }
  }, {
    key: "forEach",
    value: function forEach(callback, thisArg) {
      var dict = (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f");
      Object.getOwnPropertyNames(dict).forEach(function (name) {
        dict[name].forEach(function (value) {
          callback.call(thisArg, value, name, this);
        }, this);
      }, this);
    }
  }, {
    key: "toJSON",
    value: function toJSON() {
      return {};
    }
  }, {
    key: "toString",
    value: function toString() {
      var dict = (0,tslib__WEBPACK_IMPORTED_MODULE_2__/* .__classPrivateFieldGet */ .gn)(this, _dict, "f");
      var query = [];
      for (var key in dict) {
        var name = encode(key);
        for (var i = 0, value = dict[key]; i < value.length; i++) {
          query.push(name + '=' + encode(value[i]));
        }
      }
      return query.join('&');
    }
  }]);
}(), _dict = new WeakMap(), _a);


/***/ }),

/***/ 6866:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  F: function() { return /* binding */ taroDocumentProvider; }
});

// UNUSED EXPORTS: createTTDomDocument

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/unsupportedIterableToArray.js
var unsupportedIterableToArray = __webpack_require__(7800);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/createForOfIteratorHelper.js

function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = (0,unsupportedIterableToArray/* default */.A)(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? {
            done: !0
          } : {
            done: !1,
            value: r[_n++]
          };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return a = r.done, r;
    },
    e: function e(r) {
      u = !0, o = r;
    },
    f: function f() {
      try {
        a || null == t["return"] || t["return"]();
      } finally {
        if (u) throw o;
      }
    }
  };
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 2 modules
var toConsumableArray = __webpack_require__(436);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/constants.js
var constants = __webpack_require__(8885);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/utils.js
var utils = __webpack_require__(7225);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/constants/index.js
var dist_constants = __webpack_require__(2709);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/callSuper.js + 2 modules
var callSuper = __webpack_require__(6919);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/inherits.js
var inherits = __webpack_require__(5501);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/components.js
var components = __webpack_require__(6570);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/is.js
var is = __webpack_require__(7766);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/element.js + 4 modules
var dom_element = __webpack_require__(1582);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/event.js
var dom_event = __webpack_require__(6696);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/event-source.js + 3 modules
var event_source = __webpack_require__(5121);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/form.js
var dom_form = __webpack_require__(8480);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/root.js
var root = __webpack_require__(9602);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/text.js
var dom_text = __webpack_require__(3173);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/env.js
var env = __webpack_require__(9260);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/superPropGet.js + 1 modules
var superPropGet = __webpack_require__(5311);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/URL.js
var URL = __webpack_require__(831);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/anchor-element.js







var AnchorElement = /*#__PURE__*/function (_TaroElement) {
  function AnchorElement() {
    (0,classCallCheck/* default */.A)(this, AnchorElement);
    return (0,callSuper/* default */.A)(this, AnchorElement, arguments);
  }
  (0,inherits/* default */.A)(AnchorElement, _TaroElement);
  return (0,createClass/* default */.A)(AnchorElement, [{
    key: "href",
    get: function get() {
      var _a;
      return (_a = this.props["href" /* AnchorElementAttrs.HREF */]) !== null && _a !== void 0 ? _a : '';
    },
    set: function set(val) {
      this.setAttribute("href" /* AnchorElementAttrs.HREF */, val);
    }
  }, {
    key: "protocol",
    get: function get() {
      var _a;
      return (_a = this.props["protocol" /* AnchorElementAttrs.PROTOCOL */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "host",
    get: function get() {
      var _a;
      return (_a = this.props["host" /* AnchorElementAttrs.HOST */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "search",
    get: function get() {
      var _a;
      return (_a = this.props["search" /* AnchorElementAttrs.SEARCH */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "hash",
    get: function get() {
      var _a;
      return (_a = this.props["hash" /* AnchorElementAttrs.HASH */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "hostname",
    get: function get() {
      var _a;
      return (_a = this.props["hostname" /* AnchorElementAttrs.HOSTNAME */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "port",
    get: function get() {
      var _a;
      return (_a = this.props["port" /* AnchorElementAttrs.PORT */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "pathname",
    get: function get() {
      var _a;
      return (_a = this.props["pathname" /* AnchorElementAttrs.PATHNAME */]) !== null && _a !== void 0 ? _a : '';
    }
  }, {
    key: "setAttribute",
    value: function setAttribute(qualifiedName, value) {
      if (qualifiedName === "href" /* AnchorElementAttrs.HREF */) {
        var willSetAttr = (0,URL/* parseUrl */.D)(value);
        for (var k in willSetAttr) {
          (0,superPropGet/* default */.A)(AnchorElement, "setAttribute", this, 3)([k, willSetAttr[k]]);
        }
      } else {
        (0,superPropGet/* default */.A)(AnchorElement, "setAttribute", this, 3)([qualifiedName, value]);
      }
    }
  }]);
}(dom_element/* TaroElement */.$);

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/transfer.js





var TransferElement = /*#__PURE__*/function (_TaroElement) {
  function TransferElement(dataName) {
    var _this;
    (0,classCallCheck/* default */.A)(this, TransferElement);
    _this = (0,callSuper/* default */.A)(this, TransferElement);
    _this.dataName = dataName;
    _this.isTransferElement = true;
    return _this;
  }
  (0,inherits/* default */.A)(TransferElement, _TaroElement);
  return (0,createClass/* default */.A)(TransferElement, [{
    key: "_path",
    get: function get() {
      return this.dataName;
    }
  }]);
}(dom_element/* TaroElement */.$);

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/document.js















var TaroDocument = /*#__PURE__*/function (_TaroElement) {
  function TaroDocument() {
    var _this;
    (0,classCallCheck/* default */.A)(this, TaroDocument);
    _this = (0,callSuper/* default */.A)(this, TaroDocument);
    _this.createEvent = dom_event/* createEvent */.lh;
    _this.nodeType = 9 /* NodeType.DOCUMENT_NODE */;
    _this.nodeName = dist_constants/* DOCUMENT_ELEMENT_NAME */.$8;
    return _this;
  }
  (0,inherits/* default */.A)(TaroDocument, _TaroElement);
  return (0,createClass/* default */.A)(TaroDocument, [{
    key: "createElement",
    value: function createElement(type) {
      var nodeName = type.toLowerCase();
      var element;
      switch (true) {
        case nodeName === dist_constants/* ROOT_STR */.r7:
          element = new root/* TaroRootElement */.p();
          return element;
        case components/* controlledComponent */.Ig.has(nodeName):
          element = new dom_form/* FormElement */.Z();
          break;
        case nodeName === dist_constants.A:
          element = new AnchorElement();
          break;
        case nodeName === 'page-meta':
        case nodeName === 'navigation-bar':
          element = new TransferElement((0,utils/* toCamelCase */.Cb)(nodeName));
          break;
        default:
          element = new dom_element/* TaroElement */.$();
          break;
      }
      element.nodeName = nodeName;
      element.tagName = type.toUpperCase();
      return element;
    }
    // an ugly fake createElementNS to deal with @vue/runtime-dom's
    // support mounting app to svg container since vue@3.0.8
  }, {
    key: "createElementNS",
    value: function createElementNS(_svgNS, type) {
      return this.createElement(type);
    }
  }, {
    key: "createTextNode",
    value: function createTextNode(text) {
      return new dom_text/* TaroText */.s(text);
    }
  }, {
    key: "getElementById",
    value: function getElementById(id) {
      var el = event_source/* eventSource */.K.get(id);
      return (0,is/* isUndefined */.b0)(el) ? null : el;
    }
  }, {
    key: "querySelector",
    value: function querySelector(query) {
      // 为了 Vue3 的乞丐版实现
      if (/^#/.test(query)) {
        return this.getElementById(query.slice(1));
      }
      return null;
    }
  }, {
    key: "querySelectorAll",
    value: function querySelectorAll() {
      // fake hack
      return [];
    }
    // @TODO: @PERF: 在 hydrate 移除掉空的 node
  }, {
    key: "createComment",
    value: function createComment() {
      var textnode = new dom_text/* TaroText */.s('');
      textnode.nodeName = dist_constants/* COMMENT */.YK;
      return textnode;
    }
  }, {
    key: "defaultView",
    get: function get() {
      return env/* default */.A.window;
    }
  }]);
}(dom_element/* TaroElement */.$);

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/bom/document.js






function createDocument() {
  /**
     * <document>
     *   <html>
     *     <head></head>
     *     <body>
     *       <container>
     *         <app id="app" />
     *       </container>
     *     </body>
     *   </html>
     * </document>
     */
  var doc = new TaroDocument();
  var documentCreateElement = doc.createElement.bind(doc);
  var html = documentCreateElement(dist_constants/* HTML */.g3);
  var head = documentCreateElement(dist_constants/* HEAD */.Vx);
  var body = documentCreateElement(dist_constants/* BODY */.$p);
  var app = documentCreateElement(dist_constants/* APP */.uq);
  app.id = dist_constants/* APP */.uq;
  var container = documentCreateElement(dist_constants/* CONTAINER */.MR); // 多包一层主要为了兼容 vue
  doc.appendChild(html);
  html.appendChild(head);
  html.appendChild(body);
  body.appendChild(container);
  container.appendChild(app);
  doc.documentElement = html;
  doc.head = head;
  doc.body = body;
  return doc;
}
function createTTDomDocument() {
  var _a;
  var document = tt === null || tt === void 0 ? void 0 : tt.appDocument;
  if (!document) {
    throw new Error('tt.appDocument is not found');
  }
  var html = document.createElement(dist_constants/* HTML */.g3);
  var head = document.createElement(dist_constants/* HEAD */.Vx);
  var body = document.createElement(dist_constants/* BODY */.$p);
  var app = document.createElement(dist_constants/* APP */.uq);
  app.id = dist_constants/* APP */.uq;
  var container = document.createElement(dist_constants/* CONTAINER */.MR);
  var emptyFunction = function emptyFunction() {};
  document.childNodes.push(html);
  html.childNodes.push(head, body);
  body.childNodes.push(container);
  container.childNodes.push(app);
  document.documentElement = html;
  document.head = head;
  document.body = body;
  document.appElement = app;
  var builtInComponents = (_a = tt === null || tt === void 0 ? void 0 : tt.getBuiltInComponents) === null || _a === void 0 ? void 0 : _a.call(tt);
  if (Array.isArray(builtInComponents)) {
    builtInComponents = new Set(builtInComponents);
  } else if (!(builtInComponents instanceof Set)) {
    builtInComponents = new Set([].concat((0,toConsumableArray/* default */.A)(constants/* DEFAULT_COMPONENTS */.lp), (0,toConsumableArray/* default */.A)(constants/* TT_SPECIFIC_COMPONENTS */.bI)));
  }
  document.getElementById = function getElementById(id) {
    if (id === 'app') {
      return app;
    } else {
      return Object.getPrototypeOf(this).getElementById.call(this, id);
    }
  };
  document.getLastPage = function getLastPage() {
    var last;
    var _iterator = _createForOfIteratorHelper(this._pageDocumentMap.values()),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var v = _step.value;
        last = v;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return last;
  };
  document.createElement = function (type) {
    if (type === 'root') {
      return this.getLastPage();
    } else {
      var _Object$getPrototypeO;
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }
      var el = builtInComponents.has(type) ? (_Object$getPrototypeO = Object.getPrototypeOf(this).createElement).call.apply(_Object$getPrototypeO, [this, type].concat(args)) : Object.getPrototypeOf(this).createNativeComponent.call(this, type, {
        __tt__inner__options__: {
          name: type
        }
      });
      // 给元素加上 scopeId
      el.setAttribute('class', '');
      // 保存原始的 setAttribute 和 removeAttribute
      var originalSetAttribute = el.setAttribute.bind(el);
      var originalRemoveAttribute = el.removeAttribute.bind(el);
      // 拦截 setAttribute 来处理 catchMove
      el.setAttribute = function (name, value) {
        var result = originalSetAttribute(name, value);
        // 处理 catchMove 属性
        if (name === 'catchMove' && value) {
          el.addEventListener('catchtouchmove', emptyFunction);
        }
        return result;
      };
      // 拦截 removeAttribute 来处理 catchMove
      el.removeAttribute = function (name) {
        var oldValue = el.getAttribute(name);
        // 处理 catchMove 属性
        if (name === 'catchMove' && oldValue) {
          el.removeEventListener('catchtouchmove', emptyFunction);
        }
        return originalRemoveAttribute(name);
      };
      if (false) { var ttRemoveEventListener, ttEventListener; }
      return el;
    }
  };
  return document;
}
// Note: 小程序端 vite 打包成 commonjs，const document = xxx 会报错，所以把 document 改为 taroDocumentProvider
var taroDocumentProvider =  false ? 0 : env/* default */.A.document = (0,utils/* isEnableTTDom */.mB)() ? createTTDomDocument() : createDocument();


/***/ }),

/***/ 7432:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   S: function() { return /* binding */ taroGetComputedStyleProvider; }
/* harmony export */ });


// Note: 小程序端 vite 打包成 commonjs，const getComputedStyle = xxx 会报错，所以把 GetComputedStyle 改为 taroGetComputedStyleProvider
var taroGetComputedStyleProvider =  false ? 0 : function (element) {
  return element.style;
};


/***/ }),

/***/ 1554:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   B: function() { return /* binding */ History; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(5501);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1635);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(7819);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2709);
/* harmony import */ var _utils_cache_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2587);










var _TaroHistory_instances, _TaroHistory_location, _TaroHistory_stack, _TaroHistory_cur, _TaroHistory_window, _TaroHistory_reset;
var cache = new _utils_cache_js__WEBPACK_IMPORTED_MODULE_0__/* .RuntimeCache */ .b('history');
var TaroHistory = /*#__PURE__*/function (_Events) {
  function TaroHistory(location, options) {
    var _this;
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, TaroHistory);
    _this = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(this, TaroHistory);
    _TaroHistory_instances.add(_this);
    /* private property */
    _TaroHistory_location.set(_this, void 0);
    _TaroHistory_stack.set(_this, []);
    _TaroHistory_cur.set(_this, 0);
    _TaroHistory_window.set(_this, void 0);
    (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_window, options.window, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_location, location, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_location, "f").on('__record_history__', function (href) {
      var _a;
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_cur, (_a = (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_cur, "f"), _a++, _a), "f");
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_stack, (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_stack, "f").slice(0, (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_cur, "f")), "f");
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_stack, "f").push({
        state: null,
        title: '',
        url: href
      });
    }, null);
    (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_location, "f").on('__reset_history__', function (href) {
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_instances, "m", _TaroHistory_reset).call(_this, href);
    }, null);
    // 切换上下文行为
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CONTEXT_ACTIONS */ .oF.INIT, function () {
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_instances, "m", _TaroHistory_reset).call(_this);
    }, null);
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CONTEXT_ACTIONS */ .oF.RESTORE, function (pageId) {
      cache.set(pageId, {
        location: (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_location, "f"),
        stack: (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_stack, "f").slice(),
        cur: (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_cur, "f")
      });
    }, null);
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CONTEXT_ACTIONS */ .oF.RECOVER, function (pageId) {
      if (cache.has(pageId)) {
        var ctx = cache.get(pageId);
        (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_location, ctx.location, "f");
        (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_stack, ctx.stack, "f");
        (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(_this, _TaroHistory_cur, ctx.cur, "f");
      }
    }, null);
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CONTEXT_ACTIONS */ .oF.DESTROY, function (pageId) {
      cache.delete(pageId);
    }, null);
    (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(_this, _TaroHistory_instances, "m", _TaroHistory_reset).call(_this);
    return _this;
  }
  /* public property */
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(TaroHistory, _Events);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A)(TaroHistory, [{
    key: "length",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f").length;
    }
  }, {
    key: "state",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f")[(0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_cur, "f")].state;
    }
    /* public method */
  }, {
    key: "go",
    value: function go(delta) {
      if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_7__/* .isNumber */ .Et)(delta) || isNaN(delta)) return;
      var targetIdx = (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_cur, "f") + delta;
      targetIdx = Math.min(Math.max(targetIdx, 0), this.length - 1);
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(this, _TaroHistory_cur, targetIdx, "f");
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_location, "f").trigger('__set_href_without_history__', (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f")[(0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_cur, "f")].url);
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_window, "f").trigger('popstate', (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f")[(0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_cur, "f")]);
    }
  }, {
    key: "back",
    value: function back() {
      this.go(-1);
    }
  }, {
    key: "forward",
    value: function forward() {
      this.go(1);
    }
  }, {
    key: "pushState",
    value: function pushState(state, title, url) {
      if (!url || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_7__/* .isString */ .Kg)(url)) return;
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(this, _TaroHistory_stack, (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f").slice(0, (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_cur, "f") + 1), "f");
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f").push({
        state: state,
        title: title,
        url: url
      });
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(this, _TaroHistory_cur, this.length - 1, "f");
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_location, "f").trigger('__set_href_without_history__', url);
    }
  }, {
    key: "replaceState",
    value: function replaceState(state, title, url) {
      if (!url || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_7__/* .isString */ .Kg)(url)) return;
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_stack, "f")[(0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_cur, "f")] = {
        state: state,
        title: title,
        url: url
      };
      (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_location, "f").trigger('__set_href_without_history__', url);
    }
    // For debug
  }, {
    key: "cache",
    get: function get() {
      return cache;
    }
  }]);
}(_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .Events */ .s);
_TaroHistory_location = new WeakMap(), _TaroHistory_stack = new WeakMap(), _TaroHistory_cur = new WeakMap(), _TaroHistory_window = new WeakMap(), _TaroHistory_instances = new WeakSet(), _TaroHistory_reset = function _TaroHistory_reset() {
  var href = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(this, _TaroHistory_stack, [{
    state: null,
    title: '',
    url: href || (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _TaroHistory_location, "f").href
  }], "f");
  (0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldSet */ .GG)(this, _TaroHistory_cur, 0, "f");
};
var History =  false ? 0 : TaroHistory;


/***/ }),

/***/ 6079:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   a: function() { return /* binding */ Location; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(5501);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1635);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(7225);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(7819);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(2709);
/* harmony import */ var _current_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(5518);
/* harmony import */ var _utils_cache_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2587);
/* harmony import */ var _URL_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(831);












var _TaroLocation_instances, _TaroLocation_url, _TaroLocation_noCheckUrl, _TaroLocation_window, _TaroLocation_reset, _TaroLocation_getPreValue, _TaroLocation_rollBack, _TaroLocation_recordHistory, _TaroLocation_checkUrlChange;
var INIT_URL = 'https://taro.com';
var cache = new _utils_cache_js__WEBPACK_IMPORTED_MODULE_0__/* .RuntimeCache */ .b('location');
var TaroLocation = /*#__PURE__*/function (_Events) {
  function TaroLocation(options) {
    var _this;
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, TaroLocation);
    _this = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(this, TaroLocation);
    _TaroLocation_instances.add(_this);
    /* private property */
    _TaroLocation_url.set(_this, new _URL_js__WEBPACK_IMPORTED_MODULE_3__/* .TaroURLProvider */ .l(INIT_URL));
    _TaroLocation_noCheckUrl.set(_this, false);
    _TaroLocation_window.set(_this, void 0);
    (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldSet */ .GG)(_this, _TaroLocation_window, options.window, "f");
    (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_instances, "m", _TaroLocation_reset).call(_this);
    _this.on('__set_href_without_history__', function (href) {
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldSet */ .GG)(_this, _TaroLocation_noCheckUrl, true, "f");
      var lastHash = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_url, "f").hash;
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_url, "f").href = generateFullUrl(href);
      if (lastHash !== (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_url, "f").hash) {
        (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_window, "f").trigger('hashchange');
      }
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldSet */ .GG)(_this, _TaroLocation_noCheckUrl, false, "f");
    }, null);
    // 切换上下文行为
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_5__/* .CONTEXT_ACTIONS */ .oF.INIT, function () {
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_instances, "m", _TaroLocation_reset).call(_this);
    }, null);
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_5__/* .CONTEXT_ACTIONS */ .oF.RESTORE, function (pageId) {
      cache.set(pageId, {
        lastHref: _this.href
      });
    }, null);
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_5__/* .CONTEXT_ACTIONS */ .oF.RECOVER, function (pageId) {
      // 数据恢复时，不需要执行跳转
      if (cache.has(pageId)) {
        var ctx = cache.get(pageId);
        (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldSet */ .GG)(_this, _TaroLocation_noCheckUrl, true, "f");
        (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(_this, _TaroLocation_url, "f").href = ctx.lastHref;
        (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldSet */ .GG)(_this, _TaroLocation_noCheckUrl, false, "f");
      }
    }, null);
    _this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_5__/* .CONTEXT_ACTIONS */ .oF.DESTROY, function (pageId) {
      cache.delete(pageId);
    }, null);
    return _this;
  }
  /* public property */
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A)(TaroLocation, _Events);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)(TaroLocation, [{
    key: "protocol",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").protocol;
    },
    set: function set(val) {
      var REG = /^(http|https):$/i;
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val) || !REG.test(val.trim())) return;
      val = val.trim();
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").protocol = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "host",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").host;
    },
    set: function set(val) {
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val)) return;
      val = val.trim();
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").host = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "hostname",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").hostname;
    },
    set: function set(val) {
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val)) return;
      val = val.trim();
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").hostname = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "port",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").port;
    },
    set: function set(val) {
      var xVal = Number(val = val.trim());
      if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isNumber */ .Et)(xVal) || xVal <= 0) return;
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").port = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "pathname",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").pathname;
    },
    set: function set(val) {
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val)) return;
      val = val.trim();
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").pathname = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "search",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").search;
    },
    set: function set(val) {
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val)) return;
      val = val.trim();
      val = val.startsWith('?') ? val : "?".concat(val);
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").search = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "hash",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").hash;
    }
    // 小程序的navigateTo存在截断hash字符串的问题
    ,
    set: function set(val) {
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val)) return;
      val = val.trim();
      val = val.startsWith('#') ? val : "#".concat(val);
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").hash = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "href",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").href;
    },
    set: function set(val) {
      var REG = /^(http:|https:)?\/\/.+/;
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val) || !REG.test(val = val.trim())) return;
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").href = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
  }, {
    key: "origin",
    get: function get() {
      return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").origin;
    },
    set: function set(val) {
      var REG = /^(http:|https:)?\/\/.+/;
      if (!val || !(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_8__/* .isString */ .Kg)(val) || !REG.test(val = val.trim())) return;
      var preValue = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_getPreValue).call(this);
      (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").origin = val;
      if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_checkUrlChange).call(this, preValue)) (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_recordHistory).call(this);
    }
    /* public method */
  }, {
    key: "assign",
    value: function assign() {
      (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_9__/* .warn */ .R8)(true, '小程序环境中调用location.assign()无效.');
    }
  }, {
    key: "reload",
    value: function reload() {
      (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_9__/* .warn */ .R8)(true, '小程序环境中调用location.reload()无效.');
    }
  }, {
    key: "replace",
    value: function replace(url) {
      this.trigger('__set_href_without_history__', url);
    }
  }, {
    key: "toString",
    value: function toString() {
      return this.href;
    }
    // For debug
  }, {
    key: "cache",
    get: function get() {
      return cache;
    }
  }]);
}(_tarojs_shared__WEBPACK_IMPORTED_MODULE_10__/* .Events */ .s);
_TaroLocation_url = new WeakMap(), _TaroLocation_noCheckUrl = new WeakMap(), _TaroLocation_window = new WeakMap(), _TaroLocation_instances = new WeakSet(), _TaroLocation_reset = function _TaroLocation_reset() {
  var Current = (0,_current_js__WEBPACK_IMPORTED_MODULE_11__/* .getCurrentInstance */ .n)();
  var router = Current.router;
  if (router) {
    var path = router.path,
      params = router.params;
    var searchArr = Object.keys(params).map(function (key) {
      return "".concat(key, "=").concat(params[key]);
    });
    var searchStr = searchArr.length > 0 ? '?' + searchArr.join('&') : '';
    var url = "".concat(INIT_URL).concat(path.startsWith('/') ? path : '/' + path).concat(searchStr);
    (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldSet */ .GG)(this, _TaroLocation_url, new _URL_js__WEBPACK_IMPORTED_MODULE_3__/* .TaroURLProvider */ .l(url), "f");
    this.trigger('__reset_history__', this.href);
  }
}, _TaroLocation_getPreValue = function _TaroLocation_getPreValue() {
  return (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f")._toRaw();
}, _TaroLocation_rollBack = function _TaroLocation_rollBack(href) {
  (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f").href = href;
}, _TaroLocation_recordHistory = function _TaroLocation_recordHistory() {
  this.trigger('__record_history__', this.href);
}, _TaroLocation_checkUrlChange = function _TaroLocation_checkUrlChange(preValue) {
  if ((0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_noCheckUrl, "f")) {
    return false;
  }
  var _classPrivateFieldGe = (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_url, "f")._toRaw(),
    protocol = _classPrivateFieldGe.protocol,
    hostname = _classPrivateFieldGe.hostname,
    port = _classPrivateFieldGe.port,
    pathname = _classPrivateFieldGe.pathname,
    search = _classPrivateFieldGe.search,
    hash = _classPrivateFieldGe.hash;
  // 跨域三要素不允许修改
  if (protocol !== preValue.protocol || hostname !== preValue.hostname || port !== preValue.port) {
    (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_rollBack).call(this, preValue.href);
    return false;
  }
  // pathname
  if (pathname !== preValue.pathname) {
    return true;
  }
  // search
  if (search !== preValue.search) {
    return true;
  }
  // hashchange
  if (hash !== preValue.hash) {
    (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_window, "f").trigger('hashchange');
    return true;
  }
  (0,tslib__WEBPACK_IMPORTED_MODULE_4__/* .__classPrivateFieldGet */ .gn)(this, _TaroLocation_instances, "m", _TaroLocation_rollBack).call(this, preValue.href);
  return false;
};
var Location =  false ? 0 : TaroLocation;
function generateFullUrl() {
  var val = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var origin = INIT_URL;
  if (/^[/?#]/.test(val)) {
    return origin + val;
  }
  return val;
}


/***/ }),

/***/ 5943:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   C: function() { return /* binding */ nav; }
/* harmony export */ });

var machine = 'Macintosh';
var arch = 'Intel Mac OS X 10_14_5';
var engine = 'AppleWebKit/534.36 (KHTML, like Gecko) NodeJS/v4.1.0 Chrome/76.0.3809.132 Safari/534.36';
var msg = '(' + machine + '; ' + arch + ') ' + engine;
var nav =  false ? 0 : {
  appCodeName: 'Mozilla',
  appName: 'Netscape',
  appVersion: '5.0 ' + msg,
  cookieEnabled: true,
  mimeTypes: [],
  onLine: true,
  platform: 'MacIntel',
  plugins: [],
  product: 'Taro',
  productSub: '20030107',
  userAgent: 'Mozilla/5.0 ' + msg,
  vendor: 'Joyent',
  vendorSub: ''
};


/***/ }),

/***/ 3363:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ny: function() { return /* binding */ _caf; },
/* harmony export */   er: function() { return /* binding */ _raf; },
/* harmony export */   tB: function() { return /* binding */ now; }
/* harmony export */ });
// https://github.com/myrne/performance-now
var now;
(function () {
  var loadTime;
  if (typeof performance !== 'undefined' && performance !== null && performance.now) {
    now = function now() {
      return performance.now();
    };
  } else if (Date.now) {
    loadTime = Date.now();
    now = function now() {
      return Date.now() - loadTime;
    };
  } else {
    loadTime = new Date().getTime();
    now = function now() {
      return new Date().getTime() - loadTime;
    };
  }
})();
var lastTime = 0;
// https://gist.github.com/paulirish/1579671
// https://gist.github.com/jalbam/5fe05443270fa6d8136238ec72accbc0
var _raf =  false ? 0 : function (callback) {
  var _now = now();
  var nextTime = Math.max(lastTime + 16, _now); // First time will execute it immediately but barely noticeable and performance is gained.
  return setTimeout(function () {
    callback(lastTime = nextTime);
  }, nextTime - _now);
};
var _caf =  false ? 0 : function (seed) {
  // fix https://github.com/NervJS/taro/issues/7749
  clearTimeout(seed);
};


/***/ }),

/***/ 7860:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UW: function() { return /* binding */ taroHistoryProvider; },
/* harmony export */   fC: function() { return /* binding */ taroLocationProvider; },
/* harmony export */   mw: function() { return /* binding */ taroWindowProvider; }
/* harmony export */ });
/* unused harmony export TaroWindow */
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(436);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(5501);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(7819);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(2709);
/* harmony import */ var _env_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(9260);
/* harmony import */ var _getComputedStyle_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7432);
/* harmony import */ var _history_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(1554);
/* harmony import */ var _location_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6079);
/* harmony import */ var _navigator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5943);
/* harmony import */ var _raf_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3363);














var TaroWindow = /*#__PURE__*/function (_Events) {
  function TaroWindow() {
    var _this;
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, TaroWindow);
    _this = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, TaroWindow);
    _this.navigator = _navigator_js__WEBPACK_IMPORTED_MODULE_2__/* .nav */ .C;
    _this.requestAnimationFrame = _raf_js__WEBPACK_IMPORTED_MODULE_3__/* .raf */ .er;
    _this.cancelAnimationFrame = _raf_js__WEBPACK_IMPORTED_MODULE_3__/* .caf */ .Ny;
    _this.getComputedStyle = _getComputedStyle_js__WEBPACK_IMPORTED_MODULE_4__/* .taroGetComputedStyleProvider */ .S;
    var globalProperties = [].concat((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(Object.getOwnPropertyNames(__webpack_require__.g || {})), (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(Object.getOwnPropertySymbols(__webpack_require__.g || {})));
    globalProperties.forEach(function (property) {
      if (property === 'atob' || property === 'document') return;
      if (!Object.prototype.hasOwnProperty.call(_this, property)) {
        // 防止小程序环境下，window 上的某些 get 属性在赋值时报错
        try {
          _this[property] = __webpack_require__.g[property];
        } catch (e) {
          if (false) {}
        }
      }
    });
    _this.Date || (_this.Date = Date);
    // 应用启动时，提供给需要读取历史信息的库使用
    _this.location = new _location_js__WEBPACK_IMPORTED_MODULE_6__/* .Location */ .a({
      window: _this
    });
    // @ts-ignore
    _this.history = new _history_js__WEBPACK_IMPORTED_MODULE_7__/* .History */ .B(_this.location, {
      window: _this
    });
    _this.initEvent();
    return _this;
  }
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .A)(TaroWindow, _Events);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A)(TaroWindow, [{
    key: "initEvent",
    value: function initEvent() {
      var _location = this.location;
      var _history = this.history;
      this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.INIT, function (pageId) {
        // 页面 onload，为该页面建立新的上下文信息
        _location.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.INIT, pageId);
      }, null);
      this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.RECOVER, function (pageId) {
        // 页面 onshow，恢复当前页面的上下文信息
        _location.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.RECOVER, pageId);
        _history.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.RECOVER, pageId);
      }, null);
      this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.RESTORE, function (pageId) {
        // 页面 onhide，缓存当前页面的上下文信息
        _location.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.RESTORE, pageId);
        _history.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.RESTORE, pageId);
      }, null);
      this.on(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.DESTROY, function (pageId) {
        // 页面 onunload，清除当前页面的上下文信息
        _location.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.DESTROY, pageId);
        _history.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_10__/* .CONTEXT_ACTIONS */ .oF.DESTROY, pageId);
      }, null);
    }
  }, {
    key: "document",
    get: function get() {
      return _env_js__WEBPACK_IMPORTED_MODULE_11__/* ["default"] */ .A.document;
    }
  }, {
    key: "addEventListener",
    value: function addEventListener(event, callback) {
      if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_12__/* .isString */ .Kg)(event)) return;
      this.on(event, callback, null);
    }
  }, {
    key: "removeEventListener",
    value: function removeEventListener(event, callback) {
      if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_12__/* .isString */ .Kg)(event)) return;
      this.off(event, callback, null);
    }
  }, {
    key: "setTimeout",
    value: function (_setTimeout) {
      function setTimeout() {
        return _setTimeout.apply(this, arguments);
      }
      setTimeout.toString = function () {
        return _setTimeout.toString();
      };
      return setTimeout;
    }(function () {
      return setTimeout.apply(void 0, arguments);
    })
  }, {
    key: "clearTimeout",
    value: function (_clearTimeout) {
      function clearTimeout() {
        return _clearTimeout.apply(this, arguments);
      }
      clearTimeout.toString = function () {
        return _clearTimeout.toString();
      };
      return clearTimeout;
    }(function () {
      return clearTimeout.apply(void 0, arguments);
    })
  }]);
}(_tarojs_shared__WEBPACK_IMPORTED_MODULE_13__/* .Events */ .s); // Note: 小程序端 vite 打包成 commonjs，const window = xxx 会报错，所以把 window 改为 taroWindowProvider，location 和 history 同理
var taroWindowProvider =  false ? 0 : _env_js__WEBPACK_IMPORTED_MODULE_11__/* ["default"] */ .A.window = new TaroWindow();
var taroLocationProvider = taroWindowProvider.location;
var taroHistoryProvider = taroWindowProvider.history;


/***/ }),

/***/ 2709:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $8: function() { return /* binding */ DOCUMENT_ELEMENT_NAME; },
/* harmony export */   $p: function() { return /* binding */ BODY; },
/* harmony export */   A: function() { return /* binding */ A; },
/* harmony export */   DO: function() { return /* binding */ SET_TIMEOUT; },
/* harmony export */   FY: function() { return /* binding */ DOCUMENT_FRAGMENT; },
/* harmony export */   GK: function() { return /* binding */ TIME_STAMP; },
/* harmony export */   HT: function() { return /* binding */ EVENT_CALLBACK_RESULT; },
/* harmony export */   IB: function() { return /* binding */ ON_READY; },
/* harmony export */   ID: function() { return /* binding */ ID; },
/* harmony export */   L_: function() { return /* binding */ FOCUS; },
/* harmony export */   M9: function() { return /* binding */ SET_DATA; },
/* harmony export */   MR: function() { return /* binding */ CONTAINER; },
/* harmony export */   Me: function() { return /* binding */ TARO_RUNTIME; },
/* harmony export */   OC: function() { return /* binding */ KEY_CODE; },
/* harmony export */   PD: function() { return /* binding */ PURE_VIEW; },
/* harmony export */   PL: function() { return /* binding */ CHANGE; },
/* harmony export */   QJ: function() { return /* binding */ CATCH_VIEW; },
/* harmony export */   Qg: function() { return /* binding */ VALUE; },
/* harmony export */   Qn: function() { return /* binding */ TARGET; },
/* harmony export */   Ru: function() { return /* binding */ CLICK_VIEW; },
/* harmony export */   Su: function() { return /* binding */ COMPILE_MODE; },
/* harmony export */   UX: function() { return /* binding */ BEHAVIORS; },
/* harmony export */   V0: function() { return /* binding */ UID; },
/* harmony export */   Vu: function() { return /* binding */ HOOKS_APP_ID; },
/* harmony export */   Vx: function() { return /* binding */ HEAD; },
/* harmony export */   XT: function() { return /* binding */ ON_HIDE; },
/* harmony export */   Y: function() { return /* binding */ STYLE; },
/* harmony export */   YK: function() { return /* binding */ COMMENT; },
/* harmony export */   Yb: function() { return /* binding */ PROPERTY_THRESHOLD; },
/* harmony export */   ZE: function() { return /* binding */ TYPE; },
/* harmony export */   _0: function() { return /* binding */ ON_SHOW; },
/* harmony export */   bO: function() { return /* binding */ INPUT; },
/* harmony export */   d_: function() { return /* binding */ EXTERNAL_CLASSES; },
/* harmony export */   fx: function() { return /* binding */ STATIC_VIEW; },
/* harmony export */   g3: function() { return /* binding */ HTML; },
/* harmony export */   gR: function() { return /* binding */ VIEW; },
/* harmony export */   lw: function() { return /* binding */ OPTIONS; },
/* harmony export */   m$: function() { return /* binding */ CURRENT_TARGET; },
/* harmony export */   n5: function() { return /* binding */ PROPS; },
/* harmony export */   nG: function() { return /* binding */ CONFIRM; },
/* harmony export */   oF: function() { return /* binding */ CONTEXT_ACTIONS; },
/* harmony export */   qb: function() { return /* binding */ CUSTOM_WRAPPER; },
/* harmony export */   qv: function() { return /* binding */ OBJECT; },
/* harmony export */   r7: function() { return /* binding */ ROOT_STR; },
/* harmony export */   tp: function() { return /* binding */ CLASS; },
/* harmony export */   uq: function() { return /* binding */ APP; },
/* harmony export */   vH: function() { return /* binding */ DATE; },
/* harmony export */   vx: function() { return /* binding */ TOUCHMOVE; },
/* harmony export */   x_: function() { return /* binding */ CATCHMOVE; },
/* harmony export */   zO: function() { return /* binding */ DATASET; },
/* harmony export */   zP: function() { return /* binding */ PAGE_INIT; },
/* harmony export */   zV: function() { return /* binding */ ON_LOAD; }
/* harmony export */ });
var PROPERTY_THRESHOLD = 2046;
var TARO_RUNTIME = 'Taro runtime';
var HOOKS_APP_ID = 'taro-app';
var SET_DATA = '小程序 setData';
var PAGE_INIT = '页面初始化';
var ROOT_STR = 'root';
var HTML = 'html';
var HEAD = 'head';
var BODY = 'body';
var APP = 'app';
var CONTAINER = 'container';
var DOCUMENT_ELEMENT_NAME = '#document';
var DOCUMENT_FRAGMENT = 'document-fragment';
var ID = 'id';
var UID = 'uid';
var CLASS = 'class';
var STYLE = 'style';
var FOCUS = 'focus';
var VIEW = 'view';
var STATIC_VIEW = 'static-view';
var PURE_VIEW = 'pure-view';
var CLICK_VIEW = 'click-view';
var PROPS = 'props';
var DATASET = 'dataset';
var OBJECT = 'object';
var VALUE = 'value';
var INPUT = 'input';
var CHANGE = 'change';
var CUSTOM_WRAPPER = 'custom-wrapper';
var TARGET = 'target';
var CURRENT_TARGET = 'currentTarget';
var TYPE = 'type';
var CONFIRM = 'confirm';
var TIME_STAMP = 'timeStamp';
var KEY_CODE = 'keyCode';
var TOUCHMOVE = 'touchmove';
var DATE = 'Date';
var SET_TIMEOUT = 'setTimeout';
var COMPILE_MODE = 'compileMode';
var CATCHMOVE = 'catchMove';
var CATCH_VIEW = 'catch-view';
var COMMENT = 'comment';
var ON_LOAD = 'onLoad';
var ON_READY = 'onReady';
var ON_SHOW = 'onShow';
var ON_HIDE = 'onHide';
var OPTIONS = 'options';
var EXTERNAL_CLASSES = 'externalClasses';
var EVENT_CALLBACK_RESULT = 'e_result';
var BEHAVIORS = 'behaviors';
var A = 'a';
// 页面上下文切换时的行为
var CONTEXT_ACTIONS;
(function (CONTEXT_ACTIONS) {
  CONTEXT_ACTIONS["INIT"] = "0";
  CONTEXT_ACTIONS["RESTORE"] = "1";
  CONTEXT_ACTIONS["RECOVER"] = "2";
  CONTEXT_ACTIONS["DESTROY"] = "3";
})(CONTEXT_ACTIONS || (CONTEXT_ACTIONS = {}));


/***/ }),

/***/ 5518:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   E: function() { return /* binding */ Current; },
/* harmony export */   n: function() { return /* binding */ getCurrentInstance; }
/* harmony export */ });
var Current = {
  app: null,
  router: null,
  page: null
};
var getCurrentInstance = function getCurrentInstance() {
  return Current;
};


/***/ }),

/***/ 1702:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  _: function() { return /* binding */ MutationObserver; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/utils.js
var utils = __webpack_require__(7225);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/mutation-observer/implements.js


var observers = [];
/**
 * The MutationObserver provides the ability
 * to watch for changes being made to the DOM tree.
 * It will invoke a specified callback function
 * when DOM changes occur.
 * @see https://dom.spec.whatwg.org/#mutationobserver
 * @see https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver
 */
var MutationObserverImpl = /*#__PURE__*/(/* unused pure expression or super */ null && (function () {
  function MutationObserverImpl(callback) {
    _classCallCheck(this, MutationObserverImpl);
    this.records = [];
    this.callback = callback;
  }
  /**
   * Configures the MutationObserver
   * to begin receiving notifications
   * through its callback function
   * when DOM changes matching the given options occur.
   *
   * Options matching is to be implemented.
   */
  return _createClass(MutationObserverImpl, [{
    key: "observe",
    value: function observe(target, options) {
      this.disconnect();
      this.target = target;
      this.options = options || {};
      observers.push(this);
    }
    /**
     * Stop the MutationObserver instance
     * from receiving further notifications
     * until and unless observe() is called again.
     */
  }, {
    key: "disconnect",
    value: function disconnect() {
      this.target = null;
      var index = observers.indexOf(this);
      if (index >= 0) {
        observers.splice(index, 1);
      }
    }
    /**
     * Removes all pending notifications
     * from the MutationObserver's notification queue
     * and returns them in a new Array of MutationRecord objects.
     */
  }, {
    key: "takeRecords",
    value: function takeRecords() {
      return this.records.splice(0, this.records.length);
    }
  }]);
}()));
/** Match two TaroNodes by sid. */
var sidMatches = function sidMatches(observerTarget, target) {
  return !!observerTarget && observerTarget.sid === (target === null || target === void 0 ? void 0 : target.sid);
};
var isConcerned = function isConcerned(record, options) {
  var characterData = options.characterData,
    characterDataOldValue = options.characterDataOldValue,
    attributes = options.attributes,
    attributeOldValue = options.attributeOldValue,
    childList = options.childList;
  switch (record.type) {
    case "characterData" /* MutationRecordType.CHARACTER_DATA */:
      if (characterData) {
        if (!characterDataOldValue) record.oldValue = null;
        return true;
      }
      return false;
    case "attributes" /* MutationRecordType.ATTRIBUTES */:
      if (attributes) {
        if (!attributeOldValue) record.oldValue = null;
        return true;
      }
      return false;
    case "childList" /* MutationRecordType.CHILD_LIST */:
      if (childList) {
        return true;
      }
      return false;
  }
};
var pendingMuatations = false;
function logMutation(observer, record) {
  observer.records.push(record);
  if (!pendingMuatations) {
    pendingMuatations = true;
    Promise.resolve().then(function () {
      pendingMuatations = false;
      observers.forEach(function (observer) {
        return observer.callback(observer.takeRecords());
      });
    });
  }
}
function recordMutation(record) {
  observers.forEach(function (observer) {
    var options = observer.options;
    for (var t = record.target; t; t = t.parentNode) {
      if (sidMatches(observer.target, t) && isConcerned(record, options)) {
        logMutation(observer, record);
        break;
      }
      if (!options.subtree) break;
    }
  });
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/mutation-observer/index.js




var MutationObserver = /*#__PURE__*/function () {
  function MutationObserver(callback) {
    (0,classCallCheck/* default */.A)(this, MutationObserver);
    if (false) {} else {
      if (false) {}
      this.core = {
        observe: utils/* noop */.lQ,
        disconnect: utils/* noop */.lQ,
        takeRecords: utils/* noop */.lQ
      };
    }
  }
  return (0,createClass/* default */.A)(MutationObserver, [{
    key: "observe",
    value: function observe() {
      var _this$core;
      (_this$core = this.core).observe.apply(_this$core, arguments);
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      this.core.disconnect();
    }
  }, {
    key: "takeRecords",
    value: function takeRecords() {
      return this.core.takeRecords();
    }
  }], [{
    key: "record",
    value: function record(_record) {
      recordMutation(_record);
    }
  }]);
}();


/***/ }),

/***/ 1582:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  $: function() { return /* binding */ TaroElement; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/callSuper.js + 2 modules
var callSuper = __webpack_require__(6919);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/superPropGet.js + 1 modules
var superPropGet = __webpack_require__(5311);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/superPropBase.js
var superPropBase = __webpack_require__(966);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/set.js


function set(e, r, t, o) {
  return set = "undefined" != typeof Reflect && Reflect.set ? Reflect.set : function (e, r, t, o) {
    var f,
      i = (0,superPropBase/* default */.A)(e, r);
    if (i) {
      if ((f = Object.getOwnPropertyDescriptor(i, r)).set) return f.set.call(o, t), !0;
      if (!f.writable) return !1;
    }
    if (f = Object.getOwnPropertyDescriptor(o, r)) {
      if (!f.writable) return !1;
      f.value = t, Object.defineProperty(o, r, f);
    } else (0,defineProperty/* default */.A)(o, r, t);
    return !0;
  }, set(e, r, t, o);
}
function _set(e, r, t, o, f) {
  if (!set(e, r, t, o || e) && f) throw new TypeError("failed to set property");
  return t;
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__(3954);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/superPropSet.js


function _superPropSet(t, e, o, r, p, f) {
  return _set((0,getPrototypeOf/* default */.A)(f ? t.prototype : t), e, o, r, p);
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/inherits.js
var inherits = __webpack_require__(5501);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/utils.js
var utils = __webpack_require__(7225);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/runtime-hooks.js
var runtime_hooks = __webpack_require__(6021);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/is.js
var is = __webpack_require__(7766);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/constants/index.js
var constants = __webpack_require__(2709);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/mutation-observer/index.js + 1 modules
var mutation_observer = __webpack_require__(1702);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/utils/index.js
var dist_utils = __webpack_require__(4733);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/class-list.js


var ClassList = /*#__PURE__*/function () {
  function ClassList(className, el) {
    var _this = this;
    (0,classCallCheck/* default */.A)(this, ClassList);
    this.tokenList = [];
    this.el = el;
    className.trim().split(/\s+/).forEach(function (token) {
      return _this.tokenList.push(token);
    });
  }
  return (0,createClass/* default */.A)(ClassList, [{
    key: "value",
    get: function get() {
      return this.toString();
    }
  }, {
    key: "length",
    get: function get() {
      return this.tokenList.length;
    }
  }, {
    key: "add",
    value: function add() {
      var index = 0;
      var updated = false;
      var tokens = arguments;
      var length = tokens.length;
      var tokenList = this.tokenList;
      do {
        var token = tokens[index];
        if (this.checkTokenIsValid(token) && !~tokenList.indexOf(token)) {
          tokenList.push(token);
          updated = true;
        }
      } while (++index < length);
      if (updated) {
        this._update();
      }
    }
  }, {
    key: "remove",
    value: function remove() {
      var i = 0;
      var updated = false;
      var tokens = arguments;
      var length = tokens.length;
      var tokenList = this.tokenList;
      do {
        var token = tokens[i] + '';
        if (!this.checkTokenIsValid(token)) continue;
        var index = tokenList.indexOf(token);
        if (~tokenList.indexOf(token)) {
          tokenList.splice(index, 1);
          updated = true;
        }
      } while (++i < length);
      if (updated) {
        this._update();
      }
    }
  }, {
    key: "contains",
    value: function contains(token) {
      if (!this.checkTokenIsValid(token)) return false;
      return !!~this.tokenList.indexOf(token);
    }
  }, {
    key: "toggle",
    value: function toggle(token, force) {
      var result = this.contains(token);
      var method = result ? force !== true && 'remove' : force !== false && 'add';
      if (method) {
        // @ts-ignore
        this[method](token);
      }
      if (force === true || force === false) {
        return force;
      } else {
        return !result;
      }
    }
  }, {
    key: "replace",
    value: function replace(token, replacement_token) {
      if (!this.checkTokenIsValid(token) || !this.checkTokenIsValid(replacement_token)) return;
      var index = this.tokenList.indexOf(token);
      if (~index) {
        this.tokenList.splice(index, 1, replacement_token);
        this._update();
      }
    }
  }, {
    key: "toString",
    value: function toString() {
      return this.tokenList.filter(function (v) {
        return v !== '';
      }).join(' ');
    }
  }, {
    key: "checkTokenIsValid",
    value: function checkTokenIsValid(token) {
      if (token === '' || /\s/.test(token)) return false;
      return true;
    }
  }, {
    key: "_update",
    value: function _update() {
      this.el.className = this.value;
    }
  }]);
}();

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/event-source.js + 3 modules
var event_source = __webpack_require__(5121);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/node.js + 1 modules
var node = __webpack_require__(3897);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/style.js + 2 modules
var style = __webpack_require__(636);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/tree.js
function returnTrue() {
  return true;
}
function treeToArray(root, predict) {
  var array = [];
  var filter = predict !== null && predict !== void 0 ? predict : returnTrue;
  var object = root;
  while (object) {
    if (object.nodeType === 1 /* NodeType.ELEMENT_NODE */ && filter(object)) {
      array.push(object);
    }
    object = following(object, root);
  }
  return array;
}
function following(el, root) {
  var firstChild = el.firstChild;
  var isElmentTypeValid = el.nodeType === 1 /* NodeType.ELEMENT_NODE */ || el.nodeType === 9 /* NodeType.DOCUMENT_NODE */;
  // 如果当前 el 不是 element 或 document 元素，则可以直接不递归他的子元素了
  if (firstChild && isElmentTypeValid) {
    return firstChild;
  }
  var current = el;
  do {
    if (current === root) {
      return null;
    }
    var nextSibling = current.nextSibling;
    if (nextSibling) {
      return nextSibling;
    }
    current = current.parentElement;
  } while (current);
  return null;
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/element.js















var TaroElement = /*#__PURE__*/function (_TaroNode) {
  function TaroElement() {
    var _this;
    (0,classCallCheck/* default */.A)(this, TaroElement);
    _this = (0,callSuper/* default */.A)(this, TaroElement);
    _this.props = {};
    _this.dataset = utils/* EMPTY_OBJ */.MZ;
    _this.nodeType = 1 /* NodeType.ELEMENT_NODE */;
    _this.style = new style/* Style */.O(_this);
    runtime_hooks/* hooks */.JL.call('patchElement', _this);
    return _this;
  }
  (0,inherits/* default */.A)(TaroElement, _TaroNode);
  return (0,createClass/* default */.A)(TaroElement, [{
    key: "_stopPropagation",
    value: function _stopPropagation(event) {
      // eslint-disable-next-line @typescript-eslint/no-this-alias
      var target = this;
      // eslint-disable-next-line no-cond-assign
      while (target = target.parentNode) {
        var listeners = target.__handlers[event.type];
        if (!(0,is/* isArray */.cy)(listeners)) {
          continue;
        }
        for (var i = listeners.length; i--;) {
          var l = listeners[i];
          l._stop = true;
        }
      }
    }
  }, {
    key: "id",
    get: function get() {
      return this.getAttribute(constants.ID);
    },
    set: function set(val) {
      this.setAttribute(constants.ID, val);
    }
  }, {
    key: "className",
    get: function get() {
      return this.getAttribute(constants/* CLASS */.tp) || '';
    },
    set: function set(val) {
      this.setAttribute(constants/* CLASS */.tp, val);
    }
  }, {
    key: "cssText",
    get: function get() {
      return this.getAttribute(constants/* STYLE */.Y) || '';
    }
  }, {
    key: "classList",
    get: function get() {
      return new ClassList(this.className, this);
    }
  }, {
    key: "children",
    get: function get() {
      return this.childNodes.filter(dist_utils/* isElement */.vq);
    }
  }, {
    key: "attributes",
    get: function get() {
      var props = this.props;
      var propKeys = Object.keys(props);
      var style = this.style.cssText;
      var attrs = propKeys.map(function (key) {
        return {
          name: key,
          value: props[key]
        };
      });
      return attrs.concat(style ? {
        name: constants/* STYLE */.Y,
        value: style
      } : []);
    }
  }, {
    key: "textContent",
    get: function get() {
      var text = '';
      var childNodes = this.childNodes;
      for (var i = 0; i < childNodes.length; i++) {
        text += childNodes[i].textContent;
      }
      return text;
    },
    set: function set(text) {
      _superPropSet(TaroElement, "textContent", text, this, 1, 1);
    }
  }, {
    key: "hasAttribute",
    value: function hasAttribute(qualifiedName) {
      return !(0,is/* isUndefined */.b0)(this.props[qualifiedName]);
    }
  }, {
    key: "hasAttributes",
    value: function hasAttributes() {
      return this.attributes.length > 0;
    }
  }, {
    key: "focus",
    get: function get() {
      return function () {
        this.setAttribute(constants/* FOCUS */.L_, true);
      };
    }
    // 兼容 Vue3，详情请见：https://github.com/NervJS/taro/issues/10579
    ,
    set: function set(value) {
      this.setAttribute(constants/* FOCUS */.L_, value);
    }
  }, {
    key: "blur",
    value: function blur() {
      this.setAttribute(constants/* FOCUS */.L_, false);
    }
  }, {
    key: "setAttribute",
    value: function setAttribute(qualifiedName, value) {
       false && 0;
      var isPureView = this.nodeName === constants/* VIEW */.gR && !(0,dist_utils/* isHasExtractProp */.Vg)(this) && !this.isAnyEventBinded();
      if (qualifiedName !== constants/* STYLE */.Y) {
        mutation_observer/* MutationObserver */._.record({
          target: this,
          type: "attributes" /* MutationRecordType.ATTRIBUTES */,
          attributeName: qualifiedName,
          oldValue: this.getAttribute(qualifiedName)
        });
      }
      switch (qualifiedName) {
        case constants/* STYLE */.Y:
          this.style.cssText = value;
          break;
        case constants.ID:
          if (this.uid !== this.sid) {
            // eventSource[sid] 永远保留，直到组件卸载
            // eventSource[uid] 可变
            event_source/* eventSource */.K.delete(this.uid);
          }
          value = String(value);
          this.props[qualifiedName] = this.uid = value;
          event_source/* eventSource */.K.set(value, this);
          break;
        default:
          this.props[qualifiedName] = value;
          if (qualifiedName.startsWith('data-')) {
            if (this.dataset === utils/* EMPTY_OBJ */.MZ) {
              this.dataset = Object.create(null);
            }
            this.dataset[(0,utils/* toCamelCase */.Cb)(qualifiedName.replace(/^data-/, ''))] = value;
          }
          break;
      }
      // Serialization
      if (!this._root) return;
      var componentsAlias = (0,dist_utils/* getComponentsAlias */.dg)();
      var _alias = componentsAlias[this.nodeName];
      var viewAlias = componentsAlias[constants/* VIEW */.gR]._num;
      var clickViewAlias = componentsAlias[constants/* CLICK_VIEW */.Ru]._num;
      var staticViewAlias = componentsAlias[constants/* STATIC_VIEW */.fx]._num;
      var catchViewAlias = componentsAlias[constants/* CATCH_VIEW */.QJ]._num;
      var _path = this._path;
      qualifiedName = (0,dist_utils/* shortcutAttr */.Oc)(qualifiedName);
      var qualifiedNameInCamelCase = (0,utils/* toCamelCase */.Cb)(qualifiedName);
      var payload = {
        path: "".concat(_path, ".").concat(qualifiedNameInCamelCase),
        value: (0,is/* isFunction */.Tn)(value) ? function () {
          return value;
        } : value
      };
      runtime_hooks/* hooks */.JL.call('modifySetAttrPayload', this, qualifiedName, payload, componentsAlias);
      if (_alias) {
        var qualifiedNameAlias = _alias[qualifiedNameInCamelCase] || qualifiedName;
        payload.path = "".concat(_path, ".").concat((0,utils/* toCamelCase */.Cb)(qualifiedNameAlias));
      }
      this.enqueueUpdate(payload);
      if (this.nodeName === constants/* VIEW */.gR) {
        if (qualifiedNameInCamelCase === constants/* CATCHMOVE */.x_) {
          // catchMove = true: catch-view
          // catchMove = false: view or click-view or static-view
          this.enqueueUpdate({
            path: "".concat(_path, ".", "nn" /* Shortcuts.NodeName */),
            value: value ? catchViewAlias : this.isOnlyClickBinded() && !(0,dist_utils/* isHasExtractProp */.Vg)(this) ? clickViewAlias : this.isAnyEventBinded() ? viewAlias : staticViewAlias
          });
        } else if (isPureView && (0,dist_utils/* isHasExtractProp */.Vg)(this)) {
          // pure-view => static-view
          this.enqueueUpdate({
            path: "".concat(_path, ".", "nn" /* Shortcuts.NodeName */),
            value: staticViewAlias
          });
        }
      }
    }
  }, {
    key: "removeAttribute",
    value: function removeAttribute(qualifiedName) {
      var isStaticView = this.nodeName === constants/* VIEW */.gR && (0,dist_utils/* isHasExtractProp */.Vg)(this) && !this.isAnyEventBinded();
      mutation_observer/* MutationObserver */._.record({
        target: this,
        type: "attributes" /* MutationRecordType.ATTRIBUTES */,
        attributeName: qualifiedName,
        oldValue: this.getAttribute(qualifiedName)
      });
      if (qualifiedName === constants/* STYLE */.Y) {
        this.style.cssText = '';
      } else {
        var isInterrupt = runtime_hooks/* hooks */.JL.call('onRemoveAttribute', this, qualifiedName);
        if (isInterrupt) {
          return;
        }
        if (!this.props.hasOwnProperty(qualifiedName)) {
          return;
        }
        delete this.props[qualifiedName];
      }
      // Serialization
      if (!this._root) return;
      var componentsAlias = (0,dist_utils/* getComponentsAlias */.dg)();
      var _alias = componentsAlias[this.nodeName];
      var viewAlias = componentsAlias[constants/* VIEW */.gR]._num;
      var staticViewAlias = componentsAlias[constants/* STATIC_VIEW */.fx]._num;
      var pureViewAlias = componentsAlias[constants/* PURE_VIEW */.PD]._num;
      var clickViewAlias = componentsAlias[constants/* CLICK_VIEW */.Ru]._num;
      var _path = this._path;
      qualifiedName = (0,dist_utils/* shortcutAttr */.Oc)(qualifiedName);
      var qualifiedNameInCamelCase = (0,utils/* toCamelCase */.Cb)(qualifiedName);
      var payload = {
        path: "".concat(_path, ".").concat(qualifiedNameInCamelCase),
        value: ''
      };
      runtime_hooks/* hooks */.JL.call('modifyRmAttrPayload', this, qualifiedName, payload, componentsAlias);
      if (_alias) {
        var qualifiedNameAlias = _alias[qualifiedNameInCamelCase] || qualifiedName;
        payload.path = "".concat(_path, ".").concat((0,utils/* toCamelCase */.Cb)(qualifiedNameAlias));
      }
      this.enqueueUpdate(payload);
      if (this.nodeName === constants/* VIEW */.gR) {
        if (qualifiedNameInCamelCase === constants/* CATCHMOVE */.x_) {
          // catch-view => view or click-view or static-view or pure-view
          this.enqueueUpdate({
            path: "".concat(_path, ".", "nn" /* Shortcuts.NodeName */),
            value: this.isOnlyClickBinded() && !(0,dist_utils/* isHasExtractProp */.Vg)(this) ? clickViewAlias : this.isAnyEventBinded() ? viewAlias : (0,dist_utils/* isHasExtractProp */.Vg)(this) ? staticViewAlias : pureViewAlias
          });
        } else if (isStaticView && !(0,dist_utils/* isHasExtractProp */.Vg)(this)) {
          // static-view => pure-view
          this.enqueueUpdate({
            path: "".concat(_path, ".", "nn" /* Shortcuts.NodeName */),
            value: pureViewAlias
          });
        }
      }
    }
  }, {
    key: "getAttribute",
    value: function getAttribute(qualifiedName) {
      var attr = qualifiedName === constants/* STYLE */.Y ? this.style.cssText : this.props[qualifiedName];
      return attr !== null && attr !== void 0 ? attr : '';
    }
  }, {
    key: "getElementsByTagName",
    value: function getElementsByTagName(tagName) {
      var _this2 = this;
      return treeToArray(this, function (el) {
        return el.nodeName === tagName || tagName === '*' && _this2 !== el;
      });
    }
  }, {
    key: "getElementsByClassName",
    value: function getElementsByClassName(className) {
      var classNames = className.trim().split(/\s+/);
      return treeToArray(this, function (el) {
        var classList = el.classList;
        return classNames.every(function (c) {
          return classList.contains(c);
        });
      });
    }
  }, {
    key: "dispatchEvent",
    value: function dispatchEvent(event) {
      var cancelable = event.cancelable;
      var listeners = this.__handlers[event.type];
      if (!(0,is/* isArray */.cy)(listeners)) {
        return false;
      }
      for (var i = listeners.length; i--;) {
        var listener = listeners[i];
        var result = void 0;
        if (listener._stop) {
          listener._stop = false;
        } else {
          runtime_hooks/* hooks */.JL.call('modifyDispatchEvent', event, this);
          result = listener.call(this, event);
        }
        if ((result === false || event._end) && cancelable) {
          event.defaultPrevented = true;
        }
        if (!(0,is/* isUndefined */.b0)(result) && event.mpEvent) {
          var res = runtime_hooks/* hooks */.JL.call('modifyTaroEventReturn', this, event, result);
          if (res) {
            event.mpEvent[constants/* EVENT_CALLBACK_RESULT */.HT] = result;
          }
        }
        if (event._end && event._stop) {
          break;
        }
      }
      if (event._stop) {
        this._stopPropagation(event);
      }
      return listeners != null;
    }
  }, {
    key: "addEventListener",
    value: function addEventListener(type, handler, options) {
      var name = this.nodeName;
      var SPECIAL_NODES = runtime_hooks/* hooks */.JL.call('getSpecialNodes');
      var sideEffect = true;
      if ((0,is/* isObject */.Gv)(options) && options.sideEffect === false) {
        sideEffect = false;
        delete options.sideEffect;
      }
      runtime_hooks/* hooks */.JL.call('modifyAddEventListener', this, sideEffect, dist_utils/* getComponentsAlias */.dg);
      if (sideEffect !== false && !this.isAnyEventBinded() && SPECIAL_NODES.indexOf(name) > -1) {
        var componentsAlias = (0,dist_utils/* getComponentsAlias */.dg)();
        var alias = componentsAlias[name]._num;
        this.enqueueUpdate({
          path: "".concat(this._path, ".", "nn" /* Shortcuts.NodeName */),
          value: alias
        });
      }
      (0,superPropGet/* default */.A)(TaroElement, "addEventListener", this, 3)([type, handler, options]);
    }
  }, {
    key: "removeEventListener",
    value: function removeEventListener(type, handler) {
      var sideEffect = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
      (0,superPropGet/* default */.A)(TaroElement, "removeEventListener", this, 3)([type, handler]);
      var name = this.nodeName;
      var SPECIAL_NODES = runtime_hooks/* hooks */.JL.call('getSpecialNodes');
      runtime_hooks/* hooks */.JL.call('modifyRemoveEventListener', this, sideEffect, dist_utils/* getComponentsAlias */.dg);
      if (sideEffect !== false && !this.isAnyEventBinded() && SPECIAL_NODES.indexOf(name) > -1) {
        var componentsAlias = (0,dist_utils/* getComponentsAlias */.dg)();
        var value = (0,dist_utils/* isHasExtractProp */.Vg)(this) ? "static-".concat(name) : "pure-".concat(name);
        var valueAlias = componentsAlias[value]._num;
        this.enqueueUpdate({
          path: "".concat(this._path, ".", "nn" /* Shortcuts.NodeName */),
          value: valueAlias
        });
      }
    }
  }], [{
    key: "extend",
    value: function extend(methodName, options) {
      (0,dist_utils/* extend */.X$)(TaroElement, methodName, options);
    }
  }]);
}(node/* TaroNode */.X);


/***/ }),

/***/ 5121:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  K: function() { return /* binding */ eventSource; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/callSuper.js + 2 modules
var callSuper = __webpack_require__(6919);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/inherits.js
var inherits = __webpack_require__(5501);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__(3954);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
var setPrototypeOf = __webpack_require__(3662);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/isNativeFunction.js
function _isNativeFunction(t) {
  try {
    return -1 !== Function.toString.call(t).indexOf("[native code]");
  } catch (n) {
    return "function" == typeof t;
  }
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/isNativeReflectConstruct.js
var isNativeReflectConstruct = __webpack_require__(2176);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/construct.js


function _construct(t, e, r) {
  if ((0,isNativeReflectConstruct/* default */.A)()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && (0,setPrototypeOf/* default */.A)(p, r.prototype), p;
}

;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/wrapNativeSuper.js




function _wrapNativeSuper(t) {
  var r = "function" == typeof Map ? new Map() : void 0;
  return _wrapNativeSuper = function _wrapNativeSuper(t) {
    if (null === t || !_isNativeFunction(t)) return t;
    if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
    if (void 0 !== r) {
      if (r.has(t)) return r.get(t);
      r.set(t, Wrapper);
    }
    function Wrapper() {
      return _construct(t, arguments, (0,getPrototypeOf/* default */.A)(this).constructor);
    }
    return Wrapper.prototype = Object.create(t.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }), (0,setPrototypeOf/* default */.A)(Wrapper, t);
  }, _wrapNativeSuper(t);
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/event-source.js





var EventSource = /*#__PURE__*/function (_Map) {
  function EventSource() {
    (0,classCallCheck/* default */.A)(this, EventSource);
    return (0,callSuper/* default */.A)(this, EventSource, arguments);
  }
  (0,inherits/* default */.A)(EventSource, _Map);
  return (0,createClass/* default */.A)(EventSource, [{
    key: "removeNode",
    value: function removeNode(child) {
      var sid = child.sid,
        uid = child.uid;
      this.delete(sid);
      if (uid !== sid && uid) this.delete(uid);
    }
  }, {
    key: "removeNodeTree",
    value: function removeNodeTree(child) {
      var _this = this;
      this.removeNode(child);
      var childNodes = child.childNodes;
      childNodes.forEach(function (node) {
        return _this.removeNodeTree(node);
      });
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Map));
var eventSource = new EventSource();


/***/ }),

/***/ 6696:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $r: function() { return /* binding */ eventHandler; },
/* harmony export */   F1: function() { return /* binding */ eventHandlerTTDom; },
/* harmony export */   Nd: function() { return /* binding */ TaroEvent; },
/* harmony export */   lh: function() { return /* binding */ createEvent; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2901);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7225);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6021);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2709);
/* harmony import */ var _env_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9260);
/* harmony import */ var _utils_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(4733);







// Taro 事件对象。以 Web 标准的事件对象为基础，加入小程序事件对象中携带的部分信息，并模拟实现事件冒泡。
var TaroEvent = /*#__PURE__*/function () {
  function TaroEvent(type, opts, event) {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, TaroEvent);
    this._stop = false;
    this._end = false;
    this.defaultPrevented = false;
    // Mouse Event botton property, it's used in 3rd lib, like react-router. default 0 in general
    this.button = 0;
    // timestamp can either be hi-res ( relative to page load) or low-res (relative to UNIX epoch)
    // here use hi-res timestamp
    this.timeStamp = Date.now();
    this.type = type.toLowerCase();
    this.mpEvent = event;
    this.bubbles = Boolean(opts && opts.bubbles);
    this.cancelable = Boolean(opts && opts.cancelable);
  }
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(TaroEvent, [{
    key: "stopPropagation",
    value: function stopPropagation() {
      this._stop = true;
    }
  }, {
    key: "stopImmediatePropagation",
    value: function stopImmediatePropagation() {
      this._end = this._stop = true;
    }
  }, {
    key: "preventDefault",
    value: function preventDefault() {
      this.defaultPrevented = true;
    }
  }, {
    key: "target",
    get: function get() {
      var _a, _b, _c, _d, _e;
      var cacheTarget = this.cacheTarget;
      if (!cacheTarget) {
        var target = Object.create(((_a = this.mpEvent) === null || _a === void 0 ? void 0 : _a.target) || null);
        var currentEle = _env_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A.document.getElementById(((_b = target.dataset) === null || _b === void 0 ? void 0 : _b.sid) || target.id || null);
        // Note：优先判断冒泡场景alipay的targetDataset的sid, 不然冒泡场景target属性吐出不对，其余拿取当前绑定id
        var element = _env_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A.document.getElementById(((_c = target.targetDataset) === null || _c === void 0 ? void 0 : _c.sid) || ((_d = target.dataset) === null || _d === void 0 ? void 0 : _d.sid) || target.id || null);
        target.dataset = Object.assign(Object.assign({}, currentEle !== null ? currentEle.dataset : _tarojs_shared__WEBPACK_IMPORTED_MODULE_3__/* .EMPTY_OBJ */ .MZ), element !== null ? element.dataset : _tarojs_shared__WEBPACK_IMPORTED_MODULE_3__/* .EMPTY_OBJ */ .MZ);
        for (var key in (_e = this.mpEvent) === null || _e === void 0 ? void 0 : _e.detail) {
          target[key] = this.mpEvent.detail[key];
        }
        this.cacheTarget = target;
        return target;
      } else {
        return cacheTarget;
      }
    }
  }, {
    key: "currentTarget",
    get: function get() {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      var cacheCurrentTarget = this.cacheCurrentTarget;
      if (!cacheCurrentTarget) {
        var doc = _env_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A.document;
        var currentTarget = Object.create(((_a = this.mpEvent) === null || _a === void 0 ? void 0 : _a.currentTarget) || null);
        var element = doc.getElementById(((_b = currentTarget.dataset) === null || _b === void 0 ? void 0 : _b.sid) || currentTarget.id || null);
        var targetElement = doc.getElementById(((_e = (_d = (_c = this.mpEvent) === null || _c === void 0 ? void 0 : _c.target) === null || _d === void 0 ? void 0 : _d.dataset) === null || _e === void 0 ? void 0 : _e.sid) || ((_g = (_f = this.mpEvent) === null || _f === void 0 ? void 0 : _f.target) === null || _g === void 0 ? void 0 : _g.id) || null);
        if (element === null || element && element === targetElement) {
          this.cacheCurrentTarget = this.target;
          return this.target;
        }
        currentTarget.dataset = element.dataset;
        for (var key in (_h = this.mpEvent) === null || _h === void 0 ? void 0 : _h.detail) {
          currentTarget[key] = this.mpEvent.detail[key];
        }
        this.cacheCurrentTarget = currentTarget;
        return currentTarget;
      } else {
        return cacheCurrentTarget;
      }
    }
  }]);
}();
function createEvent(event, node) {
  if (typeof event === 'string') {
    // For Vue3 using document.createEvent
    return new TaroEvent(event, {
      bubbles: true,
      cancelable: true
    });
  }
  var domEv = new TaroEvent(event.type, {
    bubbles: true,
    cancelable: true
  }, event);
  for (var key in event) {
    if (key === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CURRENT_TARGET */ .m$ || key === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .TARGET */ .Qn || key === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .TYPE */ .ZE || key === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .TIME_STAMP */ .GK) {
      continue;
    } else {
      domEv[key] = event[key];
    }
  }
  if (domEv.type === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CONFIRM */ .nG && (node === null || node === void 0 ? void 0 : node.nodeName) === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .INPUT */ .bO) {
    // eslint-disable-next-line dot-notation
    domEv[_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .KEY_CODE */ .OC] = 13;
  }
  return domEv;
}
var eventsBatch = {};
function getEventCBResult(event) {
  var result = event[_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .EVENT_CALLBACK_RESULT */ .HT];
  if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_5__/* .isUndefined */ .b0)(result)) {
    delete event[_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .EVENT_CALLBACK_RESULT */ .HT];
  }
  return result;
}
// 小程序的事件代理回调函数
function eventHandler(event) {
  var _a, _b;
  // Note: ohos 上事件没有设置 type、detail 类型 setter 方法，且部分事件（例如 load 等）缺失 target 导致事件错误
  event.type === undefined && Object.defineProperty(event, 'type', {
    value: event._type // ohos only
  });
  event.detail === undefined && Object.defineProperty(event, 'detail', {
    value: event._detail || Object.assign({}, event) // ohos only
  });
  event.currentTarget = event.currentTarget || event.target || Object.assign({}, event);
  _tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.call('modifyMpEventImpl', event);
  var currentTarget = event.currentTarget;
  var id = ((_a = currentTarget.dataset) === null || _a === void 0 ? void 0 : _a.sid /** sid */) || currentTarget.id /** uid */ || ((_b = event.detail) === null || _b === void 0 ? void 0 : _b.id) || '';
  var node = _env_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A.document.getElementById(id);
  if (node) {
    var dispatch = function dispatch() {
      var e = createEvent(event, node);
      _tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.call('modifyTaroEvent', e, node);
      _tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.call('dispatchTaroEvent', e, node);
      _tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.call('dispatchTaroEventFinish', e, node);
    };
    if (_tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.isExist('batchedEventUpdates')) {
      var type = event.type;
      if (!_tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.call('isBubbleEvents', type) || !(0,_utils_index_js__WEBPACK_IMPORTED_MODULE_7__/* .isParentBound */ .Bv)(node, type) || type === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .TOUCHMOVE */ .vx && !!node.props.catchMove) {
        // 最上层组件统一 batchUpdate
        _tarojs_shared__WEBPACK_IMPORTED_MODULE_6__/* .hooks */ .JL.call('batchedEventUpdates', function () {
          if (eventsBatch[type]) {
            eventsBatch[type].forEach(function (fn) {
              return fn();
            });
            delete eventsBatch[type];
          }
          dispatch();
        });
        return getEventCBResult(event);
      } else {
        // 如果上层组件也有绑定同类型的组件，委托给上层组件调用事件回调
        (eventsBatch[type] || (eventsBatch[type] = [])).push(dispatch);
      }
    } else {
      dispatch();
      return getEventCBResult(event);
    }
  }
}
function eventHandlerTTDom(ele, listener, event) {
  Object.assign(event, {
    mpEvent: event,
    bubbles: true,
    cancelable: true
  });
  listener(event, ele);
}


/***/ }),

/***/ 8480:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Z: function() { return /* binding */ FormElement; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_superPropGet_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(5311);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5501);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2709);
/* harmony import */ var _element_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(1582);







var FormElement = /*#__PURE__*/function (_TaroElement) {
  function FormElement() {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, FormElement);
    return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, FormElement, arguments);
  }
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(FormElement, _TaroElement);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)(FormElement, [{
    key: "type",
    get: function get() {
      var _a;
      return (_a = this.props[_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .TYPE */ .ZE]) !== null && _a !== void 0 ? _a : '';
    },
    set: function set(val) {
      this.setAttribute(_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .TYPE */ .ZE, val);
    }
  }, {
    key: "value",
    get: function get() {
      // eslint-disable-next-line dot-notation
      var val = this.props[_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .VALUE */ .Qg];
      return val == null ? '' : val;
    },
    set: function set(val) {
      this.setAttribute(_constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .VALUE */ .Qg, val);
    }
  }, {
    key: "dispatchEvent",
    value: function dispatchEvent(event) {
      if (event.mpEvent) {
        var val = event.mpEvent.detail.value;
        if (event.type === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .CHANGE */ .PL) {
          this.props.value = val;
        } else if (event.type === _constants_index_js__WEBPACK_IMPORTED_MODULE_4__/* .INPUT */ .bO) {
          // Web 规范中表单组件的 value 应该跟着输入改变
          // 只是改 this.props.value 的话不会进行 setData，因此这里修改 this.value。
          // 只测试了 React、Vue3 input 组件的 onInput 事件，onChange 事件不确定有没有副作用，所以暂不修改。
          this.value = val;
        }
      }
      return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_superPropGet_js__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(FormElement, "dispatchEvent", this, 3)([event]);
    }
  }]);
}(_element_js__WEBPACK_IMPORTED_MODULE_6__/* .TaroElement */ .$);


/***/ }),

/***/ 3897:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  X: function() { return /* binding */ TaroNode; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/callSuper.js + 2 modules
var callSuper = __webpack_require__(6919);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/inherits.js
var inherits = __webpack_require__(5501);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/utils.js
var utils = __webpack_require__(7225);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/runtime-hooks.js
var runtime_hooks = __webpack_require__(6021);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/constants/index.js
var constants = __webpack_require__(2709);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/mutation-observer/index.js + 1 modules
var mutation_observer = __webpack_require__(1702);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/env.js
var env = __webpack_require__(9260);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/hydrate.js
var hydrate = __webpack_require__(8132);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/utils/index.js
var dist_utils = __webpack_require__(4733);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/event-source.js + 3 modules
var event_source = __webpack_require__(5121);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/is.js
var is = __webpack_require__(7766);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/event-target.js




var TaroEventTarget = /*#__PURE__*/function () {
  function TaroEventTarget() {
    (0,classCallCheck/* default */.A)(this, TaroEventTarget);
    this.__handlers = {};
  }
  return (0,createClass/* default */.A)(TaroEventTarget, [{
    key: "addEventListener",
    value: function addEventListener(type, handler, options) {
      type = type.toLowerCase();
      runtime_hooks/* hooks */.JL.call('onAddEvent', type, handler, options, this);
      if (type === 'regionchange') {
        // map 组件的 regionchange 事件非常特殊，详情：https://github.com/NervJS/taro/issues/5766
        this.addEventListener('begin', handler, options);
        this.addEventListener('end', handler, options);
        return;
      }
      var isCapture = Boolean(options);
      var isOnce = false;
      if ((0,is/* isObject */.Gv)(options)) {
        isCapture = Boolean(options.capture);
        isOnce = Boolean(options.once);
      }
      if (isOnce) {
        var _wrapper = function wrapper() {
          handler.apply(this, arguments); // this 指向 Element
          this.removeEventListener(type, _wrapper);
        };
        this.addEventListener(type, _wrapper, Object.assign(Object.assign({}, options), {
          once: false
        }));
        return;
      }
       false && 0;
      // 某些框架，如 PReact 有委托的机制，handler 始终是同一个函数
      // 这会导致多层停止冒泡失败：view -> view(handler.stop = false) -> view(handler.stop = true)
      // 这样解决：view -> view(handlerA.stop = false) -> view(handlerB.stop = false)
      // 因此每次绑定事件都新建一个函数，如果带来了性能问题，可以把这段逻辑抽取到 PReact 插件中。
      var oldHandler = handler;
      handler = function handler() {
        return oldHandler.apply(this, arguments); // this 指向 Element
      };
      handler.oldHandler = oldHandler;
      var handlers = this.__handlers[type];
      if ((0,is/* isArray */.cy)(handlers)) {
        handlers.push(handler);
      } else {
        this.__handlers[type] = [handler];
      }
    }
  }, {
    key: "removeEventListener",
    value: function removeEventListener(type, handler) {
      type = type.toLowerCase();
      if (type === 'regionchange') {
        // map 组件的 regionchange 事件非常特殊，详情：https://github.com/NervJS/taro/issues/5766
        this.removeEventListener('begin', handler);
        this.removeEventListener('end', handler);
        return;
      }
      if (!handler) {
        return;
      }
      var handlers = this.__handlers[type];
      if (!(0,is/* isArray */.cy)(handlers)) {
        return;
      }
      var index = handlers.findIndex(function (item) {
        if (item === handler || item.oldHandler === handler) return true;
      });
       false && 0;
      handlers.splice(index, 1);
    }
  }, {
    key: "isAnyEventBinded",
    value: function isAnyEventBinded() {
      var handlers = this.__handlers;
      var isAnyEventBinded = Object.keys(handlers).find(function (key) {
        return handlers[key].length;
      });
      return Boolean(isAnyEventBinded);
    }
  }, {
    key: "isOnlyClickBinded",
    value: function isOnlyClickBinded() {
      var handlers = this.__handlers;
      var isOnlyClickBinded = handlers.tap && Object.keys(handlers).length === 1;
      return Boolean(isOnlyClickBinded);
    }
  }]);
}();

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/node.js












var CHILDNODES = "cn" /* Shortcuts.Childnodes */;
var nodeId = (0,dist_utils/* incrementId */.F$)();
var TaroNode = /*#__PURE__*/function (_TaroEventTarget) {
  function TaroNode() {
    var _this;
    (0,classCallCheck/* default */.A)(this, TaroNode);
    _this = (0,callSuper/* default */.A)(this, TaroNode);
    _this.parentNode = null;
    _this.childNodes = [];
    _this.hydrate = function (node) {
      return function () {
        return (0,hydrate/* hydrate */.Q)(node);
      };
    };
    _this.uid = '_' + nodeId(); // dom 节点 id，开发者可修改
    _this.sid = _this.uid; // dom 节点全局唯一 id，不可被修改
    event_source/* eventSource */.K.set(_this.sid, _this);
    return _this;
  }
  (0,inherits/* default */.A)(TaroNode, _TaroEventTarget);
  return (0,createClass/* default */.A)(TaroNode, [{
    key: "updateChildNodes",
    value: function updateChildNodes(isClean) {
      var _this2 = this;
      var cleanChildNodes = function cleanChildNodes() {
        return [];
      };
      var rerenderChildNodes = function rerenderChildNodes() {
        var childNodes = _this2.childNodes.filter(function (node) {
          return !(0,dist_utils/* isComment */.Cn)(node);
        });
        return childNodes.map(hydrate/* hydrate */.Q);
      };
      this.enqueueUpdate({
        path: "".concat(this._path, ".").concat(CHILDNODES),
        value: isClean ? cleanChildNodes : rerenderChildNodes
      });
    }
  }, {
    key: "updateSingleChild",
    value: function updateSingleChild(index) {
      var _this3 = this;
      this.childNodes.forEach(function (child, childIndex) {
        if ((0,dist_utils/* isComment */.Cn)(child)) return;
        if (index && childIndex < index) return;
        _this3.enqueueUpdate({
          path: child._path,
          value: _this3.hydrate(child)
        });
      });
    }
  }, {
    key: "_root",
    get: function get() {
      var _a;
      return ((_a = this.parentNode) === null || _a === void 0 ? void 0 : _a._root) || null;
    }
  }, {
    key: "findIndex",
    value: function findIndex(refChild) {
      var index = this.childNodes.indexOf(refChild);
      (0,utils/* ensure */.D8)(index !== -1, 'The node to be replaced is not a child of this node.');
      return index;
    }
  }, {
    key: "_path",
    get: function get() {
      var parentNode = this.parentNode;
      if (parentNode) {
        // 计算路径时，先过滤掉 comment 节点
        var list = parentNode.childNodes.filter(function (node) {
          return !(0,dist_utils/* isComment */.Cn)(node);
        });
        var indexOfNode = list.indexOf(this);
        var index = runtime_hooks/* hooks */.JL.call('getPathIndex', indexOfNode);
        return "".concat(parentNode._path, ".").concat(CHILDNODES, ".").concat(index);
      }
      return '';
    }
  }, {
    key: "nextSibling",
    get: function get() {
      var parentNode = this.parentNode;
      return (parentNode === null || parentNode === void 0 ? void 0 : parentNode.childNodes[parentNode.findIndex(this) + 1]) || null;
    }
  }, {
    key: "previousSibling",
    get: function get() {
      var parentNode = this.parentNode;
      return (parentNode === null || parentNode === void 0 ? void 0 : parentNode.childNodes[parentNode.findIndex(this) - 1]) || null;
    }
  }, {
    key: "parentElement",
    get: function get() {
      var parentNode = this.parentNode;
      if ((parentNode === null || parentNode === void 0 ? void 0 : parentNode.nodeType) === 1 /* NodeType.ELEMENT_NODE */) {
        return parentNode;
      }
      return null;
    }
  }, {
    key: "firstChild",
    get: function get() {
      return this.childNodes[0] || null;
    }
  }, {
    key: "lastChild",
    get: function get() {
      var childNodes = this.childNodes;
      return childNodes[childNodes.length - 1] || null;
    }
    /**
     * @textContent 目前只能置空子元素
     * @TODO 等待完整 innerHTML 实现
     */
    // eslint-disable-next-line accessor-pairs
  }, {
    key: "textContent",
    set: function set(text) {
      var removedNodes = this.childNodes.slice();
      var addedNodes = [];
      // Handle old children' data structure & ref
      while (this.firstChild) {
        this.removeChild(this.firstChild, {
          doUpdate: false
        });
      }
      if (text === '') {
        this.updateChildNodes(true);
      } else {
        var newText = env/* default */.A.document.createTextNode(text);
        addedNodes.push(newText);
        this.appendChild(newText);
        this.updateChildNodes();
      }
      // @Todo: appendChild 会多触发一次
      mutation_observer/* MutationObserver */._.record({
        type: "childList" /* MutationRecordType.CHILD_LIST */,
        target: this,
        removedNodes: removedNodes,
        addedNodes: addedNodes
      });
    }
    /**
     * @doc https://developer.mozilla.org/zh-CN/docs/Web/API/Node/insertBefore
     * @scenario
     * [A,B,C]
     *   1. insert D before C, D has no parent
     *   2. insert D before C, D has the same parent of C
     *   3. insert D before C, D has the different parent of C
     */
  }, {
    key: "insertBefore",
    value: function insertBefore(newChild, refChild, isReplace) {
      var _this4 = this;
      if (newChild.nodeName === constants/* DOCUMENT_FRAGMENT */.FY) {
        newChild.childNodes.reduceRight(function (previousValue, currentValue) {
          _this4.insertBefore(currentValue, previousValue);
          return currentValue;
        }, refChild);
        return newChild;
      }
      // Parent release newChild
      //   - cleanRef: false (No need to clean eventSource, because newChild is about to be inserted)
      //   - update: true (Need to update parent.childNodes, because parent.childNodes is reordered)
      newChild.remove({
        cleanRef: false
      });
      var index = 0;
      // Data structure
      newChild.parentNode = this;
      if (refChild) {
        // insertBefore & replaceChild
        index = this.findIndex(refChild);
        this.childNodes.splice(index, 0, newChild);
      } else {
        // appendChild
        this.childNodes.push(newChild);
      }
      var childNodesLength = this.childNodes.length;
      // Serialization
      if (this._root) {
        if (!refChild) {
          // appendChild
          var isOnlyChild = childNodesLength === 1;
          if (isOnlyChild) {
            this.updateChildNodes();
          } else {
            this.enqueueUpdate({
              path: newChild._path,
              value: this.hydrate(newChild)
            });
          }
        } else if (isReplace) {
          // replaceChild
          this.enqueueUpdate({
            path: newChild._path,
            value: this.hydrate(newChild)
          });
        } else {
          // insertBefore 有两种更新模式
          // 比方说有 A B C 三个节点，现在要在 C 前插入 D
          // 1. 插入 D，然后更新整个父节点的 childNodes 数组
          // setData({ cn: [A, B, D, C] })
          // 2. 插入 D，然后更新 D 以及 D 之后每个节点的数据
          // setData ({
          //   cn.[2]: D,
          //   cn.[3]: C,
          // })
          // 由于微信解析 ’cn.[2]‘ 这些路径的时候也需要消耗时间，
          // 所以根据 insertBefore 插入的位置来做不同的处理
          var mark = childNodesLength * 2 / 3;
          if (mark > index) {
            // 如果 insertBefore 的位置在 childNodes 的 2/3 前，则为了避免解析路径消耗过多的时间，采用第一种方式
            this.updateChildNodes();
          } else {
            // 如果 insertBefore 的位置在 childNodes 的 2/3 之后，则采用第二种方式，避免 childNodes 的全量更新
            this.updateSingleChild(index);
          }
        }
      }
      mutation_observer/* MutationObserver */._.record({
        type: "childList" /* MutationRecordType.CHILD_LIST */,
        target: this,
        addedNodes: [newChild],
        removedNodes: isReplace ? [refChild] /** replaceChild */ : [],
        nextSibling: isReplace ? refChild.nextSibling /** replaceChild */ : refChild || null,
        /** insertBefore & appendChild */
        previousSibling: newChild.previousSibling
      });
      return newChild;
    }
    /**
     * @doc https://developer.mozilla.org/zh-CN/docs/Web/API/Node/appendChild
     * @scenario
     * [A,B,C]
     *   1. append C, C has no parent
     *   2. append C, C has the same parent of B
     *   3. append C, C has the different parent of B
     */
  }, {
    key: "appendChild",
    value: function appendChild(newChild) {
      return this.insertBefore(newChild);
    }
    /**
     * @doc https://developer.mozilla.org/zh-CN/docs/Web/API/Node/replaceChild
     * @scenario
     * [A,B,C]
     *   1. replace B with C, C has no parent
     *   2. replace B with C, C has no parent, C has the same parent of B
     *   3. replace B with C, C has no parent, C has the different parent of B
     */
  }, {
    key: "replaceChild",
    value: function replaceChild(newChild, oldChild) {
      if (oldChild.parentNode !== this) return;
      // Insert the newChild
      this.insertBefore(newChild, oldChild, true);
      // Destroy the oldChild
      //   - cleanRef: true (Need to clean eventSource, because the oldChild was detached from the DOM tree)
      //   - update: false (No need to update parent.childNodes, because replace will not cause the parent.childNodes being reordered)
      oldChild.remove({
        doUpdate: false
      });
      return oldChild;
    }
    /**
     * @doc https://developer.mozilla.org/zh-CN/docs/Web/API/Node/removeChild
     * @scenario
     * [A,B,C]
     *   1. remove A or B
     *   2. remove C
     */
  }, {
    key: "removeChild",
    value: function removeChild(child) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var cleanRef = options.cleanRef,
        doUpdate = options.doUpdate;
      if (cleanRef !== false && doUpdate !== false) {
        // appendChild/replaceChild/insertBefore 不应该触发
        // @Todo: 但其实如果 newChild 的父节点是另一颗子树的节点，应该是要触发的
        mutation_observer/* MutationObserver */._.record({
          type: "childList" /* MutationRecordType.CHILD_LIST */,
          target: this,
          removedNodes: [child],
          nextSibling: child.nextSibling,
          previousSibling: child.previousSibling
        });
      }
      // Data Structure
      var index = this.findIndex(child);
      this.childNodes.splice(index, 1);
      child.parentNode = null;
      // Set eventSource
      if (cleanRef !== false) {
        event_source/* eventSource */.K.removeNodeTree(child);
      }
      // Serialization
      if (this._root && doUpdate !== false) {
        this.updateChildNodes();
      }
      return child;
    }
  }, {
    key: "remove",
    value: function remove(options) {
      var _a;
      (_a = this.parentNode) === null || _a === void 0 ? void 0 : _a.removeChild(this, options);
    }
  }, {
    key: "hasChildNodes",
    value: function hasChildNodes() {
      return this.childNodes.length > 0;
    }
  }, {
    key: "enqueueUpdate",
    value: function enqueueUpdate(payload) {
      var _a;
      (_a = this._root) === null || _a === void 0 ? void 0 : _a.enqueueUpdate(payload);
    }
  }, {
    key: "ownerDocument",
    get: function get() {
      return env/* default */.A.document;
    }
  }], [{
    key: "extend",
    value: function extend(methodName, options) {
      (0,dist_utils/* extend */.X$)(TaroNode, methodName, options);
    }
  }]);
}(TaroEventTarget);


/***/ }),

/***/ 9602:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   p: function() { return /* binding */ TaroRootElement; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(4467);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(5501);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(6021);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2709);
/* harmony import */ var _perf_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(7768);
/* harmony import */ var _utils_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4733);
/* harmony import */ var _element_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(1582);











function findCustomWrapper(root, dataPathArr) {
  // ['root', 'cn', '[0]'] remove 'root' => ['cn', '[0]']
  var list = dataPathArr.slice(1);
  var currentData = root;
  var customWrapper;
  var splitedPath = '';
  list.some(function (item, i) {
    var key = item
    // '[0]' => '0'
    .replace(/^\[(.+)\]$/, '$1')
    // 'cn' => 'childNodes'
    .replace(/\bcn\b/g, 'childNodes');
    currentData = currentData[key];
    if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .isArray */ .cy)(currentData)) {
      currentData = currentData.filter(function (el) {
        return !(0,_utils_index_js__WEBPACK_IMPORTED_MODULE_1__/* .isComment */ .Cn)(el);
      });
    }
    if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .isUndefined */ .b0)(currentData)) return true;
    if (currentData.nodeName === _constants_index_js__WEBPACK_IMPORTED_MODULE_2__/* .CUSTOM_WRAPPER */ .qb) {
      var res = _utils_index_js__WEBPACK_IMPORTED_MODULE_1__/* .customWrapperCache */ .DD.get(currentData.sid);
      if (res) {
        customWrapper = res;
        splitedPath = dataPathArr.slice(i + 2).join('.');
      }
    }
  });
  if (customWrapper) {
    return {
      customWrapper: customWrapper,
      splitedPath: splitedPath
    };
  }
}
var TaroRootElement = /*#__PURE__*/function (_TaroElement) {
  function TaroRootElement() {
    var _this;
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)(this, TaroRootElement);
    _this = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(this, TaroRootElement);
    _this.updatePayloads = [];
    _this.updateCallbacks = [];
    _this.pendingUpdate = false;
    _this.ctx = null;
    _this.nodeName = _constants_index_js__WEBPACK_IMPORTED_MODULE_2__/* .ROOT_STR */ .r7;
    _this.tagName = _constants_index_js__WEBPACK_IMPORTED_MODULE_2__/* .ROOT_STR */ .r7.toUpperCase();
    return _this;
  }
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A)(TaroRootElement, _TaroElement);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A)(TaroRootElement, [{
    key: "_path",
    get: function get() {
      return _constants_index_js__WEBPACK_IMPORTED_MODULE_2__/* .ROOT_STR */ .r7;
    }
  }, {
    key: "_root",
    get: function get() {
      return this;
    }
  }, {
    key: "scheduleTask",
    value: function scheduleTask(fn) {
      // 这里若使用微任务可略微提前setData的执行时机，但在部分场景下可能会出现连续setData两次，造成更大的性能问题
      setTimeout(fn);
    }
  }, {
    key: "enqueueUpdate",
    value: function enqueueUpdate(payload) {
      this.updatePayloads.push(payload);
      if (!this.pendingUpdate && this.ctx) {
        this.performUpdate();
      }
    }
  }, {
    key: "performUpdate",
    value: function performUpdate() {
      var _this2 = this;
      var initRender = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      var prerender = arguments.length > 1 ? arguments[1] : undefined;
      this.pendingUpdate = true;
      var ctx = _tarojs_shared__WEBPACK_IMPORTED_MODULE_7__/* .hooks */ .JL.call('proxyToRaw', this.ctx);
      this.scheduleTask(function () {
        var setDataMark = "".concat(_constants_index_js__WEBPACK_IMPORTED_MODULE_2__/* .SET_DATA */ .M9, " \u5F00\u59CB\u65F6\u95F4\u6233 ").concat(Date.now());
        _perf_js__WEBPACK_IMPORTED_MODULE_8__/* .perf */ .k.start(setDataMark);
        var data = Object.create(null);
        var resetPaths = new Set(initRender ? ['root.cn.[0]', 'root.cn[0]'] : []);
        while (_this2.updatePayloads.length > 0) {
          var _this2$updatePayloads = _this2.updatePayloads.shift(),
            path = _this2$updatePayloads.path,
            value = _this2$updatePayloads.value;
          if (path.endsWith("cn" /* Shortcuts.Childnodes */)) {
            resetPaths.add(path);
          }
          data[path] = value;
        }
        var _loop = function _loop(_path) {
          resetPaths.forEach(function (p) {
            // 已经重置了数组，就不需要分别再设置了
            if (_path.includes(p) && _path !== p) {
              delete data[_path];
            }
          });
          var value = data[_path];
          if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .isFunction */ .Tn)(value)) {
            data[_path] = value();
          }
        };
        for (var _path in data) {
          _loop(_path);
        }
        // 预渲染
        if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .isFunction */ .Tn)(prerender)) return prerender(data);
        // 正常渲染
        _this2.pendingUpdate = false;
        var normalUpdate = {};
        var customWrapperMap = new Map();
        if (initRender) {
          // 初次渲染，使用页面级别的 setData
          normalUpdate = data;
        } else {
          // 更新渲染，区分 CustomWrapper 与页面级别的 setData
          for (var p in data) {
            var dataPathArr = p.split('.');
            var found = findCustomWrapper(_this2, dataPathArr);
            if (found) {
              // 此项数据使用 CustomWrapper 去更新
              var customWrapper = found.customWrapper,
                splitedPath = found.splitedPath;
              // 合并同一个 customWrapper 的相关更新到一次 setData 中
              customWrapperMap.set(customWrapper, Object.assign(Object.assign({}, customWrapperMap.get(customWrapper) || {}), (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A)({}, "i.".concat(splitedPath), data[p])));
            } else {
              // 此项数据使用页面去更新
              normalUpdate[p] = data[p];
            }
          }
        }
        var customWrapperCount = customWrapperMap.size;
        var isNeedNormalUpdate = Object.keys(normalUpdate).length > 0;
        var updateArrLen = customWrapperCount + (isNeedNormalUpdate ? 1 : 0);
        var executeTime = 0;
        var cb = function cb() {
          if (++executeTime === updateArrLen) {
            _perf_js__WEBPACK_IMPORTED_MODULE_8__/* .perf */ .k.stop(setDataMark);
            _this2.flushUpdateCallback();
            initRender && _perf_js__WEBPACK_IMPORTED_MODULE_8__/* .perf */ .k.stop(_constants_index_js__WEBPACK_IMPORTED_MODULE_2__/* .PAGE_INIT */ .zP);
          }
        };
        // custom-wrapper setData
        if (customWrapperCount) {
          customWrapperMap.forEach(function (data, ctx) {
            if (false) {}
            ctx.setData(data, cb);
          });
        }
        // page setData
        if (isNeedNormalUpdate) {
          if (false) {}
          ctx.setData(normalUpdate, cb);
        }
      });
    }
  }, {
    key: "enqueueUpdateCallback",
    value: function enqueueUpdateCallback(cb, ctx) {
      this.updateCallbacks.push(function () {
        ctx ? cb.call(ctx) : cb();
      });
    }
  }, {
    key: "flushUpdateCallback",
    value: function flushUpdateCallback() {
      var updateCallbacks = this.updateCallbacks;
      if (!updateCallbacks.length) return;
      var copies = updateCallbacks.slice(0);
      this.updateCallbacks.length = 0;
      for (var i = 0; i < copies.length; i++) {
        copies[i]();
      }
    }
  }]);
}(_element_js__WEBPACK_IMPORTED_MODULE_10__/* .TaroElement */ .$);


/***/ }),

/***/ 636:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  O: function() { return /* binding */ Style; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/arrayLikeToArray.js
var arrayLikeToArray = __webpack_require__(3145);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/arrayWithHoles.js
var arrayWithHoles = __webpack_require__(6369);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/iterableToArray.js
var iterableToArray = __webpack_require__(3893);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/unsupportedIterableToArray.js
var unsupportedIterableToArray = __webpack_require__(7800);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/nonIterableRest.js
var nonIterableRest = __webpack_require__(6562);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/toArray.js




function _toArray(r) {
  return (0,arrayWithHoles/* default */.A)(r) || (0,iterableToArray/* default */.A)(r) || (0,unsupportedIterableToArray/* default */.A)(r) || (0,nonIterableRest/* default */.A)();
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/is.js
var is = __webpack_require__(7766);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/utils.js
var utils = __webpack_require__(7225);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/runtime-hooks.js
var runtime_hooks = __webpack_require__(6021);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/mutation-observer/index.js + 1 modules
var mutation_observer = __webpack_require__(1702);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/style_properties.js
/*
 *
 * https://www.w3.org/Style/CSS/all-properties.en.html
 */
var WEBKIT = 'webkit';
var styleProperties = ['all', 'appearance', 'backdropFilter', 'blockOverflow', 'blockSize', 'bottom', 'clear', 'contain', 'content', 'continue', 'cursor', 'direction', 'display', 'filter', 'float', 'gap', 'height', 'inset', 'isolation', 'left', 'letterSpacing', 'lightingColor', 'markerSide', 'mixBlendMode', 'opacity', 'order', 'position', 'quotes', 'resize', 'right', 'rowGap', 'tabSize', 'tableLayout', 'top', 'userSelect', 'verticalAlign', 'visibility', 'voiceFamily', 'volume', 'whiteSpace', 'widows', 'width', 'zIndex', 'pointerEvents', 'aspectRatio'
/** 非常用 style */
// 'azimuth',
// 'backfaceVisibility',
// 'baselineShift',
// 'captionSide',
// 'chains',
// 'dominantBaseline',
// 'elevation',
// 'emptyCells',
// 'forcedColorAdjust',
// 'glyphOrientationVertical',
// 'hangingPunctuation',
// 'hyphenateCharacter',
// 'hyphens',
// 'imageOrientation',
// 'imageResolution',
// 'orphans',
// 'playDuring',
// 'pointerEvents',
// 'regionFragment',
// 'richness',
// 'running',
// 'scrollBehavior',
// 'speechRate',
// 'stress',
// 'stringSet',
// 'unicodeBidi',
// 'willChange',
// 'writingMode',
];
// 减少文件体积
function combine(prefix, list, excludeSelf) {
  !excludeSelf && styleProperties.push(prefix);
  list.forEach(function (item) {
    styleProperties.push(prefix + item);
    if (prefix === WEBKIT) {
      styleProperties.push('Webkit' + item);
    }
  });
}
var color = 'Color';
var style = 'Style';
var width = 'Width';
var style_properties_image = 'Image';
var size = 'Size';
var color_style_width = [color, style, width];
var fitlength_fitwidth_image = ['FitLength', 'FitWidth', style_properties_image];
var fitlength_fitwidth_image_radius = [].concat(fitlength_fitwidth_image, ['Radius']);
var color_style_width_fitlength_fitwidth_image = [].concat(color_style_width, fitlength_fitwidth_image);
var endRadius_startRadius = ['EndRadius', 'StartRadius'];
var bottom_left_right_top = ['Bottom', 'Left', 'Right', 'Top'];
var end_start = ['End', 'Start'];
var content_items_self = ['Content', 'Items', 'Self'];
var blockSize_height_inlineSize_width = ['BlockSize', 'Height', 'InlineSize', width];
var after_before = ['After', 'Before'];
combine('borderBlock', color_style_width);
combine('borderBlockEnd', color_style_width);
combine('borderBlockStart', color_style_width);
combine('outline', [].concat(color_style_width, ['Offset']));
combine('border', [].concat(color_style_width, ['Boundary', 'Break', 'Collapse', 'Radius', 'Spacing']));
combine('borderFit', ['Length', width]);
combine('borderInline', color_style_width);
combine('borderInlineEnd', color_style_width);
combine('borderInlineStart', color_style_width);
combine('borderLeft', color_style_width_fitlength_fitwidth_image);
combine('borderRight', color_style_width_fitlength_fitwidth_image);
combine('borderTop', color_style_width_fitlength_fitwidth_image);
combine('borderBottom', color_style_width_fitlength_fitwidth_image);
combine('textDecoration', [color, style, 'Line']);
combine('textEmphasis', [color, style, 'Position']);
combine('scrollMargin', bottom_left_right_top);
combine('scrollPadding', bottom_left_right_top);
combine('padding', bottom_left_right_top);
combine('margin', [].concat(bottom_left_right_top, ['Trim']));
combine('scrollMarginBlock', end_start);
combine('scrollMarginInline', end_start);
combine('scrollPaddingBlock', end_start);
combine('scrollPaddingInline', end_start);
combine('gridColumn', end_start);
combine('gridRow', end_start);
combine('insetBlock', end_start);
combine('insetInline', end_start);
combine('marginBlock', end_start);
combine('marginInline', end_start);
combine('paddingBlock', end_start);
combine('paddingInline', end_start);
combine('pause', after_before);
combine('cue', after_before);
combine('mask', ['Clip', 'Composite', style_properties_image, 'Mode', 'Origin', 'Position', 'Repeat', size, 'Type']);
combine('borderImage', ['Outset', 'Repeat', 'Slice', 'Source', 'Transform', width]);
combine('maskBorder', ['Mode', 'Outset', 'Repeat', 'Slice', 'Source', width]);
combine('font', ['Family', 'FeatureSettings', 'Kerning', 'LanguageOverride', 'MaxSize', 'MinSize', 'OpticalSizing', 'Palette', size, 'SizeAdjust', 'Stretch', style, 'Weight', 'VariationSettings']);
combine('transform', ['Box', 'Origin', style]);
combine('background', [color, style_properties_image, 'Attachment', 'BlendMode', 'Clip', 'Origin', 'Position', 'Repeat', size]);
combine('listStyle', [style_properties_image, 'Position', 'Type']);
combine('scrollSnap', ['Align', 'Stop', 'Type']);
combine('grid', ['Area', 'AutoColumns', 'AutoFlow', 'AutoRows']);
combine('gridTemplate', ['Areas', 'Columns', 'Rows']);
combine('overflow', ['Block', 'Inline', 'Wrap', 'X', 'Y']);
combine('transition', ['Delay', 'Duration', 'Property', 'TimingFunction']);
combine('color', ['Adjust', 'InterpolationFilters', 'Scheme']);
combine('textAlign', ['All', 'Last']);
combine('page', ['BreakAfter', 'BreakBefore', 'BreakInside']);
combine('animation', ['Delay', 'Direction', 'Duration', 'FillMode', 'IterationCount', 'Name', 'PlayState', 'TimingFunction']);
combine('flex', ['Basis', 'Direction', 'Flow', 'Grow', 'Shrink', 'Wrap']);
combine('offset', [].concat(after_before, end_start, ['Anchor', 'Distance', 'Path', 'Position', 'Rotate']));
combine('perspective', ['Origin']);
combine('clip', ['Path', 'Rule']);
combine('flow', ['From', 'Into']);
combine('align', ['Content', 'Items', 'Self'], true);
combine('alignment', ['Adjust', 'Baseline'], true);
combine('borderStart', endRadius_startRadius, true);
combine('borderEnd', endRadius_startRadius, true);
combine('borderCorner', ['Fit', style_properties_image, 'ImageTransform'], true);
combine('borderTopLeft', fitlength_fitwidth_image_radius, true);
combine('borderTopRight', fitlength_fitwidth_image_radius, true);
combine('borderBottomLeft', fitlength_fitwidth_image_radius, true);
combine('borderBottomRight', fitlength_fitwidth_image_radius, true);
combine('column', ['s', 'Count', 'Fill', 'Gap', 'Rule', 'RuleColor', 'RuleStyle', 'RuleWidth', 'Span', width], true);
combine('break', [].concat(after_before, ['Inside']), true);
combine('wrap', [].concat(after_before, ['Flow', 'Inside', 'Through']), true);
combine('justify', content_items_self, true);
combine('place', content_items_self, true);
combine('max', [].concat(blockSize_height_inlineSize_width, ['Lines']), true);
combine('min', blockSize_height_inlineSize_width, true);
combine('line', ['Break', 'Clamp', 'Grid', 'Height', 'Padding', 'Snap'], true);
combine('inline', ['BoxAlign', size, 'Sizing'], true);
combine('text', ['CombineUpright', 'GroupAlign', 'Height', 'Indent', 'Justify', 'Orientation', 'Overflow', 'Shadow', 'SpaceCollapse', 'SpaceTrim', 'Spacing', 'Transform', 'UnderlinePosition', 'Wrap'], true);
combine('shape', ['ImageThreshold', 'Inside', 'Margin', 'Outside'], true);
combine('word', ['Break', 'Spacing', 'Wrap'], true);
combine('object', ['Fit', 'Position'], true);
combine('box', ['DecorationBreak', 'Shadow', 'Sizing', 'Snap'], true);
combine(WEBKIT, ['LineClamp', 'BoxOrient', 'TextFillColor', 'TextStroke', 'TextStrokeColor', 'TextStrokeWidth'], true);

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/style.js








function recordCss(obj) {
  mutation_observer/* MutationObserver */._.record({
    type: "attributes" /* MutationRecordType.ATTRIBUTES */,
    target: obj._element,
    attributeName: 'style',
    oldValue: obj.cssText
  });
}
function enqueueUpdate(obj) {
  var element = obj._element;
  if (element._root) {
    element.enqueueUpdate({
      path: "".concat(element._path, ".", "st" /* Shortcuts.Style */),
      value: obj.cssText
    });
  }
}
function setStyle(newVal, styleKey) {
   false && 0;
  var old = this[styleKey];
  if (old === newVal) return;
  !this._pending && recordCss(this);
  if ((0,is/* isNull */.kZ)(newVal) || (0,is/* isUndefined */.b0)(newVal) || newVal === '') {
    this._usedStyleProp.delete(styleKey);
    delete this._value[styleKey];
  } else {
    this._usedStyleProp.add(styleKey);
    this._value[styleKey] = newVal;
  }
  !this._pending && enqueueUpdate(this);
}
function initStyle(ctor, styleProperties) {
  var properties = {};
  var _loop = function _loop() {
      var styleKey = styleProperties[i];
      if (ctor[styleKey]) return {
        v: void 0
      };
      properties[styleKey] = {
        get: function get() {
          var val = this._value[styleKey];
          return (0,is/* isNull */.kZ)(val) || (0,is/* isUndefined */.b0)(val) ? '' : val;
        },
        set: function set(newVal) {
          setStyle.call(this, newVal, styleKey);
        }
      };
    },
    _ret;
  for (var i = 0; i < styleProperties.length; i++) {
    _ret = _loop();
    if (_ret) return _ret.v;
  }
  Object.defineProperties(ctor.prototype, properties);
}
function isCssVariable(propertyName) {
  return /^--/.test(propertyName);
}
var Style = /*#__PURE__*/function () {
  function Style(element) {
    (0,classCallCheck/* default */.A)(this, Style);
    this._element = element;
    this._usedStyleProp = new Set();
    this._value = {};
  }
  return (0,createClass/* default */.A)(Style, [{
    key: "setCssVariables",
    value: function setCssVariables(styleKey) {
      var _this = this;
      this.hasOwnProperty(styleKey) || Object.defineProperty(this, styleKey, {
        enumerable: true,
        configurable: true,
        get: function get() {
          return _this._value[styleKey] || '';
        },
        set: function set(newVal) {
          setStyle.call(_this, newVal, styleKey);
        }
      });
    }
  }, {
    key: "cssText",
    get: function get() {
      var _this2 = this;
      if (!this._usedStyleProp.size) return '';
      var texts = [];
      this._usedStyleProp.forEach(function (key) {
        var val = _this2[key];
        if ((0,is/* isNull */.kZ)(val) || (0,is/* isUndefined */.b0)(val)) return;
        var styleName = isCssVariable(key) ? key : (0,utils/* toDashed */.Lj)(key);
        if (styleName.indexOf('webkit') === 0 || styleName.indexOf('Webkit') === 0) {
          styleName = "-".concat(styleName);
        }
        texts.push("".concat(styleName, ": ").concat(val, ";"));
      });
      return texts.join(' ');
    },
    set: function set(str) {
      var _this3 = this;
      this._pending = true;
      recordCss(this);
      this._usedStyleProp.forEach(function (prop) {
        _this3.removeProperty(prop);
      });
      if (str === '' || (0,is/* isUndefined */.b0)(str) || (0,is/* isNull */.kZ)(str)) {
        this._pending = false;
        enqueueUpdate(this);
        return;
      }
      var rules = str.split(';');
      for (var i = 0; i < rules.length; i++) {
        var rule = rules[i].trim();
        if (rule === '') {
          continue;
        }
        // 可能存在 'background: url(http:x/y/z)' 的情况
        var _rule$split = rule.split(':'),
          _rule$split2 = _toArray(_rule$split),
          propName = _rule$split2[0],
          valList = (0,arrayLikeToArray/* default */.A)(_rule$split2).slice(1);
        var val = valList.join(':');
        if ((0,is/* isUndefined */.b0)(val)) {
          continue;
        }
        this.setProperty(propName.trim(), val.trim());
      }
      this._pending = false;
      enqueueUpdate(this);
    }
  }, {
    key: "setProperty",
    value: function setProperty(propertyName, value) {
      if (propertyName[0] === '-') {
        // 支持 webkit 属性或 css 变量
        this.setCssVariables(propertyName);
      } else {
        propertyName = (0,utils/* toCamelCase */.Cb)(propertyName);
      }
      if ((0,is/* isNull */.kZ)(value) || (0,is/* isUndefined */.b0)(value)) {
        this.removeProperty(propertyName);
      } else {
        this[propertyName] = value;
      }
    }
  }, {
    key: "removeProperty",
    value: function removeProperty(propertyName) {
      propertyName = (0,utils/* toCamelCase */.Cb)(propertyName);
      if (!this._usedStyleProp.has(propertyName)) {
        return '';
      }
      var value = this[propertyName];
      this[propertyName] = undefined;
      return value;
    }
  }, {
    key: "getPropertyValue",
    value: function getPropertyValue(propertyName) {
      propertyName = (0,utils/* toCamelCase */.Cb)(propertyName);
      var value = this[propertyName];
      if (!value) {
        return '';
      }
      return value;
    }
  }]);
}();
initStyle(Style, styleProperties);
runtime_hooks/* hooks */.JL.tap('injectNewStyleProperties', function (newStyleProperties) {
  if ((0,is/* isArray */.cy)(newStyleProperties)) {
    initStyle(Style, newStyleProperties);
  } else {
    if (typeof newStyleProperties !== 'string') return;
    initStyle(Style, [newStyleProperties]);
  }
});


/***/ }),

/***/ 3173:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   s: function() { return /* binding */ TaroText; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5501);
/* harmony import */ var _dom_external_mutation_observer_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1702);
/* harmony import */ var _node_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(3897);






var TaroText = /*#__PURE__*/function (_TaroNode) {
  function TaroText(value) {
    var _this;
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, TaroText);
    _this = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, TaroText);
    _this.nodeType = 3 /* NodeType.TEXT_NODE */;
    _this.nodeName = '#text';
    _this._value = value;
    return _this;
  }
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(TaroText, _TaroNode);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)(TaroText, [{
    key: "textContent",
    get: function get() {
      return this._value;
    },
    set: function set(text) {
      _dom_external_mutation_observer_index_js__WEBPACK_IMPORTED_MODULE_4__/* .MutationObserver */ ._.record({
        target: this,
        type: "characterData" /* MutationRecordType.CHARACTER_DATA */,
        oldValue: this._value
      });
      this._value = text;
      this.enqueueUpdate({
        path: "".concat(this._path, ".", "v" /* Shortcuts.Text */),
        value: text
      });
    }
  }, {
    key: "nodeValue",
    get: function get() {
      return this._value;
    },
    set: function set(text) {
      this.textContent = text;
    }
  }, {
    key: "data",
    get: function get() {
      return this._value;
    },
    set: function set(text) {
      this.textContent = text;
    }
  }]);
}(_node_js__WEBPACK_IMPORTED_MODULE_5__/* .TaroNode */ .X);


/***/ }),

/***/ 8870:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   As: function() { return /* binding */ stringify; },
/* harmony export */   Er: function() { return /* binding */ getOnShowEventKey; },
/* harmony export */   RW: function() { return /* binding */ removePageInstance; },
/* harmony export */   V5: function() { return /* binding */ safeExecute; },
/* harmony export */   Yn: function() { return /* binding */ getPath; },
/* harmony export */   eU: function() { return /* binding */ createPageConfig; },
/* harmony export */   pW: function() { return /* binding */ getOnHideEventKey; },
/* harmony export */   s$: function() { return /* binding */ createRecursiveComponentConfig; },
/* harmony export */   sQ: function() { return /* binding */ getOnReadyEventKey; },
/* harmony export */   sq: function() { return /* binding */ createComponentConfig; },
/* harmony export */   wT: function() { return /* binding */ injectPageInstance; },
/* harmony export */   zk: function() { return /* binding */ getPageInstance; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(436);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(4467);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5544);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6021);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(7225);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(6570);
/* harmony import */ var _bom_raf_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(3363);
/* harmony import */ var _bom_window_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(7860);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2709);
/* harmony import */ var _current_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(5518);
/* harmony import */ var _dom_event_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(6696);
/* harmony import */ var _emitter_emitter_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(3896);
/* harmony import */ var _env_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(9260);
/* harmony import */ var _perf_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(7768);
/* harmony import */ var _utils_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4733);
/* harmony import */ var _utils_router_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(9844);















/* eslint-disable dot-notation */
var instances = new Map();
var pageId = (0,_utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .incrementId */ .F$)();
function injectPageInstance(inst, id) {
  _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('mergePageInstance', instances.get(id), inst);
  instances.set(id, inst);
}
function getPageInstance(id) {
  return instances.get(id);
}
function removePageInstance(id) {
  instances.delete(id);
}
function safeExecute(path, lifecycle) {
  for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
    args[_key - 2] = arguments[_key];
  }
  var instance = instances.get(path);
  if (instance == null) {
    return;
  }
  var func = _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('getLifecycle', instance, lifecycle);
  if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isArray */ .cy)(func)) {
    var res = func.map(function (fn) {
      return fn.apply(instance, args);
    });
    return res[0];
  }
  if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isFunction */ .Tn)(func)) {
    return;
  }
  return func.apply(instance, args);
}
function stringify(obj) {
  if (obj == null) {
    return '';
  }
  var path = Object.keys(obj).map(function (key) {
    return key + '=' + obj[key];
  }).join('&');
  return path === '' ? path : '?' + path;
}
function getPath(id, options) {
  var idx = id.indexOf('?');
  if (false) {} else {
    return "".concat(idx > -1 ? id.substring(0, idx) : id).concat(stringify(options));
  }
}
function getOnReadyEventKey(path) {
  return path + '.' + _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_READY */ .IB;
}
function getOnShowEventKey(path) {
  return path + '.' + _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_SHOW */ ._0;
}
function getOnHideEventKey(path) {
  return path + '.' + _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_HIDE */ .XT;
}
function createPageConfig(component, pageName, data, pageConfig) {
  // 小程序 Page 构造器是一个傲娇小公主，不能把复杂的对象挂载到参数上
  var id = pageName !== null && pageName !== void 0 ? pageName : "taro_page_".concat(pageId());
  var _hooks$call$page = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('getMiniLifecycleImpl').page, 7),
    ONLOAD = _hooks$call$page[0],
    ONUNLOAD = _hooks$call$page[1],
    ONREADY = _hooks$call$page[2],
    ONSHOW = _hooks$call$page[3],
    ONHIDE = _hooks$call$page[4],
    LIFECYCLES = _hooks$call$page[5],
    SIDE_EFFECT_LIFECYCLES = _hooks$call$page[6];
  var pageElement = null;
  var unmounting = false;
  var prepareMountList = [];
  function setCurrentRouter(page) {
    var router =  false ? 0 : page.route || page.__route__ || page.$taroPath;
    _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.router = {
      params: page.$taroParams,
      path: (0,_utils_router_js__WEBPACK_IMPORTED_MODULE_6__/* .addLeadingSlash */ .tb)(router),
      $taroPath: page.$taroPath,
      onReady: getOnReadyEventKey(id),
      onShow: getOnShowEventKey(id),
      onHide: getOnHideEventKey(id)
    };
    if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isUndefined */ .b0)(page.exitState)) {
      _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.router.exitState = page.exitState;
    }
  }
  var loadResolver;
  var hasLoaded;
  var config = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)({}, ONLOAD, function () {
    var _this = this;
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var cb = arguments.length > 1 ? arguments[1] : undefined;
    hasLoaded = new Promise(function (resolve) {
      loadResolver = resolve;
    });
    _perf_js__WEBPACK_IMPORTED_MODULE_8__/* .perf */ .k.start(_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .PAGE_INIT */ .zP);
    _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.page = this;
    this.config = pageConfig || {};
    // this.$taroPath 是页面唯一标识
    var uniqueOptions = Object.assign({}, options, {
      $taroTimestamp: Date.now()
    });
    var $taroPath = this.$taroPath = getPath(id, uniqueOptions);
    if (false) {}
    // this.$taroParams 作为暴露给开发者的页面参数对象，可以被随意修改
    if (this.$taroParams == null) {
      this.$taroParams = uniqueOptions;
    }
    setCurrentRouter(this);
    // 初始化当前页面的上下文信息
    if (true) {
      _bom_window_js__WEBPACK_IMPORTED_MODULE_9__/* .taroWindowProvider */ .mw.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CONTEXT_ACTIONS */ .oF.INIT, $taroPath);
    }
    var mount = function mount() {
      _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.app.mount(component, $taroPath, function () {
        if (false) {} else {
          pageElement = _env_js__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A.document.getElementById($taroPath);
        }
        (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_11__/* .ensure */ .D8)(pageElement !== null, '没有找到页面实例。');
        safeExecute($taroPath, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_LOAD */ .zV, _this.$taroParams);
        loadResolver();
        if (true) {
          pageElement.ctx = _this;
          if (false) {} else {
            pageElement.performUpdate(true, cb);
          }
        } else {}
      });
    };
    if (unmounting) {
      prepareMountList.push(mount);
    } else {
      mount();
    }
  }), ONUNLOAD, function () {
    var $taroPath = this.$taroPath;
    // 销毁当前页面的上下文信息
    if (true) {
      _bom_window_js__WEBPACK_IMPORTED_MODULE_9__/* .taroWindowProvider */ .mw.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CONTEXT_ACTIONS */ .oF.DESTROY, $taroPath);
    }
    // 触发onUnload生命周期
    safeExecute($taroPath, ONUNLOAD);
    unmounting = true;
    _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.app.unmount($taroPath, function () {
      unmounting = false;
      instances.delete($taroPath);
      if (pageElement) {
        pageElement.ctx = null;
        pageElement = null;
      }
      if (prepareMountList.length) {
        prepareMountList.forEach(function (fn) {
          return fn();
        });
        prepareMountList = [];
      }
    });
  }), ONREADY, function () {
    var _this2 = this;
    hasLoaded.then(function () {
      // 触发生命周期
      safeExecute(_this2.$taroPath, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_READY */ .IB);
      // 通过事件触发子组件的生命周期
      (0,_bom_raf_js__WEBPACK_IMPORTED_MODULE_12__/* .raf */ .er)(function () {
        return _emitter_emitter_js__WEBPACK_IMPORTED_MODULE_13__/* .eventCenter */ .k.trigger(getOnReadyEventKey(id));
      });
      _this2.onReady.called = true;
    });
  }), ONSHOW, function () {
    var _this3 = this;
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    hasLoaded.then(function () {
      // 设置 Current 的 page 和 router
      _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.page = _this3;
      setCurrentRouter(_this3);
      // 恢复上下文信息
      if (true) {
        _bom_window_js__WEBPACK_IMPORTED_MODULE_9__/* .taroWindowProvider */ .mw.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CONTEXT_ACTIONS */ .oF.RECOVER, _this3.$taroPath);
      }
      // 触发生命周期
      safeExecute(_this3.$taroPath, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_SHOW */ ._0, options);
      // 通过事件触发子组件的生命周期
      (0,_bom_raf_js__WEBPACK_IMPORTED_MODULE_12__/* .raf */ .er)(function () {
        return _emitter_emitter_js__WEBPACK_IMPORTED_MODULE_13__/* .eventCenter */ .k.trigger(getOnShowEventKey(id));
      });
    });
  }), ONHIDE, function () {
    // 缓存当前页面上下文信息
    if (true) {
      _bom_window_js__WEBPACK_IMPORTED_MODULE_9__/* .taroWindowProvider */ .mw.trigger(_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CONTEXT_ACTIONS */ .oF.RESTORE, this.$taroPath);
    }
    // 设置 Current 的 page 和 router
    if (_current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.page === this) {
      _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.page = null;
      _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.router = null;
    }
    // 触发生命周期
    safeExecute(this.$taroPath, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_HIDE */ .XT);
    // 通过事件触发子组件的生命周期
    _emitter_emitter_js__WEBPACK_IMPORTED_MODULE_13__/* .eventCenter */ .k.trigger(getOnHideEventKey(id));
  });
  if (false) {}
  var isSWAN = "weapp" === 'swan'; // 百度小程序
  LIFECYCLES.forEach(function (lifecycle) {
    var isDefer = false;
    var isEvent = false;
    lifecycle = lifecycle.replace(/^defer:/, function () {
      isDefer = true;
      return '';
    });
    lifecycle = lifecycle.replace(/^events:/, function () {
      isEvent = true;
      return '';
    });
    if (isEvent && "weapp" === 'alipay') {} else {
      config[lifecycle] = function () {
        var _arguments = arguments,
          _this4 = this;
        var exec = function exec() {
          return safeExecute.apply(void 0, [_this4.$taroPath, lifecycle].concat((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_14__/* ["default"] */ .A)(_arguments)));
        };
        if (isSWAN) {
          return exec();
        }
        if (isDefer) {
          hasLoaded.then(exec);
        } else {
          return exec();
        }
      };
    }
  });
  // onShareAppMessage 和 onShareTimeline 一样，会影响小程序右上方按钮的选项，因此不能默认注册。
  SIDE_EFFECT_LIFECYCLES.forEach(function (lifecycle) {
    var _a;
    if (component[lifecycle] || ((_a = component.prototype) === null || _a === void 0 ? void 0 : _a[lifecycle]) || component[lifecycle.replace(/^on/, 'enable')] || (pageConfig === null || pageConfig === void 0 ? void 0 : pageConfig[lifecycle.replace(/^on/, 'enable')])) {
      config[lifecycle] = function () {
        var _a;
        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          args[_key2] = arguments[_key2];
        }
        var target = (_a = args[0]) === null || _a === void 0 ? void 0 : _a.target;
        if (target === null || target === void 0 ? void 0 : target.id) {
          var _id = target.id;
          var element = _env_js__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A.document.getElementById(_id);
          if (element) {
            target.dataset = element.dataset;
          }
        }
        return safeExecute.apply(void 0, [this.$taroPath, lifecycle].concat(args));
      };
    }
  });
  config.eh = _dom_event_js__WEBPACK_IMPORTED_MODULE_15__/* .eventHandler */ .$r;
  if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isUndefined */ .b0)(data)) {
    config.data = data;
  }
  _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('modifyPageObject', config);
  return config;
}
function createComponentConfig(component, componentName, data) {
  var id = componentName !== null && componentName !== void 0 ? componentName : "taro_component_".concat(pageId());
  var componentElement = null;
  var _hooks$call$component = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('getMiniLifecycleImpl').component, 2),
    ATTACHED = _hooks$call$component[0],
    DETACHED = _hooks$call$component[1];
  var config = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)({}, ATTACHED, function () {
    var _this5 = this;
    var _a;
    _perf_js__WEBPACK_IMPORTED_MODULE_8__/* .perf */ .k.start(_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .PAGE_INIT */ .zP);
    this.pageIdCache = ((_a = this.getPageId) === null || _a === void 0 ? void 0 : _a.call(this)) || pageId();
    var path = getPath(id, {
      id: this.pageIdCache
    });
    _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.app.mount(component, path, function () {
      componentElement = _env_js__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A.document.getElementById(path);
      (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_11__/* .ensure */ .D8)(componentElement !== null, '没有找到组件实例。');
      _this5.$taroInstances = instances.get(path);
      safeExecute(path, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .ON_LOAD */ .zV);
      if (true) {
        componentElement.ctx = _this5;
        if (true) {
          componentElement.performUpdate(true);
        }
      }
    });
  }), DETACHED, function () {
    var path = getPath(id, {
      id: this.pageIdCache
    });
    _current_js__WEBPACK_IMPORTED_MODULE_5__/* .Current */ .E.app.unmount(path, function () {
      instances.delete(path);
      if (componentElement) {
        componentElement.ctx = null;
      }
    });
  }), "methods", {
    eh: _dom_event_js__WEBPACK_IMPORTED_MODULE_15__/* .eventHandler */ .$r
  });
  if (!(0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isUndefined */ .b0)(data)) {
    config.data = data;
  }
  [_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .OPTIONS */ .lw, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .EXTERNAL_CLASSES */ .d_, _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .BEHAVIORS */ .UX].forEach(function (key) {
    var _a;
    config[key] = (_a = component[key]) !== null && _a !== void 0 ? _a : _tarojs_shared__WEBPACK_IMPORTED_MODULE_11__/* .EMPTY_OBJ */ .MZ;
  });
  return config;
}
function createRecursiveComponentConfig(componentName) {
  var isCustomWrapper = componentName === _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CUSTOM_WRAPPER */ .qb;
  var _hooks$call$component2 = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(_tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('getMiniLifecycleImpl').component, 2),
    ATTACHED = _hooks$call$component2[0],
    DETACHED = _hooks$call$component2[1];
  var lifeCycles = isCustomWrapper ? (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)({}, ATTACHED, function () {
    var _a, _b;
    if (false) {}
    var componentId = ((_a = this.data.i) === null || _a === void 0 ? void 0 : _a.sid) || ((_b = this.props.i) === null || _b === void 0 ? void 0 : _b.sid);
    if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isString */ .Kg)(componentId)) {
      _utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .customWrapperCache */ .DD.set(componentId, this);
      var el = _env_js__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A.document.getElementById(componentId);
      if (el) {
        el.ctx = this;
      }
    }
  }), DETACHED, function () {
    var _a, _b;
    if (false) {}
    var componentId = ((_a = this.data.i) === null || _a === void 0 ? void 0 : _a.sid) || ((_b = this.props.i) === null || _b === void 0 ? void 0 : _b.sid);
    if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isString */ .Kg)(componentId)) {
      _utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .customWrapperCache */ .DD.delete(componentId);
      var el = _env_js__WEBPACK_IMPORTED_MODULE_10__/* ["default"] */ .A.document.getElementById(componentId);
      if (el) {
        el.ctx = null;
      }
    }
  }) : _tarojs_shared__WEBPACK_IMPORTED_MODULE_11__/* .EMPTY_OBJ */ .MZ;
  // 不同平台的个性化配置
  var extraOptions = {};
  if (false) {}
  return _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('modifyRecursiveComponentConfig', Object.assign({
    properties: {
      i: {
        type: Object,
        value: (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A)({}, "nn" /* Shortcuts.NodeName */, (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_11__/* .getComponentsAlias */ .dg)(_tarojs_shared__WEBPACK_IMPORTED_MODULE_16__/* .internalComponents */ .YN)[_constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .VIEW */ .gR]._num)
      },
      l: {
        type: String,
        value: ''
      }
    },
    options: Object.assign(Object.assign({}, extraOptions), {
      virtualHost: !isCustomWrapper
    }),
    methods: {
      eh: _dom_event_js__WEBPACK_IMPORTED_MODULE_15__/* .eventHandler */ .$r
    }
  }, lifeCycles), {
    isCustomWrapper: isCustomWrapper
  });
}


/***/ }),

/***/ 3896:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   k: function() { return /* binding */ eventCenter; }
/* harmony export */ });
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6021);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7819);


var eventCenter = _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .hooks */ .JL.call('getEventCenter', _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .Events */ .s);


/***/ }),

/***/ 9260:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ env; }
/* harmony export */ });
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7225);

var env = {
  window:  false ? 0 : _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .EMPTY_OBJ */ .MZ,
  document:  false ? 0 : _tarojs_shared__WEBPACK_IMPORTED_MODULE_0__/* .EMPTY_OBJ */ .MZ
};


/***/ }),

/***/ 8132:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Q: function() { return /* binding */ hydrate; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4467);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6021);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7225);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2709);
/* harmony import */ var _utils_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4733);




var SPECIAL_NODES;
var componentsAlias;
/**
 * React also has a fancy function's name for this: `hydrate()`.
 * You may have been heard `hydrate` as a SSR-related function,
 * actually, `hydrate` basicly do the `render()` thing, but ignore some properties,
 * it's a vnode traverser and modifier: that's exactly what Taro's doing in here.
 */
function hydrate(node) {
  var _a;
  // 初始化 componentsAlias
  componentsAlias || (componentsAlias = (0,_utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .getComponentsAlias */ .dg)());
  // 初始化 SPECIAL_NODES
  SPECIAL_NODES || (SPECIAL_NODES = _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('getSpecialNodes'));
  var nodeName = node.nodeName;
  var compileModeName = null;
  if ((0,_utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .isText */ .KH)(node)) {
    return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)({
      sid: node.sid
    }, "v" /* Shortcuts.Text */, node.nodeValue), "nn" /* Shortcuts.NodeName */, ((_a = componentsAlias[nodeName]) === null || _a === void 0 ? void 0 : _a._num) || '8');
  }
  var data = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)({}, "nn" /* Shortcuts.NodeName */, nodeName), "sid", node.sid);
  if (node.uid !== node.sid) {
    data.uid = node.uid;
  }
  if (SPECIAL_NODES.indexOf(nodeName) > -1) {
    if (!node.isAnyEventBinded()) {
      data["nn" /* Shortcuts.NodeName */] = "static-".concat(nodeName);
      if (nodeName === _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .VIEW */ .gR && !(0,_utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .isHasExtractProp */ .Vg)(node)) {
        data["nn" /* Shortcuts.NodeName */] = _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .PURE_VIEW */ .PD;
      }
    }
    if (nodeName === _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .VIEW */ .gR && node.isOnlyClickBinded() && !(0,_utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .isHasExtractProp */ .Vg)(node)) {
      data["nn" /* Shortcuts.NodeName */] = _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CLICK_VIEW */ .Ru;
    }
  }
  var props = node.props;
  for (var prop in props) {
    var propInCamelCase = (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_4__/* .toCamelCase */ .Cb)(prop);
    if (!prop.startsWith('data-') &&
    // 在 node.dataset 的数据
    prop !== _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CLASS */ .tp && prop !== _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .STYLE */ .Y && prop !== _constants_index_js__WEBPACK_IMPORTED_MODULE_3__.ID && propInCamelCase !== _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CATCHMOVE */ .x_ && propInCamelCase !== _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .COMPILE_MODE */ .Su) {
      data[propInCamelCase] = props[prop];
    }
    if ( true && nodeName === _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .VIEW */ .gR && propInCamelCase === _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CATCHMOVE */ .x_ && props[prop] !== false) {
      data["nn" /* Shortcuts.NodeName */] = _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .CATCH_VIEW */ .QJ;
    }
    if (propInCamelCase === _constants_index_js__WEBPACK_IMPORTED_MODULE_3__/* .COMPILE_MODE */ .Su) {
      compileModeName = props[prop];
    }
  }
  // Children
  data["cn" /* Shortcuts.Childnodes */] = node.childNodes.filter(function (node) {
    return !(0,_utils_index_js__WEBPACK_IMPORTED_MODULE_0__/* .isComment */ .Cn)(node);
  }).map(hydrate);
  if (node.className !== '') {
    data["cl" /* Shortcuts.Class */] = node.className;
  }
  var cssText = node.cssText;
  if (cssText !== '' && nodeName !== 'swiper-item') {
    data["st" /* Shortcuts.Style */] = cssText;
  }
  _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('modifyHydrateData', data, node);
  var nn = data["nn" /* Shortcuts.NodeName */];
  var componentAlias = componentsAlias[nn];
  if (componentAlias) {
    data["nn" /* Shortcuts.NodeName */] = componentAlias._num;
    for (var _prop in data) {
      if (_prop in componentAlias) {
        data[componentAlias[_prop]] = data[_prop];
        delete data[_prop];
      }
    }
  }
  if (compileModeName !== null) {
    data["nn" /* Shortcuts.NodeName */] = compileModeName;
  }
  var resData = _tarojs_shared__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL.call('transferHydrateData', data, node, componentAlias);
  return resData || data;
}


/***/ }),

/***/ 4490:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* reexport */ dist_constants.A; },
  APP: function() { return /* reexport */ dist_constants/* APP */.uq; },
  BEHAVIORS: function() { return /* reexport */ dist_constants/* BEHAVIORS */.UX; },
  BODY: function() { return /* reexport */ dist_constants/* BODY */.$p; },
  CATCHMOVE: function() { return /* reexport */ dist_constants/* CATCHMOVE */.x_; },
  CATCH_VIEW: function() { return /* reexport */ dist_constants/* CATCH_VIEW */.QJ; },
  CHANGE: function() { return /* reexport */ dist_constants/* CHANGE */.PL; },
  CLASS: function() { return /* reexport */ dist_constants/* CLASS */.tp; },
  CLICK_VIEW: function() { return /* reexport */ dist_constants/* CLICK_VIEW */.Ru; },
  COMMENT: function() { return /* reexport */ dist_constants/* COMMENT */.YK; },
  COMPILE_MODE: function() { return /* reexport */ dist_constants/* COMPILE_MODE */.Su; },
  CONFIRM: function() { return /* reexport */ dist_constants/* CONFIRM */.nG; },
  CONTAINER: function() { return /* reexport */ dist_constants/* CONTAINER */.MR; },
  CONTEXT_ACTIONS: function() { return /* reexport */ dist_constants/* CONTEXT_ACTIONS */.oF; },
  CURRENT_TARGET: function() { return /* reexport */ dist_constants/* CURRENT_TARGET */.m$; },
  CUSTOM_WRAPPER: function() { return /* reexport */ dist_constants/* CUSTOM_WRAPPER */.qb; },
  Current: function() { return /* reexport */ current/* Current */.E; },
  DATASET: function() { return /* reexport */ dist_constants/* DATASET */.zO; },
  DATE: function() { return /* reexport */ dist_constants/* DATE */.vH; },
  DOCUMENT_ELEMENT_NAME: function() { return /* reexport */ dist_constants/* DOCUMENT_ELEMENT_NAME */.$8; },
  DOCUMENT_FRAGMENT: function() { return /* reexport */ dist_constants/* DOCUMENT_FRAGMENT */.FY; },
  EVENT_CALLBACK_RESULT: function() { return /* reexport */ dist_constants/* EVENT_CALLBACK_RESULT */.HT; },
  EXTERNAL_CLASSES: function() { return /* reexport */ dist_constants/* EXTERNAL_CLASSES */.d_; },
  Events: function() { return /* reexport */ event_emitter/* Events */.s; },
  FOCUS: function() { return /* reexport */ dist_constants/* FOCUS */.L_; },
  FormElement: function() { return /* reexport */ dom_form/* FormElement */.Z; },
  HEAD: function() { return /* reexport */ dist_constants/* HEAD */.Vx; },
  HOOKS_APP_ID: function() { return /* reexport */ dist_constants/* HOOKS_APP_ID */.Vu; },
  HTML: function() { return /* reexport */ dist_constants/* HTML */.g3; },
  History: function() { return /* reexport */ bom_history/* History */.B; },
  ID: function() { return /* reexport */ dist_constants.ID; },
  INPUT: function() { return /* reexport */ dist_constants/* INPUT */.bO; },
  KEY_CODE: function() { return /* reexport */ dist_constants/* KEY_CODE */.OC; },
  Location: function() { return /* reexport */ bom_location/* Location */.a; },
  MutationObserver: function() { return /* reexport */ mutation_observer/* MutationObserver */._; },
  OBJECT: function() { return /* reexport */ dist_constants/* OBJECT */.qv; },
  ON_HIDE: function() { return /* reexport */ dist_constants/* ON_HIDE */.XT; },
  ON_LOAD: function() { return /* reexport */ dist_constants/* ON_LOAD */.zV; },
  ON_READY: function() { return /* reexport */ dist_constants/* ON_READY */.IB; },
  ON_SHOW: function() { return /* reexport */ dist_constants/* ON_SHOW */._0; },
  OPTIONS: function() { return /* reexport */ dist_constants/* OPTIONS */.lw; },
  PAGE_INIT: function() { return /* reexport */ dist_constants/* PAGE_INIT */.zP; },
  PROPERTY_THRESHOLD: function() { return /* reexport */ dist_constants/* PROPERTY_THRESHOLD */.Yb; },
  PROPS: function() { return /* reexport */ dist_constants/* PROPS */.n5; },
  PURE_VIEW: function() { return /* reexport */ dist_constants/* PURE_VIEW */.PD; },
  ROOT_STR: function() { return /* reexport */ dist_constants/* ROOT_STR */.r7; },
  SET_DATA: function() { return /* reexport */ dist_constants/* SET_DATA */.M9; },
  SET_TIMEOUT: function() { return /* reexport */ dist_constants/* SET_TIMEOUT */.DO; },
  STATIC_VIEW: function() { return /* reexport */ dist_constants/* STATIC_VIEW */.fx; },
  STYLE: function() { return /* reexport */ dist_constants/* STYLE */.Y; },
  SVGElement: function() { return /* reexport */ SVGElement; },
  Style: function() { return /* reexport */ style/* Style */.O; },
  TARGET: function() { return /* reexport */ dist_constants/* TARGET */.Qn; },
  TARO_RUNTIME: function() { return /* reexport */ dist_constants/* TARO_RUNTIME */.Me; },
  TIME_STAMP: function() { return /* reexport */ dist_constants/* TIME_STAMP */.GK; },
  TOUCHMOVE: function() { return /* reexport */ dist_constants/* TOUCHMOVE */.vx; },
  TYPE: function() { return /* reexport */ dist_constants/* TYPE */.ZE; },
  TaroElement: function() { return /* reexport */ dom_element/* TaroElement */.$; },
  TaroEvent: function() { return /* reexport */ dom_event/* TaroEvent */.Nd; },
  TaroNode: function() { return /* reexport */ node/* TaroNode */.X; },
  TaroRootElement: function() { return /* reexport */ root/* TaroRootElement */.p; },
  TaroText: function() { return /* reexport */ dom_text/* TaroText */.s; },
  UID: function() { return /* reexport */ dist_constants/* UID */.V0; },
  URL: function() { return /* reexport */ URL/* TaroURLProvider */.l; },
  URLSearchParams: function() { return /* reexport */ URLSearchParams/* URLSearchParams */.I; },
  VALUE: function() { return /* reexport */ dist_constants/* VALUE */.Qg; },
  VIEW: function() { return /* reexport */ dist_constants/* VIEW */.gR; },
  addLeadingSlash: function() { return /* reexport */ router/* addLeadingSlash */.tb; },
  cancelAnimationFrame: function() { return /* reexport */ raf/* caf */.Ny; },
  convertNumber2PX: function() { return /* reexport */ utils/* convertNumber2PX */.h6; },
  createComponentConfig: function() { return /* reexport */ common/* createComponentConfig */.sq; },
  createEvent: function() { return /* reexport */ dom_event/* createEvent */.lh; },
  createPageConfig: function() { return /* reexport */ common/* createPageConfig */.eU; },
  createRecursiveComponentConfig: function() { return /* reexport */ common/* createRecursiveComponentConfig */.s$; },
  customWrapperCache: function() { return /* reexport */ utils/* customWrapperCache */.DD; },
  debounce: function() { return /* reexport */ lodash/* debounce */.s; },
  document: function() { return /* reexport */ bom_document/* taroDocumentProvider */.F; },
  env: function() { return /* reexport */ env/* default */.A; },
  eventCenter: function() { return /* reexport */ emitter/* eventCenter */.k; },
  eventHandler: function() { return /* reexport */ dom_event/* eventHandler */.$r; },
  eventHandlerTTDom: function() { return /* reexport */ dom_event/* eventHandlerTTDom */.F1; },
  eventSource: function() { return /* reexport */ event_source/* eventSource */.K; },
  extend: function() { return /* reexport */ utils/* extend */.X$; },
  getComponentsAlias: function() { return /* reexport */ utils/* getComponentsAlias */.dg; },
  getComputedStyle: function() { return /* reexport */ getComputedStyle/* taroGetComputedStyleProvider */.S; },
  getCurrentInstance: function() { return /* reexport */ current/* getCurrentInstance */.n; },
  getCurrentPage: function() { return /* reexport */ router/* getCurrentPage */.p$; },
  getHomePage: function() { return /* reexport */ router/* getHomePage */.rE; },
  getOnHideEventKey: function() { return /* reexport */ common/* getOnHideEventKey */.pW; },
  getOnReadyEventKey: function() { return /* reexport */ common/* getOnReadyEventKey */.sQ; },
  getOnShowEventKey: function() { return /* reexport */ common/* getOnShowEventKey */.Er; },
  getPageInstance: function() { return /* reexport */ common/* getPageInstance */.zk; },
  getPath: function() { return /* reexport */ common/* getPath */.Yn; },
  handlePolyfill: function() { return /* reexport */ handlePolyfill; },
  hasBasename: function() { return /* reexport */ router/* hasBasename */.lA; },
  history: function() { return /* reexport */ bom_window/* taroHistoryProvider */.UW; },
  hooks: function() { return /* reexport */ runtime_hooks/* hooks */.JL; },
  hydrate: function() { return /* reexport */ hydrate/* hydrate */.Q; },
  incrementId: function() { return /* reexport */ utils/* incrementId */.F$; },
  injectPageInstance: function() { return /* reexport */ common/* injectPageInstance */.wT; },
  isComment: function() { return /* reexport */ utils/* isComment */.Cn; },
  isElement: function() { return /* reexport */ utils/* isElement */.vq; },
  isHasExtractProp: function() { return /* reexport */ utils/* isHasExtractProp */.Vg; },
  isParentBound: function() { return /* reexport */ utils/* isParentBound */.Bv; },
  isText: function() { return /* reexport */ utils/* isText */.KH; },
  location: function() { return /* reexport */ bom_window/* taroLocationProvider */.fC; },
  navigator: function() { return /* reexport */ bom_navigator/* nav */.C; },
  nextTick: function() { return /* reexport */ next_tick/* nextTick */.d; },
  now: function() { return /* reexport */ raf/* now */.tB; },
  options: function() { return /* reexport */ options/* options */.f; },
  parseUrl: function() { return /* reexport */ URL/* parseUrl */.D; },
  perf: function() { return /* reexport */ perf/* perf */.k; },
  removePageInstance: function() { return /* reexport */ common/* removePageInstance */.RW; },
  requestAnimationFrame: function() { return /* reexport */ raf/* raf */.er; },
  safeExecute: function() { return /* reexport */ common/* safeExecute */.V5; },
  setInnerHTML: function() { return /* reexport */ setInnerHTML; },
  shortcutAttr: function() { return /* reexport */ utils/* shortcutAttr */.Oc; },
  stringify: function() { return /* reexport */ common/* stringify */.As; },
  stripBasename: function() { return /* reexport */ router/* stripBasename */.pb; },
  stripSuffix: function() { return /* reexport */ router/* stripSuffix */.yK; },
  stripTrailing: function() { return /* reexport */ router/* stripTrailing */.Hl; },
  throttle: function() { return /* reexport */ lodash/* throttle */.n; },
  window: function() { return /* reexport */ bom_window/* taroWindowProvider */.mw; }
});

// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/constants.js
var constants = __webpack_require__(8885);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/node.js + 1 modules
var node = __webpack_require__(3897);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/options.js
var options = __webpack_require__(9489);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 1 modules
var slicedToArray = __webpack_require__(5544);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/is.js
var is = __webpack_require__(7766);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
var classCallCheck = __webpack_require__(3029);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/createClass.js
var createClass = __webpack_require__(2901);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/inner-html/scanner.js



function initPosition() {
  return {
    index: 0,
    column: 0,
    line: 0
  };
}
function feedPosition(position, str, len) {
  var start = position.index;
  var end = position.index = start + len;
  for (var i = start; i < end; i++) {
    var char = str.charAt(i);
    if (char === '\n') {
      position.line++;
      position.column = 0;
    } else {
      position.column++;
    }
  }
}
function jumpPosition(position, str, end) {
  var len = end - position.index;
  return feedPosition(position, str, len);
}
function copyPosition(position) {
  return {
    index: position.index,
    line: position.line,
    column: position.column
  };
}
var whitespace = /\s/;
function isWhitespaceChar(char) {
  return whitespace.test(char);
}
var equalSign = /=/;
function isEqualSignChar(char) {
  return equalSign.test(char);
}
function shouldBeIgnore(tagName) {
  var name = tagName.toLowerCase();
  if (options/* options */.f.html.skipElements.has(name)) {
    return true;
  }
  return false;
}
var alphanumeric = /[A-Za-z0-9]/;
function findTextEnd(str, index) {
  while (true) {
    var textEnd = str.indexOf('<', index);
    if (textEnd === -1) {
      return textEnd;
    }
    var char = str.charAt(textEnd + 1);
    if (char === '/' || char === '!' || alphanumeric.test(char)) {
      return textEnd;
    }
    index = textEnd + 1;
  }
}
function isWordEnd(cursor, wordBegin, html) {
  if (!isWhitespaceChar(html.charAt(cursor))) return false;
  var len = html.length;
  // backward
  for (var i = cursor - 1; i > wordBegin; i--) {
    var char = html.charAt(i);
    if (!isWhitespaceChar(char)) {
      if (isEqualSignChar(char)) return false;
      break;
    }
  }
  // forward
  for (var _i = cursor + 1; _i < len; _i++) {
    var _char = html.charAt(_i);
    if (!isWhitespaceChar(_char)) {
      if (isEqualSignChar(_char)) return false;
      return true;
    }
  }
}
var Scanner = /*#__PURE__*/function () {
  function Scanner(html) {
    (0,classCallCheck/* default */.A)(this, Scanner);
    this.tokens = [];
    this.position = initPosition();
    this.html = html;
  }
  return (0,createClass/* default */.A)(Scanner, [{
    key: "scan",
    value: function scan() {
      var html = this.html,
        position = this.position;
      var len = html.length;
      while (position.index < len) {
        var start = position.index;
        this.scanText();
        if (position.index === start) {
          var isComment = html.startsWith('!--', start + 1);
          if (isComment) {
            this.scanComment();
          } else {
            var tagName = this.scanTag();
            if (shouldBeIgnore(tagName)) {
              this.scanSkipTag(tagName);
            }
          }
        }
      }
      return this.tokens;
    }
  }, {
    key: "scanText",
    value: function scanText() {
      var type = 'text';
      var html = this.html,
        position = this.position;
      var textEnd = findTextEnd(html, position.index);
      if (textEnd === position.index) {
        return;
      }
      if (textEnd === -1) {
        textEnd = html.length;
      }
      var start = copyPosition(position);
      var content = html.slice(position.index, textEnd);
      jumpPosition(position, html, textEnd);
      var end = copyPosition(position);
      this.tokens.push({
        type: type,
        content: content,
        position: {
          start: start,
          end: end
        }
      });
    }
  }, {
    key: "scanComment",
    value: function scanComment() {
      var type = 'comment';
      var html = this.html,
        position = this.position;
      var start = copyPosition(position);
      feedPosition(position, html, 4); // "<!--".length
      var contentEnd = html.indexOf('-->', position.index);
      var commentEnd = contentEnd + 3; // "-->".length
      if (contentEnd === -1) {
        contentEnd = commentEnd = html.length;
      }
      var content = html.slice(position.index, contentEnd);
      jumpPosition(position, html, commentEnd);
      this.tokens.push({
        type: type,
        content: content,
        position: {
          start: start,
          end: copyPosition(position)
        }
      });
    }
  }, {
    key: "scanTag",
    value: function scanTag() {
      this.scanTagStart();
      var tagName = this.scanTagName();
      this.scanAttrs();
      this.scanTagEnd();
      return tagName;
    }
  }, {
    key: "scanTagStart",
    value: function scanTagStart() {
      var type = 'tag-start';
      var html = this.html,
        position = this.position;
      var secondChar = html.charAt(position.index + 1);
      var close = secondChar === '/';
      var start = copyPosition(position);
      feedPosition(position, html, close ? 2 : 1);
      this.tokens.push({
        type: type,
        close: close,
        position: {
          start: start
        }
      });
    }
  }, {
    key: "scanTagEnd",
    value: function scanTagEnd() {
      var type = 'tag-end';
      var html = this.html,
        position = this.position;
      var firstChar = html.charAt(position.index);
      var close = firstChar === '/';
      feedPosition(position, html, close ? 2 : 1);
      var end = copyPosition(position);
      this.tokens.push({
        type: type,
        close: close,
        position: {
          end: end
        }
      });
    }
  }, {
    key: "scanTagName",
    value: function scanTagName() {
      var type = 'tag';
      var html = this.html,
        position = this.position;
      var len = html.length;
      var start = position.index;
      while (start < len) {
        var char = html.charAt(start);
        var isTagChar = !(isWhitespaceChar(char) || char === '/' || char === '>');
        if (isTagChar) break;
        start++;
      }
      var end = start + 1;
      while (end < len) {
        var _char2 = html.charAt(end);
        var _isTagChar = !(isWhitespaceChar(_char2) || _char2 === '/' || _char2 === '>');
        if (!_isTagChar) break;
        end++;
      }
      jumpPosition(position, html, end);
      var tagName = html.slice(start, end);
      this.tokens.push({
        type: type,
        content: tagName
      });
      return tagName;
    }
  }, {
    key: "scanAttrs",
    value: function scanAttrs() {
      var html = this.html,
        position = this.position,
        tokens = this.tokens;
      var cursor = position.index;
      var quote = null; // null, single-, or double-quote
      var wordBegin = cursor; // index of word start
      var words = []; // "key", "key=value", "key='value'", etc
      var len = html.length;
      while (cursor < len) {
        var char = html.charAt(cursor);
        if (quote) {
          var isQuoteEnd = char === quote;
          if (isQuoteEnd) {
            quote = null;
          }
          cursor++;
          continue;
        }
        var isTagEnd = char === '/' || char === '>';
        if (isTagEnd) {
          if (cursor !== wordBegin) {
            words.push(html.slice(wordBegin, cursor));
          }
          break;
        }
        if (isWordEnd(cursor, wordBegin, html)) {
          if (cursor !== wordBegin) {
            words.push(html.slice(wordBegin, cursor));
          }
          wordBegin = cursor + 1;
          cursor++;
          continue;
        }
        var isQuoteStart = char === '\'' || char === '"';
        if (isQuoteStart) {
          quote = char;
          cursor++;
          continue;
        }
        cursor++;
      }
      jumpPosition(position, html, cursor);
      var wLen = words.length;
      var type = 'attribute';
      for (var i = 0; i < wLen; i++) {
        var word = words[i];
        var isNotPair = word.includes('=');
        if (isNotPair) {
          var secondWord = words[i + 1];
          if (secondWord && secondWord.startsWith('=')) {
            if (secondWord.length > 1) {
              var newWord = word + secondWord;
              tokens.push({
                type: type,
                content: newWord
              });
              i += 1;
              continue;
            }
            var thirdWord = words[i + 2];
            i += 1;
            if (thirdWord) {
              var _newWord = word + '=' + thirdWord;
              tokens.push({
                type: type,
                content: _newWord
              });
              i += 1;
              continue;
            }
          }
        }
        if (word.endsWith('=')) {
          var _secondWord = words[i + 1];
          if (_secondWord && !_secondWord.includes('=')) {
            var _newWord2 = word + _secondWord;
            tokens.push({
              type: type,
              content: _newWord2
            });
            i += 1;
            continue;
          }
          var _newWord3 = word.slice(0, -1);
          tokens.push({
            type: type,
            content: _newWord3
          });
          continue;
        }
        tokens.push({
          type: type,
          content: word
        });
      }
    }
  }, {
    key: "scanSkipTag",
    value: function scanSkipTag(tagName) {
      var html = this.html,
        position = this.position;
      var safeTagName = tagName.toLowerCase();
      var len = html.length;
      while (position.index < len) {
        var nextTag = html.indexOf('</', position.index);
        if (nextTag === -1) {
          this.scanText();
          break;
        }
        jumpPosition(position, html, nextTag);
        var name = this.scanTag();
        if (safeTagName === name.toLowerCase()) {
          break;
        }
      }
    }
  }]);
}();

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/inner-html/utils.js
function unquote(str) {
  var car = str.charAt(0);
  var end = str.length - 1;
  var isQuoteStart = car === '"' || car === "'";
  if (isQuoteStart && car === str.charAt(end)) {
    return str.slice(1, end);
  }
  return str;
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/inner-html/style.js




var LEFT_BRACKET = '{';
var RIGHT_BRACKET = '}';
var CLASS_SELECTOR = '.';
var ID_SELECTOR = '#';
var CHILD_COMBINATOR = '>';
var GENERAL_SIBLING_COMBINATOR = '~';
var ADJACENT_SIBLING_COMBINATOR = '+';
var StyleTagParser = /*#__PURE__*/function () {
  function StyleTagParser() {
    (0,classCallCheck/* default */.A)(this, StyleTagParser);
    this.styles = [];
  }
  return (0,createClass/* default */.A)(StyleTagParser, [{
    key: "extractStyle",
    value: function extractStyle(src) {
      var _this = this;
      var REG_STYLE = /<style\s?[^>]*>((.|\n|\s)+?)<\/style>/g;
      var html = src;
      // let html = src.replace(/\n/g, '')
      html = html.replace(REG_STYLE, function (_, $1) {
        var style = $1.trim();
        _this.stringToSelector(style);
        return '';
      });
      return html.trim();
    }
  }, {
    key: "stringToSelector",
    value: function stringToSelector(style) {
      var _this2 = this;
      var lb = style.indexOf(LEFT_BRACKET);
      var _loop = function _loop() {
        var rb = style.indexOf(RIGHT_BRACKET);
        var selectors = style.slice(0, lb).trim();
        var content = style.slice(lb + 1, rb);
        content = content.replace(/:(.*);/g, function (_, $1) {
          var t = $1.trim().replace(/ +/g, '+++');
          return ":".concat(t, ";");
        });
        content = content.replace(/ /g, '');
        content = content.replace(/\+\+\+/g, ' ');
        if (!/;$/.test(content)) {
          content += ';';
        }
        selectors.split(',').forEach(function (src) {
          var selectorList = _this2.parseSelector(src);
          _this2.styles.push({
            content: content,
            selectorList: selectorList
          });
        });
        style = style.slice(rb + 1);
        lb = style.indexOf(LEFT_BRACKET);
      };
      while (lb > -1) {
        _loop();
      }
      // console.log('res this.styles: ', this.styles)
    }
  }, {
    key: "parseSelector",
    value: function parseSelector(src) {
      var list = src.trim().replace(/ *([>~+]) */g, ' $1').replace(/ +/g, ' ').replace(/\[\s*([^[\]=\s]+)\s*=\s*([^[\]=\s]+)\s*\]/g, '[$1=$2]').split(' ');
      var selectors = list.map(function (item) {
        var firstChar = item.charAt(0);
        var selector = {
          isChild: firstChar === CHILD_COMBINATOR,
          isGeneralSibling: firstChar === GENERAL_SIBLING_COMBINATOR,
          isAdjacentSibling: firstChar === ADJACENT_SIBLING_COMBINATOR,
          tag: null,
          id: null,
          class: [],
          attrs: []
        };
        item = item.replace(/^[>~+]/, '');
        // 属性选择器
        item = item.replace(/\[(.+?)\]/g, function (_, $1) {
          var _$1$split = $1.split('='),
            _$1$split2 = (0,slicedToArray/* default */.A)(_$1$split, 2),
            key = _$1$split2[0],
            value = _$1$split2[1];
          var all = $1.indexOf('=') === -1;
          var attr = {
            all: all,
            key: key,
            value: all ? null : value
          };
          selector.attrs.push(attr);
          return '';
        });
        item = item.replace(/([.#][A-Za-z0-9-_]+)/g, function (_, $1) {
          if ($1[0] === ID_SELECTOR) {
            // id 选择器
            selector.id = $1.substr(1);
          } else if ($1[0] === CLASS_SELECTOR) {
            // class 选择器
            selector.class.push($1.substr(1));
          }
          return '';
        });
        // 标签选择器
        if (item !== '') {
          selector.tag = item;
        }
        return selector;
      });
      return selectors;
    }
  }, {
    key: "matchStyle",
    value: function matchStyle(tagName, el, list) {
      var _this3 = this;
      var res = sortStyles(this.styles).reduce(function (str, _ref, i) {
        var content = _ref.content,
          selectorList = _ref.selectorList;
        var idx = list[i];
        var selector = selectorList[idx];
        var nextSelector = selectorList[idx + 1];
        if ((nextSelector === null || nextSelector === void 0 ? void 0 : nextSelector.isGeneralSibling) || (nextSelector === null || nextSelector === void 0 ? void 0 : nextSelector.isAdjacentSibling)) {
          selector = nextSelector;
          idx += 1;
          list[i] += 1;
        }
        var isMatch = _this3.matchCurrent(tagName, el, selector);
        if (isMatch && selector.isGeneralSibling) {
          var prev = getPreviousElement(el);
          while (prev) {
            if (prev.h5tagName && _this3.matchCurrent(prev.h5tagName, prev, selectorList[idx - 1])) {
              isMatch = true;
              break;
            }
            prev = getPreviousElement(prev);
            isMatch = false;
          }
        }
        if (isMatch && selector.isAdjacentSibling) {
          var _prev = getPreviousElement(el);
          if (!_prev || !_prev.h5tagName) {
            isMatch = false;
          } else {
            var isSiblingMatch = _this3.matchCurrent(_prev.h5tagName, _prev, selectorList[idx - 1]);
            if (!isSiblingMatch) {
              isMatch = false;
            }
          }
        }
        if (isMatch) {
          if (idx === selectorList.length - 1) {
            return str + content;
          } else if (idx < selectorList.length - 1) {
            list[i] += 1;
          }
        } else {
          // 直接子代组合器: >
          if (selector.isChild && idx > 0) {
            list[i] -= 1;
            if (_this3.matchCurrent(tagName, el, selectorList[list[i]])) {
              list[i] += 1;
            }
          }
        }
        return str;
      }, '');
      return res;
    }
  }, {
    key: "matchCurrent",
    value: function matchCurrent(tagName, el, selector) {
      // 标签选择器
      if (selector.tag && selector.tag !== tagName) return false;
      // id 选择器
      if (selector.id && selector.id !== el.id) return false;
      // class 选择器
      if (selector.class.length) {
        var classList = el.className.split(' ');
        for (var i = 0; i < selector.class.length; i++) {
          var cls = selector.class[i];
          if (classList.indexOf(cls) === -1) {
            return false;
          }
        }
      }
      // 属性选择器
      if (selector.attrs.length) {
        for (var _i = 0; _i < selector.attrs.length; _i++) {
          var _selector$attrs$_i = selector.attrs[_i],
            all = _selector$attrs$_i.all,
            key = _selector$attrs$_i.key,
            value = _selector$attrs$_i.value;
          if (all && !el.hasAttribute(key)) {
            return false;
          } else {
            var attr = el.getAttribute(key);
            if (attr !== unquote(value || '')) {
              return false;
            }
          }
        }
      }
      return true;
    }
  }]);
}();
function getPreviousElement(el) {
  var parent = el.parentElement;
  if (!parent) return null;
  var prev = el.previousSibling;
  if (!prev) return null;
  if (prev.nodeType === 1 /* NodeType.ELEMENT_NODE */) {
    return prev;
  } else {
    return getPreviousElement(prev);
  }
}
// 根据 css selector 权重排序: 权重大的靠后
// @WARN 不考虑伪类
// https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Cascade_and_inheritance#specificity_2
function sortStyles(styles) {
  return styles.sort(function (s1, s2) {
    var hundreds1 = getHundredsWeight(s1.selectorList);
    var hundreds2 = getHundredsWeight(s2.selectorList);
    if (hundreds1 !== hundreds2) return hundreds1 - hundreds2;
    var tens1 = getTensWeight(s1.selectorList);
    var tens2 = getTensWeight(s2.selectorList);
    if (tens1 !== tens2) return tens1 - tens2;
    var ones1 = getOnesWeight(s1.selectorList);
    var ones2 = getOnesWeight(s2.selectorList);
    return ones1 - ones2;
  });
}
function getHundredsWeight(selectors) {
  return selectors.reduce(function (pre, cur) {
    return pre + (cur.id ? 1 : 0);
  }, 0);
}
function getTensWeight(selectors) {
  return selectors.reduce(function (pre, cur) {
    return pre + cur.class.length + cur.attrs.length;
  }, 0);
}
function getOnesWeight(selectors) {
  return selectors.reduce(function (pre, cur) {
    return pre + (cur.tag ? 1 : 0);
  }, 0);
}

// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/components.js
var components = __webpack_require__(6570);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/inner-html/tags.js

function makeMap(str, expectsLowerCase) {
  var map = Object.create(null);
  var list = str.split(',');
  for (var i = 0; i < list.length; i++) {
    map[list[i]] = true;
  }
  return function (val) {
    return !!map[val.toLowerCase()];
  };
}
var specialMiniElements = {
  img: 'image',
  iframe: 'web-view'
};
var internalCompsList = Object.keys(components/* internalComponents */.YN).map(function (i) {
  return i.toLowerCase();
}).join(',');
// https://developers.weixin.qq.com/miniprogram/dev/component
var isMiniElements = makeMap(internalCompsList);
// https://developer.mozilla.org/en-US/docs/Web/HTML/Inline_elements
var isInlineElements = makeMap('a,i,abbr,iframe,select,acronym,slot,small,span,bdi,kbd,strong,big,map,sub,sup,br,mark,mark,meter,template,canvas,textarea,cite,object,time,code,output,u,data,picture,tt,datalist,var,dfn,del,q,em,s,embed,samp,b');
// https://developer.mozilla.org/en-US/docs/Web/HTML/Block-level_elements
var isBlockElements = makeMap('address,fieldset,li,article,figcaption,main,aside,figure,nav,blockquote,footer,ol,details,form,p,dialog,h1,h2,h3,h4,h5,h6,pre,dd,header,section,div,hgroup,table,dl,hr,ul,dt');

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/inner-html/parser.js







var closingTagAncestorBreakers = {
  li: ['ul', 'ol', 'menu'],
  dt: ['dl'],
  dd: ['dl'],
  tbody: ['table'],
  thead: ['table'],
  tfoot: ['table'],
  tr: ['table'],
  td: ['table']
};
function hasTerminalParent(tagName, stack) {
  var tagParents = closingTagAncestorBreakers[tagName];
  if (tagParents) {
    var currentIndex = stack.length - 1;
    while (currentIndex >= 0) {
      var parentTagName = stack[currentIndex].tagName;
      if (parentTagName === tagName) {
        break;
      }
      if (tagParents && tagParents.includes(parentTagName)) {
        return true;
      }
      currentIndex--;
    }
  }
  return false;
}
function getTagName(tag) {
  if (options/* options */.f.html.renderHTMLTag) {
    return tag;
  }
  if (specialMiniElements[tag]) {
    return specialMiniElements[tag];
  } else if (isMiniElements(tag)) {
    return tag;
  } else if (isBlockElements(tag)) {
    return 'view';
  } else if (isInlineElements(tag)) {
    return 'text';
  }
  return 'view';
}
function splitEqual(str) {
  var sep = '=';
  var idx = str.indexOf(sep);
  if (idx === -1) return [str];
  var key = str.slice(0, idx).trim();
  var value = str.slice(idx + sep.length).trim();
  return [key, value];
}
function format(children, document, styleOptions, parent) {
  return children.filter(function (child) {
    // 过滤注释和空文本节点
    if (child.type === 'comment') {
      return false;
    } else if (child.type === 'text') {
      return child.content !== '';
    }
    return true;
  }).map(function (child) {
    // 文本节点
    if (child.type === 'text') {
      var text = document.createTextNode(child.content);
      if ((0,is/* isFunction */.Tn)(options/* options */.f.html.transformText)) {
        text = options/* options */.f.html.transformText(text, child);
      }
      parent === null || parent === void 0 ? void 0 : parent.appendChild(text);
      return text;
    }
    var el = document.createElement(getTagName(child.tagName));
    el.h5tagName = child.tagName;
    parent === null || parent === void 0 ? void 0 : parent.appendChild(el);
    if (!options/* options */.f.html.renderHTMLTag) {
      el.className = "h5-".concat(child.tagName);
    }
    for (var i = 0; i < child.attributes.length; i++) {
      var attr = child.attributes[i];
      var _splitEqual = splitEqual(attr),
        _splitEqual2 = (0,slicedToArray/* default */.A)(_splitEqual, 2),
        key = _splitEqual2[0],
        value = _splitEqual2[1];
      if (key === 'class') {
        el.className += ' ' + unquote(value);
      } else if (key[0] === 'o' && key[1] === 'n') {
        continue;
      } else {
        el.setAttribute(key, value == null ? true : unquote(value));
      }
    }
    var styleTagParser = styleOptions.styleTagParser,
      descendantList = styleOptions.descendantList;
    var list = descendantList.slice();
    var style = styleTagParser.matchStyle(child.tagName, el, list);
    el.setAttribute('style', style + el.style.cssText);
    // console.log('style, ', style)
    format(child.children, document, {
      styleTagParser: styleTagParser,
      descendantList: list
    }, el);
    if ((0,is/* isFunction */.Tn)(options/* options */.f.html.transformElement)) {
      return options/* options */.f.html.transformElement(el, child);
    }
    return el;
  });
}
function parser(html, document) {
  var styleTagParser = new StyleTagParser();
  html = styleTagParser.extractStyle(html);
  var tokens = new Scanner(html).scan();
  var root = {
    tagName: '',
    children: [],
    type: 'element',
    attributes: []
  };
  var state = {
    tokens: tokens,
    cursor: 0,
    stack: [root]
  };
  parse(state);
  return format(root.children, document, {
    styleTagParser: styleTagParser,
    descendantList: Array(styleTagParser.styles.length).fill(0)
  });
}
function parse(state) {
  var tokens = state.tokens,
    stack = state.stack;
  var cursor = state.cursor;
  var len = tokens.length;
  var nodes = stack[stack.length - 1].children;
  while (cursor < len) {
    var token = tokens[cursor];
    if (token.type !== 'tag-start') {
      // comment or text
      nodes.push(token);
      cursor++;
      continue;
    }
    var tagToken = tokens[++cursor];
    cursor++;
    var tagName = tagToken.content.toLowerCase();
    if (token.close) {
      var index = stack.length;
      var shouldRewind = false;
      while (--index > -1) {
        if (stack[index].tagName === tagName) {
          shouldRewind = true;
          break;
        }
      }
      while (cursor < len) {
        var endToken = tokens[cursor];
        if (endToken.type !== 'tag-end') break;
        cursor++;
      }
      if (shouldRewind) {
        stack.splice(index);
        break;
      } else {
        continue;
      }
    }
    var isClosingTag = options/* options */.f.html.closingElements.has(tagName);
    var shouldRewindToAutoClose = isClosingTag;
    if (shouldRewindToAutoClose) {
      shouldRewindToAutoClose = !hasTerminalParent(tagName, stack);
    }
    if (shouldRewindToAutoClose) {
      var currentIndex = stack.length - 1;
      while (currentIndex > 0) {
        if (tagName === stack[currentIndex].tagName) {
          stack.splice(currentIndex);
          var previousIndex = currentIndex - 1;
          nodes = stack[previousIndex].children;
          break;
        }
        currentIndex = currentIndex - 1;
      }
    }
    var attributes = [];
    var attrToken = void 0;
    while (cursor < len) {
      attrToken = tokens[cursor];
      if (attrToken.type === 'tag-end') break;
      attributes.push(attrToken.content);
      cursor++;
    }
    cursor++;
    var children = [];
    var element = {
      type: 'element',
      tagName: tagToken.content,
      attributes: attributes,
      children: children
    };
    nodes.push(element);
    var hasChildren = !(attrToken.close || options/* options */.f.html.voidElements.has(tagName));
    if (hasChildren) {
      stack.push({
        tagName: tagName,
        children: children
      });
      var innerState = {
        tokens: tokens,
        cursor: cursor,
        stack: stack
      };
      parse(innerState);
      cursor = innerState.cursor;
    }
  }
  state.cursor = cursor;
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/inner-html/html.js



options/* options */.f.html = {
  skipElements: new Set(['style', 'script']),
  voidElements: new Set(['!doctype', 'area', 'base', 'br', 'col', 'command', 'embed', 'hr', 'img', 'input', 'keygen', 'link', 'meta', 'param', 'source', 'track', 'wbr']),
  closingElements: new Set(['html', 'head', 'body', 'p', 'dt', 'dd', 'li', 'option', 'thead', 'th', 'tbody', 'tr', 'td', 'tfoot', 'colgroup']),
  renderHTMLTag: false
};
function setInnerHTML(element, html) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
  var ownerDocument = element.ownerDocument;
  if (false) {}
  var children = parser(html, ownerDocument);
  for (var i = 0; i < children.length; i++) {
    element.appendChild(children[i]);
  }
}

;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/index.js






if ("mini" !== constants/* PLATFORM_TYPE */.pD.WEB && "mini" !== constants/* PLATFORM_TYPE */.pD.HARMONY) {
  if (true) {
    node/* TaroNode */.X.extend('innerHTML', {
      set: function set(html) {
        setInnerHTML.call(this, this, html);
      },
      get: function get() {
        return '';
      }
    });
    if (false) {}
  }
  if (false) {}
  if (false) {}
  if (false) {}
  if (false) {}
}
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/env.js
var env = __webpack_require__(9260);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/event-emitter.js
var event_emitter = __webpack_require__(7819);
// EXTERNAL MODULE: ./node_modules/@tarojs/shared/dist/runtime-hooks.js
var runtime_hooks = __webpack_require__(6021);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/document.js + 4 modules
var bom_document = __webpack_require__(6866);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/getComputedStyle.js
var getComputedStyle = __webpack_require__(7432);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/history.js
var bom_history = __webpack_require__(1554);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/location.js
var bom_location = __webpack_require__(6079);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/navigator.js
var bom_navigator = __webpack_require__(5943);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/raf.js
var raf = __webpack_require__(3363);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/URL.js
var URL = __webpack_require__(831);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/URLSearchParams.js
var URLSearchParams = __webpack_require__(1389);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/bom/window.js
var bom_window = __webpack_require__(7860);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/element.js + 4 modules
var dom_element = __webpack_require__(1582);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/event.js
var dom_event = __webpack_require__(6696);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/form.js
var dom_form = __webpack_require__(8480);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/root.js
var root = __webpack_require__(9602);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/style.js + 2 modules
var style = __webpack_require__(636);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/callSuper.js + 2 modules
var callSuper = __webpack_require__(6919);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/inherits.js
var inherits = __webpack_require__(5501);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/dom/svg.js






// for Vue3
var SVGElement = /*#__PURE__*/function (_TaroElement) {
  function SVGElement() {
    (0,classCallCheck/* default */.A)(this, SVGElement);
    return (0,callSuper/* default */.A)(this, SVGElement, arguments);
  }
  (0,inherits/* default */.A)(SVGElement, _TaroElement);
  return (0,createClass/* default */.A)(SVGElement);
}(dom_element/* TaroElement */.$);

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/text.js
var dom_text = __webpack_require__(3173);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom-external/mutation-observer/index.js + 1 modules
var mutation_observer = __webpack_require__(1702);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/constants/index.js
var dist_constants = __webpack_require__(2709);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/current.js
var current = __webpack_require__(5518);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dom/event-source.js + 3 modules
var event_source = __webpack_require__(5121);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dsl/common.js
var common = __webpack_require__(8870);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/emitter/emitter.js
var emitter = __webpack_require__(3896);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/hydrate.js
var hydrate = __webpack_require__(8132);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/next-tick.js
var next_tick = __webpack_require__(8322);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/perf.js
var perf = __webpack_require__(7768);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/utils/index.js
var utils = __webpack_require__(4733);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/polyfill/index.js




function handlePolyfill() {
  if (false) {}
  if (false) {}
  if (false) {}
  if (false) {}
  if (false) {}
  // Exit early if we're not running in a browser.
  if (false) {}
}
if (false) {}

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/utils/lodash.js
var lodash = __webpack_require__(9924);
// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/utils/router.js
var router = __webpack_require__(9844);
;// CONCATENATED MODULE: ./node_modules/@tarojs/runtime/dist/index.js




































/***/ }),

/***/ 8322:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   d: function() { return /* binding */ nextTick; }
/* harmony export */ });
/* harmony import */ var _current_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5518);
/* harmony import */ var _env_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(9260);


var TIMEOUT = 100;
var nextTick = function nextTick(cb, ctx) {
  var beginTime = Date.now();
  var router = _current_js__WEBPACK_IMPORTED_MODULE_0__/* .Current */ .E.router;
  var timerFunc = function timerFunc() {
    setTimeout(function () {
      ctx ? cb.call(ctx) : cb();
    }, 1);
  };
  if (router === null) return timerFunc();
  var path = router.$taroPath;
  /**
   * 三种情况
   *   1. 调用 nextTick 时，pendingUpdate 已经从 true 变为 false（即已更新完成），那么需要光等 100ms
   *   2. 调用 nextTick 时，pendingUpdate 为 true，那么刚好可以搭上便车
   *   3. 调用 nextTick 时，pendingUpdate 还是 false，框架仍未启动更新逻辑，这时最多轮询 100ms，等待 pendingUpdate 变为 true。
   */
  function next() {
    var _a, _b, _c;
    var pageElement = _env_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A.document.getElementById(path);
    if (pageElement === null || pageElement === void 0 ? void 0 : pageElement.pendingUpdate) {
      if (false) {} else {
        pageElement.enqueueUpdateCallback(cb, ctx);
      }
    } else if (Date.now() - beginTime > TIMEOUT) {
      timerFunc();
    } else {
      setTimeout(function () {
        return next();
      }, 20);
    }
  }
  next();
};


/***/ }),

/***/ 9489:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   f: function() { return /* binding */ options; }
/* harmony export */ });
var options = {
  prerender: true,
  debug: false
};


/***/ }),

/***/ 7768:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   k: function() { return /* binding */ perf; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2901);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1635);
/* harmony import */ var _options_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9489);
/* harmony import */ var _utils_lodash_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9924);








var _Performance_instances, _Performance_parseTime;
var Performance = /*#__PURE__*/function () {
  function Performance() {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, Performance);
    _Performance_instances.add(this);
    this.recorder = new Map();
  }
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(Performance, [{
    key: "start",
    value: function start(id) {
      if (!_options_js__WEBPACK_IMPORTED_MODULE_2__/* .options */ .f.debug) {
        return;
      }
      this.recorder.set(id, Date.now());
    }
  }, {
    key: "stop",
    value: function stop(id) {
      var now = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Date.now();
      if (!_options_js__WEBPACK_IMPORTED_MODULE_2__/* .options */ .f.debug) {
        return;
      }
      var prev = this.recorder.get(id);
      if (!(prev >= 0)) return;
      this.recorder.delete(id);
      var time = now - prev;
      // eslint-disable-next-line no-console
      console.log("".concat(id, " \u65F6\u957F\uFF1A ").concat(time, "ms \u5F00\u59CB\u65F6\u95F4\uFF1A").concat((0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _Performance_instances, "m", _Performance_parseTime).call(this, prev), " \u7ED3\u675F\u65F6\u95F4\uFF1A").concat((0,tslib__WEBPACK_IMPORTED_MODULE_3__/* .__classPrivateFieldGet */ .gn)(this, _Performance_instances, "m", _Performance_parseTime).call(this, now)));
    }
  }, {
    key: "delayStop",
    value: function delayStop(id) {
      var _this = this;
      var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 500;
      if (!_options_js__WEBPACK_IMPORTED_MODULE_2__/* .options */ .f.debug) {
        return;
      }
      return (0,_utils_lodash_js__WEBPACK_IMPORTED_MODULE_4__/* .debounce */ .s)(function () {
        var now = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : Date.now();
        var cb = arguments.length > 1 ? arguments[1] : undefined;
        _this.stop(id, now);
        cb === null || cb === void 0 ? void 0 : cb();
      }, delay);
    }
  }]);
}();
_Performance_instances = new WeakSet(), _Performance_parseTime = function _Performance_parseTime(time) {
  var d = new Date(time);
  return "".concat(d.getHours(), ":").concat(d.getMinutes(), ":").concat(d.getSeconds(), ".").concat("".concat(d.getMilliseconds()).padStart(3, '0'));
};
var perf = new Performance();


/***/ }),

/***/ 2587:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   b: function() { return /* binding */ RuntimeCache; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2901);


/**
 * 一个小型缓存池，用于在切换页面时，存储一些上下文信息
 */
var RuntimeCache = /*#__PURE__*/function () {
  function RuntimeCache(name) {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, RuntimeCache);
    this.cache = new Map();
    this.name = name;
  }
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(RuntimeCache, [{
    key: "has",
    value: function has(identifier) {
      return this.cache.has(identifier);
    }
  }, {
    key: "set",
    value: function set(identifier, ctx) {
      if (identifier && ctx) {
        this.cache.set(identifier, ctx);
      }
    }
  }, {
    key: "get",
    value: function get(identifier) {
      if (this.has(identifier)) return this.cache.get(identifier);
    }
  }, {
    key: "delete",
    value: function _delete(identifier) {
      this.cache.delete(identifier);
    }
  }]);
}();


/***/ }),

/***/ 4733:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Bv: function() { return /* binding */ isParentBound; },
/* harmony export */   Cn: function() { return /* binding */ isComment; },
/* harmony export */   DD: function() { return /* binding */ customWrapperCache; },
/* harmony export */   F$: function() { return /* binding */ incrementId; },
/* harmony export */   KH: function() { return /* binding */ isText; },
/* harmony export */   Oc: function() { return /* binding */ shortcutAttr; },
/* harmony export */   Vg: function() { return /* binding */ isHasExtractProp; },
/* harmony export */   X$: function() { return /* binding */ extend; },
/* harmony export */   dg: function() { return /* binding */ getComponentsAlias; },
/* harmony export */   h6: function() { return /* binding */ convertNumber2PX; },
/* harmony export */   vq: function() { return /* binding */ isElement; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(436);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7766);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7225);
/* harmony import */ var _tarojs_shared__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6570);
/* harmony import */ var _constants_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2709);




var incrementId = function incrementId() {
  var chatCodes = [];
  // A-Z
  for (var i = 65; i <= 90; i++) {
    chatCodes.push(i);
  }
  // a-z
  for (var _i = 97; _i <= 122; _i++) {
    chatCodes.push(_i);
  }
  var chatCodesLen = chatCodes.length - 1;
  var list = [0, 0];
  return function () {
    var target = list.map(function (item) {
      return chatCodes[item];
    });
    var res = String.fromCharCode.apply(String, (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(target));
    var tailIdx = list.length - 1;
    list[tailIdx]++;
    while (list[tailIdx] > chatCodesLen) {
      list[tailIdx] = 0;
      tailIdx = tailIdx - 1;
      if (tailIdx < 0) {
        list.push(0);
        break;
      }
      list[tailIdx]++;
    }
    return res;
  };
};
function isElement(node) {
  return node.nodeType === 1 /* NodeType.ELEMENT_NODE */;
}
function isText(node) {
  return node.nodeType === 3 /* NodeType.TEXT_NODE */;
}
function isComment(node) {
  return node.nodeName === _constants_index_js__WEBPACK_IMPORTED_MODULE_1__/* .COMMENT */ .YK;
}
function isHasExtractProp(el) {
  var res = Object.keys(el.props).find(function (prop) {
    return !(/^(class|style|id)$/.test(prop) || prop.startsWith('data-'));
  });
  return Boolean(res);
}
/**
 * 往上寻找组件树直到 root，寻找是否有祖先组件绑定了同类型的事件
 * @param node 当前组件
 * @param type 事件类型
 */
function isParentBound(node, type) {
  var _a;
  while (node = (node === null || node === void 0 ? void 0 : node.parentElement) || null) {
    if (!node || node.nodeName === _constants_index_js__WEBPACK_IMPORTED_MODULE_1__/* .ROOT_STR */ .r7 || node.nodeName === 'root-portal') {
      return false;
    } else if ((_a = node.__handlers[type]) === null || _a === void 0 ? void 0 : _a.length) {
      return true;
    }
  }
  return false;
}
function shortcutAttr(key) {
  switch (key) {
    case _constants_index_js__WEBPACK_IMPORTED_MODULE_1__/* .STYLE */ .Y:
      return "st" /* Shortcuts.Style */;
    case _constants_index_js__WEBPACK_IMPORTED_MODULE_1__.ID:
      return _constants_index_js__WEBPACK_IMPORTED_MODULE_1__/* .UID */ .V0;
    case _constants_index_js__WEBPACK_IMPORTED_MODULE_1__/* .CLASS */ .tp:
      return "cl" /* Shortcuts.Class */;
    default:
      return key;
  }
}
var customWrapperCache = new Map();
function extend(ctor, methodName, options) {
  if ((0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_2__/* .isFunction */ .Tn)(options)) {
    options = {
      value: options
    };
  }
  Object.defineProperty(ctor.prototype, methodName, Object.assign({
    configurable: true,
    enumerable: true
  }, options));
}
var componentsAlias;
function getComponentsAlias() {
  if (!componentsAlias) {
    componentsAlias = (0,_tarojs_shared__WEBPACK_IMPORTED_MODULE_3__/* .getComponentsAlias */ .dg)(_tarojs_shared__WEBPACK_IMPORTED_MODULE_4__/* .internalComponents */ .YN);
  }
  return componentsAlias;
}
function convertNumber2PX(value) {
  return value + 'px';
}


/***/ }),

/***/ 9924:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   n: function() { return /* binding */ throttle; },
/* harmony export */   s: function() { return /* binding */ debounce; }
/* harmony export */ });
function throttle(fn) {
  var threshold = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 250;
  var scope = arguments.length > 2 ? arguments[2] : undefined;
  var lastTime = 0;
  var deferTimer;
  return function () {
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    var context = scope || this;
    var now = Date.now();
    if (now - lastTime > threshold) {
      fn.apply(this, args);
      lastTime = now;
    } else {
      clearTimeout(deferTimer);
      deferTimer = setTimeout(function () {
        lastTime = now;
        fn.apply(context, args);
      }, threshold);
    }
  };
}
function debounce(fn) {
  var ms = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 250;
  var scope = arguments.length > 2 ? arguments[2] : undefined;
  var timer;
  return function () {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      args[_key2] = arguments[_key2];
    }
    var context = scope || this;
    clearTimeout(timer);
    timer = setTimeout(function () {
      fn.apply(context, args);
    }, ms);
  };
}


/***/ }),

/***/ 9844:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Hl: function() { return /* binding */ stripTrailing; },
/* harmony export */   lA: function() { return /* binding */ hasBasename; },
/* harmony export */   p$: function() { return /* binding */ getCurrentPage; },
/* harmony export */   pb: function() { return /* binding */ stripBasename; },
/* harmony export */   rE: function() { return /* binding */ getHomePage; },
/* harmony export */   tb: function() { return /* binding */ addLeadingSlash; },
/* harmony export */   yK: function() { return /* binding */ stripSuffix; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5544);
/* harmony import */ var _bom_window_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7860);



// export const removeLeadingSlash = (str = '') => str.replace(/^\.?\//, '')
// export const removeTrailingSearch = (str = '') => str.replace(/\?[\s\S]*$/, '')
var addLeadingSlash = function addLeadingSlash() {
  var url = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  return url.charAt(0) === '/' ? url : '/' + url;
};
var hasBasename = function hasBasename() {
  var path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var prefix = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  return new RegExp('^' + prefix + '(\\/|\\?|#|$)', 'i').test(path) || path === prefix;
};
var stripBasename = function stripBasename() {
  var path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var prefix = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  return hasBasename(path, prefix) ? path.substring(prefix.length) : path;
};
var stripTrailing = function stripTrailing() {
  var str = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  return str.replace(/[?#][\s\S]*$/, '');
};
var stripSuffix = function stripSuffix() {
  var path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var suffix = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  return path.includes(suffix) ? path.substring(0, path.length - suffix.length) : path;
};
var getHomePage = function getHomePage() {
  var path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var basename = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var customRoutes = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var entryPagePath = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
  var _a;
  var routePath = addLeadingSlash(stripBasename(path, basename));
  var alias = ((_a = Object.entries(customRoutes).find(function (_ref) {
    var _ref2 = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(_ref, 1),
      key = _ref2[0];
    return key === routePath;
  })) === null || _a === void 0 ? void 0 : _a[1]) || routePath;
  return entryPagePath || (typeof alias === 'string' ? alias : alias[0]) || basename;
};
var getCurrentPage = function getCurrentPage() {
  var routerMode = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'hash';
  var basename = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '/';
  var pagePath = routerMode === 'hash' ? _bom_window_js__WEBPACK_IMPORTED_MODULE_1__/* .taroLocationProvider */ .fC.hash.slice(1).split('?')[0] : _bom_window_js__WEBPACK_IMPORTED_MODULE_1__/* .taroLocationProvider */ .fC.pathname;
  return addLeadingSlash(stripBasename(pagePath, basename));
};


/***/ }),

/***/ 6570:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ig: function() { return /* binding */ controlledComponent; },
/* harmony export */   YN: function() { return /* binding */ internalComponents; }
/* harmony export */ });
/* unused harmony exports animation, focusComponents, nestElements, singleQuote, touchEvents, voidElements */
var DEFAULT_EMPTY_ARRAY = '[]';
var NO_DEFAULT_VALUE = '';
var DEFAULT_TRUE = '!0';
var DEFAULT_FALSE = '!1';
var touchEvents = {
  bindTouchStart: NO_DEFAULT_VALUE,
  bindTouchMove: NO_DEFAULT_VALUE,
  bindTouchEnd: NO_DEFAULT_VALUE,
  bindTouchCancel: NO_DEFAULT_VALUE,
  bindLongTap: NO_DEFAULT_VALUE
};
var animation = {
  animation: NO_DEFAULT_VALUE,
  bindAnimationStart: NO_DEFAULT_VALUE,
  bindAnimationIteration: NO_DEFAULT_VALUE,
  bindAnimationEnd: NO_DEFAULT_VALUE,
  bindTransitionEnd: NO_DEFAULT_VALUE
};
function singleQuote(s) {
  return "'".concat(s, "'");
}
var View = Object.assign(Object.assign({
  'hover-class': singleQuote('none'),
  'hover-stop-propagation': DEFAULT_FALSE,
  'hover-start-time': '50',
  'hover-stay-time': '400'
}, touchEvents), animation);
var Icon = {
  type: NO_DEFAULT_VALUE,
  size: '23',
  color: NO_DEFAULT_VALUE
};
var MapComp = Object.assign({
  longitude: NO_DEFAULT_VALUE,
  latitude: NO_DEFAULT_VALUE,
  scale: '16',
  markers: DEFAULT_EMPTY_ARRAY,
  covers: NO_DEFAULT_VALUE,
  polyline: DEFAULT_EMPTY_ARRAY,
  circles: DEFAULT_EMPTY_ARRAY,
  controls: DEFAULT_EMPTY_ARRAY,
  'include-points': DEFAULT_EMPTY_ARRAY,
  'show-location': NO_DEFAULT_VALUE,
  'layer-style': '1',
  bindMarkerTap: NO_DEFAULT_VALUE,
  bindControlTap: NO_DEFAULT_VALUE,
  bindCalloutTap: NO_DEFAULT_VALUE,
  bindUpdated: NO_DEFAULT_VALUE
}, touchEvents);
var Progress = {
  percent: NO_DEFAULT_VALUE,
  'stroke-width': '6',
  color: singleQuote('#09BB07'),
  activeColor: singleQuote('#09BB07'),
  backgroundColor: singleQuote('#EBEBEB'),
  active: DEFAULT_FALSE,
  'active-mode': singleQuote('backwards'),
  'show-info': DEFAULT_FALSE
};
var RichText = {
  nodes: DEFAULT_EMPTY_ARRAY
};
var Text = Object.assign({
  selectable: DEFAULT_FALSE,
  space: NO_DEFAULT_VALUE,
  decode: DEFAULT_FALSE
}, touchEvents);
var Button = Object.assign({
  size: singleQuote('default'),
  type: NO_DEFAULT_VALUE,
  plain: DEFAULT_FALSE,
  disabled: NO_DEFAULT_VALUE,
  loading: DEFAULT_FALSE,
  'form-type': NO_DEFAULT_VALUE,
  'open-type': NO_DEFAULT_VALUE,
  'hover-class': singleQuote('button-hover'),
  'hover-stop-propagation': DEFAULT_FALSE,
  'hover-start-time': '20',
  'hover-stay-time': '70',
  name: NO_DEFAULT_VALUE,
  bindagreeprivacyauthorization: NO_DEFAULT_VALUE
}, touchEvents);
var Checkbox = {
  value: NO_DEFAULT_VALUE,
  disabled: NO_DEFAULT_VALUE,
  checked: DEFAULT_FALSE,
  color: singleQuote('#09BB07'),
  name: NO_DEFAULT_VALUE
};
var CheckboxGroup = {
  bindChange: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var Form = {
  'report-submit': DEFAULT_FALSE,
  bindSubmit: NO_DEFAULT_VALUE,
  bindReset: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var Input = {
  value: NO_DEFAULT_VALUE,
  type: singleQuote(NO_DEFAULT_VALUE),
  password: DEFAULT_FALSE,
  placeholder: NO_DEFAULT_VALUE,
  'placeholder-style': NO_DEFAULT_VALUE,
  'placeholder-class': singleQuote('input-placeholder'),
  disabled: NO_DEFAULT_VALUE,
  maxlength: '140',
  'cursor-spacing': '0',
  focus: DEFAULT_FALSE,
  'confirm-type': singleQuote('done'),
  'confirm-hold': DEFAULT_FALSE,
  cursor: '-1',
  'selection-start': '-1',
  'selection-end': '-1',
  bindInput: NO_DEFAULT_VALUE,
  bindFocus: NO_DEFAULT_VALUE,
  bindBlur: NO_DEFAULT_VALUE,
  bindConfirm: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var Label = Object.assign({
  for: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
}, touchEvents);
var Picker = {
  mode: singleQuote('selector'),
  disabled: NO_DEFAULT_VALUE,
  range: NO_DEFAULT_VALUE,
  'range-key': NO_DEFAULT_VALUE,
  value: NO_DEFAULT_VALUE,
  start: NO_DEFAULT_VALUE,
  end: NO_DEFAULT_VALUE,
  fields: singleQuote('day'),
  'custom-item': NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE,
  bindCancel: NO_DEFAULT_VALUE,
  bindChange: NO_DEFAULT_VALUE,
  bindColumnChange: NO_DEFAULT_VALUE
};
var PickerView = {
  value: NO_DEFAULT_VALUE,
  'indicator-style': NO_DEFAULT_VALUE,
  'indicator-class': NO_DEFAULT_VALUE,
  'mask-style': NO_DEFAULT_VALUE,
  'mask-class': NO_DEFAULT_VALUE,
  bindChange: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var PickerViewColumn = {
  name: NO_DEFAULT_VALUE
};
var Radio = {
  value: NO_DEFAULT_VALUE,
  checked: DEFAULT_FALSE,
  disabled: NO_DEFAULT_VALUE,
  color: singleQuote('#09BB07'),
  name: NO_DEFAULT_VALUE
};
var RadioGroup = {
  bindChange: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var Slider = {
  min: '0',
  max: '100',
  step: '1',
  disabled: NO_DEFAULT_VALUE,
  value: '0',
  activeColor: singleQuote('#1aad19'),
  backgroundColor: singleQuote('#e9e9e9'),
  'block-size': '28',
  'block-color': singleQuote('#ffffff'),
  'show-value': DEFAULT_FALSE,
  bindChange: NO_DEFAULT_VALUE,
  bindChanging: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var Switch = {
  checked: DEFAULT_FALSE,
  disabled: NO_DEFAULT_VALUE,
  type: singleQuote('switch'),
  color: singleQuote('#04BE02'),
  bindChange: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var Textarea = {
  value: NO_DEFAULT_VALUE,
  placeholder: NO_DEFAULT_VALUE,
  'placeholder-style': NO_DEFAULT_VALUE,
  'placeholder-class': singleQuote('textarea-placeholder'),
  disabled: NO_DEFAULT_VALUE,
  maxlength: '140',
  'auto-focus': DEFAULT_FALSE,
  focus: DEFAULT_FALSE,
  'auto-height': DEFAULT_FALSE,
  fixed: DEFAULT_FALSE,
  'cursor-spacing': '0',
  cursor: '-1',
  'selection-start': '-1',
  'selection-end': '-1',
  bindFocus: NO_DEFAULT_VALUE,
  bindBlur: NO_DEFAULT_VALUE,
  bindLineChange: NO_DEFAULT_VALUE,
  bindInput: NO_DEFAULT_VALUE,
  bindConfirm: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE
};
var CoverImage = {
  src: NO_DEFAULT_VALUE,
  bindLoad: 'eh',
  bindError: 'eh'
};
var CoverView = Object.assign({
  'scroll-top': DEFAULT_FALSE
}, touchEvents);
var MovableArea = {
  'scale-area': DEFAULT_FALSE
};
var MovableView = Object.assign(Object.assign({
  direction: 'none',
  inertia: DEFAULT_FALSE,
  'out-of-bounds': DEFAULT_FALSE,
  x: NO_DEFAULT_VALUE,
  y: NO_DEFAULT_VALUE,
  damping: '20',
  friction: '2',
  disabled: NO_DEFAULT_VALUE,
  scale: DEFAULT_FALSE,
  'scale-min': '0.5',
  'scale-max': '10',
  'scale-value': '1',
  bindChange: NO_DEFAULT_VALUE,
  bindScale: NO_DEFAULT_VALUE,
  bindHTouchMove: NO_DEFAULT_VALUE,
  bindVTouchMove: NO_DEFAULT_VALUE,
  width: singleQuote('10px'),
  height: singleQuote('10px')
}, touchEvents), animation);
var ScrollView = Object.assign(Object.assign({
  'scroll-x': DEFAULT_FALSE,
  'scroll-y': DEFAULT_FALSE,
  'upper-threshold': '50',
  'lower-threshold': '50',
  'scroll-top': NO_DEFAULT_VALUE,
  'scroll-left': NO_DEFAULT_VALUE,
  'scroll-into-view': NO_DEFAULT_VALUE,
  'scroll-with-animation': DEFAULT_FALSE,
  'enable-back-to-top': DEFAULT_FALSE,
  bindScrollToUpper: NO_DEFAULT_VALUE,
  bindScrollToLower: NO_DEFAULT_VALUE,
  bindScroll: NO_DEFAULT_VALUE
}, touchEvents), animation);
var Swiper = Object.assign({
  'indicator-dots': DEFAULT_FALSE,
  'indicator-color': singleQuote('rgba(0, 0, 0, .3)'),
  'indicator-active-color': singleQuote('#000000'),
  autoplay: DEFAULT_FALSE,
  current: '0',
  interval: '5000',
  duration: '500',
  circular: DEFAULT_FALSE,
  vertical: DEFAULT_FALSE,
  'previous-margin': singleQuote('0px'),
  'next-margin': singleQuote('0px'),
  'display-multiple-items': '1',
  bindChange: NO_DEFAULT_VALUE,
  bindTransition: NO_DEFAULT_VALUE,
  bindAnimationFinish: NO_DEFAULT_VALUE
}, touchEvents);
var SwiperItem = {
  'item-id': NO_DEFAULT_VALUE
};
var Navigator = {
  url: NO_DEFAULT_VALUE,
  'open-type': singleQuote('navigate'),
  delta: '1',
  'hover-class': singleQuote('navigator-hover'),
  'hover-stop-propagation': DEFAULT_FALSE,
  'hover-start-time': '50',
  'hover-stay-time': '600',
  bindSuccess: NO_DEFAULT_VALUE,
  bindFail: NO_DEFAULT_VALUE,
  bindComplete: NO_DEFAULT_VALUE
};
var Audio = {
  id: NO_DEFAULT_VALUE,
  src: NO_DEFAULT_VALUE,
  loop: DEFAULT_FALSE,
  controls: DEFAULT_FALSE,
  poster: NO_DEFAULT_VALUE,
  name: NO_DEFAULT_VALUE,
  author: NO_DEFAULT_VALUE,
  bindError: NO_DEFAULT_VALUE,
  bindPlay: NO_DEFAULT_VALUE,
  bindPause: NO_DEFAULT_VALUE,
  bindTimeUpdate: NO_DEFAULT_VALUE,
  bindEnded: NO_DEFAULT_VALUE
};
var Camera = {
  'device-position': singleQuote('back'),
  flash: singleQuote('auto'),
  bindStop: NO_DEFAULT_VALUE,
  bindError: NO_DEFAULT_VALUE
};
var Image = Object.assign({
  src: NO_DEFAULT_VALUE,
  mode: singleQuote('scaleToFill'),
  'lazy-load': DEFAULT_FALSE,
  bindError: NO_DEFAULT_VALUE,
  bindLoad: NO_DEFAULT_VALUE
}, touchEvents);
var LivePlayer = Object.assign({
  src: NO_DEFAULT_VALUE,
  autoplay: DEFAULT_FALSE,
  muted: DEFAULT_FALSE,
  orientation: singleQuote('vertical'),
  'object-fit': singleQuote('contain'),
  'background-mute': DEFAULT_FALSE,
  'min-cache': '1',
  'max-cache': '3',
  bindStateChange: NO_DEFAULT_VALUE,
  bindFullScreenChange: NO_DEFAULT_VALUE,
  bindNetStatus: NO_DEFAULT_VALUE
}, animation);
var Video = Object.assign({
  src: NO_DEFAULT_VALUE,
  duration: NO_DEFAULT_VALUE,
  controls: DEFAULT_TRUE,
  'danmu-list': NO_DEFAULT_VALUE,
  'danmu-btn': NO_DEFAULT_VALUE,
  'enable-danmu': NO_DEFAULT_VALUE,
  autoplay: DEFAULT_FALSE,
  loop: DEFAULT_FALSE,
  muted: DEFAULT_FALSE,
  'initial-time': '0',
  'page-gesture': DEFAULT_FALSE,
  direction: NO_DEFAULT_VALUE,
  'show-progress': DEFAULT_TRUE,
  'show-fullscreen-btn': DEFAULT_TRUE,
  'show-play-btn': DEFAULT_TRUE,
  'show-center-play-btn': DEFAULT_TRUE,
  'enable-progress-gesture': DEFAULT_TRUE,
  'object-fit': singleQuote('contain'),
  poster: NO_DEFAULT_VALUE,
  'show-mute-btn': DEFAULT_FALSE,
  bindPlay: NO_DEFAULT_VALUE,
  bindPause: NO_DEFAULT_VALUE,
  bindEnded: NO_DEFAULT_VALUE,
  bindTimeUpdate: NO_DEFAULT_VALUE,
  bindFullScreenChange: NO_DEFAULT_VALUE,
  bindWaiting: NO_DEFAULT_VALUE,
  bindError: NO_DEFAULT_VALUE
}, animation);
var Canvas = Object.assign({
  'canvas-id': NO_DEFAULT_VALUE,
  'disable-scroll': DEFAULT_FALSE,
  bindError: NO_DEFAULT_VALUE
}, touchEvents);
var Ad = {
  'unit-id': NO_DEFAULT_VALUE,
  'ad-intervals': NO_DEFAULT_VALUE,
  bindLoad: NO_DEFAULT_VALUE,
  bindError: NO_DEFAULT_VALUE,
  bindClose: NO_DEFAULT_VALUE
};
var WebView = {
  src: NO_DEFAULT_VALUE,
  bindMessage: NO_DEFAULT_VALUE,
  bindLoad: NO_DEFAULT_VALUE,
  bindError: NO_DEFAULT_VALUE
};
var Block = {};
// For Vue，因为 slot 标签被 vue 占用了
var SlotView = {
  name: NO_DEFAULT_VALUE
};
// For React
// Slot 和 SlotView 最终都会编译成 <view slot={{ i.name }} />
// 因为 <slot name="{{ i.name }}" /> 适用性没有前者高（无法添加类和样式）
// 不给 View 直接加 slot 属性的原因是性能损耗
var Slot = {
  name: NO_DEFAULT_VALUE
};
var NativeSlot = {
  name: NO_DEFAULT_VALUE
};
var Script = {};
var internalComponents = {
  View: View,
  Icon: Icon,
  Progress: Progress,
  RichText: RichText,
  Text: Text,
  Button: Button,
  Checkbox: Checkbox,
  CheckboxGroup: CheckboxGroup,
  Form: Form,
  Input: Input,
  Label: Label,
  Picker: Picker,
  PickerView: PickerView,
  PickerViewColumn: PickerViewColumn,
  Radio: Radio,
  RadioGroup: RadioGroup,
  Slider: Slider,
  Switch: Switch,
  CoverImage: CoverImage,
  Textarea: Textarea,
  CoverView: CoverView,
  MovableArea: MovableArea,
  MovableView: MovableView,
  ScrollView: ScrollView,
  Swiper: Swiper,
  SwiperItem: SwiperItem,
  Navigator: Navigator,
  Audio: Audio,
  Camera: Camera,
  Image: Image,
  LivePlayer: LivePlayer,
  Video: Video,
  Canvas: Canvas,
  Ad: Ad,
  WebView: WebView,
  Block: Block,
  Map: MapComp,
  Slot: Slot,
  SlotView: SlotView,
  NativeSlot: NativeSlot,
  Script: Script
};
var controlledComponent = new Set(['input', 'checkbox', 'picker', 'picker-view', 'radio', 'slider', 'switch', 'textarea']);
var focusComponents = new Set(['input', 'textarea']);
var voidElements = new Set(['progress', 'icon', 'rich-text', 'input', 'textarea', 'slider', 'switch', 'audio', 'ad', 'official-account', 'open-data', 'navigation-bar']);
var nestElements = new Map([['view', -1], ['catch-view', -1], ['cover-view', -1], ['static-view', -1], ['pure-view', -1], ['click-view', -1], ['block', -1], ['text', -1], ['static-text', 6], ['slot', 8], ['slot-view', 8], ['label', 6], ['form', 4], ['scroll-view', 4], ['swiper', 4], ['swiper-item', 4]]);


/***/ }),

/***/ 8885:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bI: function() { return /* binding */ TT_SPECIFIC_COMPONENTS; },
/* harmony export */   lp: function() { return /* binding */ DEFAULT_COMPONENTS; },
/* harmony export */   pD: function() { return /* binding */ PLATFORM_TYPE; }
/* harmony export */ });
/* unused harmony exports COMPILE_MODE_IDENTIFIER_PREFIX, COMPILE_MODE_SUB_RENDER_FN, PLATFORM_CONFIG_MAP, UNITLESS_PROPERTIES_SET */
var PLATFORM_TYPE;
(function (PLATFORM_TYPE) {
  PLATFORM_TYPE["MINI"] = "mini";
  PLATFORM_TYPE["ASCF"] = "ascf";
  PLATFORM_TYPE["WEB"] = "web";
  PLATFORM_TYPE["RN"] = "rn";
  PLATFORM_TYPE["HARMONY"] = "harmony";
  PLATFORM_TYPE["QUICK"] = "quickapp";
})(PLATFORM_TYPE || (PLATFORM_TYPE = {}));
var COMPILE_MODE_IDENTIFIER_PREFIX = 'f';
var COMPILE_MODE_SUB_RENDER_FN = 'subRenderFn';
var PLATFORM_CONFIG_MAP = {
  h5: {
    type: PLATFORM_TYPE.WEB
  },
  harmony: {
    type: PLATFORM_TYPE.HARMONY
  },
  ascf: {
    type: PLATFORM_TYPE.ASCF
  },
  mini: {
    type: PLATFORM_TYPE.MINI
  },
  rn: {
    type: PLATFORM_TYPE.RN
  },
  quickapp: {
    type: PLATFORM_TYPE.QUICK
  }
};
var TT_SPECIFIC_COMPONENTS = new Set(['page-container', 'slot', 'custom-wrapper', 'clue-order-form', 'aweme-group', 'pay-button', 'address-area', 'consume-card', 'aweme-data', 'rate-button', 'store-area', 'inline-payment-panel', 'aweme-user-card', 'aweme-live-book', 'draw-ad', 'lynx-view', 'flow-ad', 'ai-agent-chat', 'component']);
var DEFAULT_COMPONENTS = new Set(['view', 'scroll-view', 'swiper', 'cover-view', 'cover-image', 'icon', 'text', 'rich-text', 'progress', 'button', 'checkbox', 'form', 'input', 'label', 'picker', 'picker-view', 'picker-view-column', 'radio', 'radio-group', 'checkbox-group', 'slider', 'switch', 'textarea', 'navigator', 'audio', 'image', 'video', 'camera', 'live-player', 'live-pusher', 'map', 'canvas', 'open-data', 'web-view', 'swiper-item', 'movable-area', 'movable-view', 'functional-page-navigator', 'ad', 'block', 'import', 'official-account', 'editor']);
var UNITLESS_PROPERTIES_SET = new Set(['animation-iteration-count', 'border-image-outset', 'border-image-slice', 'border-image-width', 'box-flex', 'box-flex-group', 'box-ordinal-group', 'column-count', 'columns', 'flex', 'flex-grow', 'flex-positive', 'flex-shrink', 'flex-negative', 'flex-order', 'grid-area', 'grid-row', 'grid-row-end', 'grid-row-span', 'grid-row-start', 'grid-column', 'grid-column-end', 'grid-column-span', 'grid-column-start', 'font-weight', 'line-clamp', 'line-height', 'opacity', 'order', 'orphans', 'tab-size', 'widows', 'z-index', 'zoom',
// SVG-related properties
'fill-opacity', 'flood-opacity', 'stop-opacity', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-miterlimit', 'stroke-opacity', 'stroke-width']);


/***/ }),

/***/ 7819:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   s: function() { return /* binding */ Events; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2284);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2901);



var Events = /*#__PURE__*/function () {
  function Events(opts) {
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, Events);
    var _a;
    this.callbacks = (_a = opts === null || opts === void 0 ? void 0 : opts.callbacks) !== null && _a !== void 0 ? _a : {};
  }
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(Events, [{
    key: "on",
    value: function on(eventName, callback, context) {
      var event, tail, _eventName;
      if (!callback) {
        return this;
      }
      if ((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(eventName) === 'symbol') {
        _eventName = [eventName];
      } else {
        _eventName = eventName.split(Events.eventSplitter);
      }
      this.callbacks || (this.callbacks = {});
      var calls = this.callbacks;
      while (event = _eventName.shift()) {
        var list = calls[event];
        var node = list ? list.tail : {};
        node.next = tail = {};
        node.context = context;
        node.callback = callback;
        calls[event] = {
          tail: tail,
          next: list ? list.next : node
        };
      }
      return this;
    }
  }, {
    key: "once",
    value: function once(events, callback, context) {
      var _this = this;
      var _wrapper = function wrapper() {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        callback.apply(_this, args);
        _this.off(events, _wrapper, context);
      };
      this.on(events, _wrapper, context);
      return this;
    }
  }, {
    key: "off",
    value: function off(events, callback, context) {
      var event, calls, _events;
      if (!(calls = this.callbacks)) {
        return this;
      }
      if (!(events || callback || context)) {
        delete this.callbacks;
        return this;
      }
      if ((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(events) === 'symbol') {
        _events = [events];
      } else {
        _events = events ? events.split(Events.eventSplitter) : Object.keys(calls);
      }
      while (event = _events.shift()) {
        var node = calls[event];
        delete calls[event];
        if (!node || !(callback || context)) {
          continue;
        }
        var tail = node.tail;
        while ((node = node.next) !== tail) {
          var cb = node.callback;
          var ctx = node.context;
          if (callback && cb !== callback || context && ctx !== context) {
            this.on(event, cb, ctx);
          }
        }
      }
      return this;
    }
  }, {
    key: "trigger",
    value: function trigger(events) {
      var event, node, calls, _events;
      if (!(calls = this.callbacks)) {
        return this;
      }
      if ((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(events) === 'symbol') {
        _events = [events];
      } else {
        _events = events.split(Events.eventSplitter);
      }
      for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        args[_key2 - 1] = arguments[_key2];
      }
      while (event = _events.shift()) {
        if (node = calls[event]) {
          var tail = node.tail;
          while ((node = node.next) !== tail) {
            node.callback.apply(node.context || this, args);
          }
        }
      }
      return this;
    }
  }]);
}();
Events.eventSplitter = ','; // Note: Harmony ACE API 8 开发板不支持使用正则 split 字符串 /\s+/



/***/ }),

/***/ 7766:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Et: function() { return /* binding */ isNumber; },
/* harmony export */   Gv: function() { return /* binding */ isObject; },
/* harmony export */   Kg: function() { return /* binding */ isString; },
/* harmony export */   Lm: function() { return /* binding */ isBoolean; },
/* harmony export */   Tn: function() { return /* binding */ isFunction; },
/* harmony export */   b0: function() { return /* binding */ isUndefined; },
/* harmony export */   cy: function() { return /* binding */ isArray; },
/* harmony export */   kZ: function() { return /* binding */ isNull; }
/* harmony export */ });
/* unused harmony exports isBooleanStringLiteral, isObjectStringLiteral, isWebPlatform */
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2284);

function isString(o) {
  return typeof o === 'string';
}
function isUndefined(o) {
  return typeof o === 'undefined';
}
function isNull(o) {
  return o === null;
}
function isObject(o) {
  return o !== null && (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(o) === 'object';
}
function isBoolean(o) {
  return o === true || o === false;
}
function isFunction(o) {
  return typeof o === 'function';
}
function isNumber(o) {
  if (Number.isFinite) return Number.isFinite(o);
  return typeof o === 'number';
}
function isBooleanStringLiteral(o) {
  return o === 'true' || o === 'false' || o === '!0' || o === '!1';
}
function isObjectStringLiteral(o) {
  return o === '{}';
}
var isArray = Array.isArray;
var isWebPlatform = function isWebPlatform() {
  return  false || "mini" === 'web';
};


/***/ }),

/***/ 6021:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JL: function() { return /* binding */ hooks; }
/* harmony export */ });
/* unused harmony exports HOOK_TYPE, TaroHook, TaroHooks */
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3029);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2901);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6919);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5501);
/* harmony import */ var _event_emitter_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(7819);
/* harmony import */ var _is_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7766);






var HOOK_TYPE;
(function (HOOK_TYPE) {
  HOOK_TYPE[HOOK_TYPE["SINGLE"] = 0] = "SINGLE";
  HOOK_TYPE[HOOK_TYPE["MULTI"] = 1] = "MULTI";
  HOOK_TYPE[HOOK_TYPE["WATERFALL"] = 2] = "WATERFALL";
})(HOOK_TYPE || (HOOK_TYPE = {}));
var defaultMiniLifecycle = {
  app: ['onLaunch', 'onShow', 'onHide'],
  page: ['onLoad', 'onUnload', 'onReady', 'onShow', 'onHide', ['onPullDownRefresh', 'onReachBottom', 'onPageScroll', 'onResize', 'defer:onTabItemTap',
  // defer: 需要等页面组件挂载后再调用
  'onTitleClick', 'onOptionMenuClick', 'events:onKeyboardHeight',
  // events: 支付宝平台需要挂载到 config.events 上
  'onPopMenuClick', 'onPullIntercept', 'onAddToFavorites'], ['onShareAppMessage', 'onShareTimeline']],
  component: ['attached', 'detached']
};
function TaroHook(type, initial) {
  return {
    type: type,
    initial: initial || null
  };
}
var TaroHooks = /*#__PURE__*/function (_Events) {
  function TaroHooks(hooks, opts) {
    var _this;
    (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(this, TaroHooks);
    _this = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_callSuper_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(this, TaroHooks, [opts]);
    _this.hooks = hooks;
    for (var hookName in hooks) {
      var initial = hooks[hookName].initial;
      if ((0,_is_js__WEBPACK_IMPORTED_MODULE_2__/* .isFunction */ .Tn)(initial)) {
        _this.on(hookName, initial);
      }
    }
    return _this;
  }
  (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_inherits_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)(TaroHooks, _Events);
  return (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(TaroHooks, [{
    key: "tapOneOrMany",
    value: function tapOneOrMany(hookName, callback) {
      var _this2 = this;
      var list = (0,_is_js__WEBPACK_IMPORTED_MODULE_2__/* .isFunction */ .Tn)(callback) ? [callback] : callback;
      list.forEach(function (cb) {
        return _this2.on(hookName, cb);
      });
    }
  }, {
    key: "tap",
    value: function tap(hookName, callback) {
      var hooks = this.hooks;
      var _hooks$hookName = hooks[hookName],
        type = _hooks$hookName.type,
        initial = _hooks$hookName.initial;
      if (type === HOOK_TYPE.SINGLE) {
        this.off(hookName);
        this.on(hookName, (0,_is_js__WEBPACK_IMPORTED_MODULE_2__/* .isFunction */ .Tn)(callback) ? callback : callback[callback.length - 1]);
      } else {
        initial && this.off(hookName, initial);
        this.tapOneOrMany(hookName, callback);
      }
    }
  }, {
    key: "call",
    value: function call(hookName) {
      var _a;
      var hook = this.hooks[hookName];
      if (!hook) return;
      var type = hook.type;
      var calls = this.callbacks;
      if (!calls) return;
      var list = calls[hookName];
      if (list) {
        var tail = list.tail;
        var node = list.next;
        for (var _len = arguments.length, rest = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          rest[_key - 1] = arguments[_key];
        }
        var args = rest;
        var res;
        while (node !== tail) {
          res = (_a = node.callback) === null || _a === void 0 ? void 0 : _a.apply(node.context || this, args);
          if (type === HOOK_TYPE.WATERFALL) {
            var params = [res];
            args = params;
          }
          node = node.next;
        }
        return res;
      }
    }
  }, {
    key: "isExist",
    value: function isExist(hookName) {
      var _a;
      return Boolean((_a = this.callbacks) === null || _a === void 0 ? void 0 : _a[hookName]);
    }
  }]);
}(_event_emitter_js__WEBPACK_IMPORTED_MODULE_5__/* .Events */ .s);
var hooks = new TaroHooks({
  getMiniLifecycle: TaroHook(HOOK_TYPE.SINGLE, function (defaultConfig) {
    return defaultConfig;
  }),
  getMiniLifecycleImpl: TaroHook(HOOK_TYPE.SINGLE, function () {
    return this.call('getMiniLifecycle', defaultMiniLifecycle);
  }),
  getLifecycle: TaroHook(HOOK_TYPE.SINGLE, function (instance, lifecycle) {
    return instance[lifecycle];
  }),
  modifyRecursiveComponentConfig: TaroHook(HOOK_TYPE.SINGLE, function (defaultConfig) {
    return defaultConfig;
  }),
  getPathIndex: TaroHook(HOOK_TYPE.SINGLE, function (indexOfNode) {
    return "[".concat(indexOfNode, "]");
  }),
  getEventCenter: TaroHook(HOOK_TYPE.SINGLE, function (Events) {
    return new Events();
  }),
  isBubbleEvents: TaroHook(HOOK_TYPE.SINGLE, function (eventName) {
    /**
     * 支持冒泡的事件, 除 支付宝小程序外，其余的可冒泡事件都和微信保持一致
     * 详见 见 https://developers.weixin.qq.com/miniprogram/dev/framework/view/wxml/event.html
     */
    var BUBBLE_EVENTS = new Set(['touchstart', 'touchmove', 'touchcancel', 'touchend', 'touchforcechange', 'tap', 'longpress', 'longtap', 'transitionend', 'animationstart', 'animationiteration', 'animationend']);
    return BUBBLE_EVENTS.has(eventName);
  }),
  getSpecialNodes: TaroHook(HOOK_TYPE.SINGLE, function () {
    return ['view', 'text', 'image'];
  }),
  onRemoveAttribute: TaroHook(HOOK_TYPE.SINGLE),
  batchedEventUpdates: TaroHook(HOOK_TYPE.SINGLE),
  mergePageInstance: TaroHook(HOOK_TYPE.SINGLE),
  modifyPageObject: TaroHook(HOOK_TYPE.SINGLE),
  createPullDownComponent: TaroHook(HOOK_TYPE.SINGLE),
  getDOMNode: TaroHook(HOOK_TYPE.SINGLE),
  modifyHydrateData: TaroHook(HOOK_TYPE.SINGLE),
  transferHydrateData: TaroHook(HOOK_TYPE.SINGLE),
  modifySetAttrPayload: TaroHook(HOOK_TYPE.SINGLE),
  modifyRmAttrPayload: TaroHook(HOOK_TYPE.SINGLE),
  onAddEvent: TaroHook(HOOK_TYPE.SINGLE),
  proxyToRaw: TaroHook(HOOK_TYPE.SINGLE, function (proxyObj) {
    return proxyObj;
  }),
  modifyMpEvent: TaroHook(HOOK_TYPE.MULTI),
  modifyMpEventImpl: TaroHook(HOOK_TYPE.SINGLE, function (e) {
    try {
      // 有些小程序的事件对象的某些属性只读
      this.call('modifyMpEvent', e);
    } catch (error) {
      console.warn('[Taro modifyMpEvent hook Error]: ' + (error === null || error === void 0 ? void 0 : error.message));
    }
  }),
  injectNewStyleProperties: TaroHook(HOOK_TYPE.SINGLE),
  modifyTaroEvent: TaroHook(HOOK_TYPE.MULTI),
  dispatchTaroEvent: TaroHook(HOOK_TYPE.SINGLE, function (e, node) {
    node.dispatchEvent(e);
  }),
  dispatchTaroEventFinish: TaroHook(HOOK_TYPE.MULTI),
  modifyTaroEventReturn: TaroHook(HOOK_TYPE.SINGLE, function () {
    return undefined;
  }),
  modifyDispatchEvent: TaroHook(HOOK_TYPE.MULTI),
  initNativeApi: TaroHook(HOOK_TYPE.MULTI),
  patchElement: TaroHook(HOOK_TYPE.MULTI),
  modifyAddEventListener: TaroHook(HOOK_TYPE.SINGLE),
  modifyRemoveEventListener: TaroHook(HOOK_TYPE.SINGLE),
  getMemoryLevel: TaroHook(HOOK_TYPE.SINGLE)
});


/***/ }),

/***/ 7225:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Cb: function() { return /* binding */ toCamelCase; },
/* harmony export */   D8: function() { return /* binding */ ensure; },
/* harmony export */   IQ: function() { return /* binding */ mergeInternalComponents; },
/* harmony export */   Lj: function() { return /* binding */ toDashed; },
/* harmony export */   MZ: function() { return /* binding */ EMPTY_OBJ; },
/* harmony export */   R8: function() { return /* binding */ warn; },
/* harmony export */   ZG: function() { return /* binding */ mergeReconciler; },
/* harmony export */   ZH: function() { return /* binding */ capitalize; },
/* harmony export */   Zb: function() { return /* binding */ nonsupport; },
/* harmony export */   dg: function() { return /* binding */ getComponentsAlias; },
/* harmony export */   lQ: function() { return /* binding */ noop; },
/* harmony export */   mB: function() { return /* binding */ isEnableTTDom; },
/* harmony export */   vk: function() { return /* binding */ setUniqueKeyToRoute; }
/* harmony export */ });
/* unused harmony exports EMPTY_ARR, TTRenderType, box, cacheDataGet, cacheDataHas, cacheDataSet, getPlatformType, getUniqueKey, hasOwn, indent, queryToJson, toKebabCase, unbox */
/* harmony import */ var _components_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6570);
/* harmony import */ var _runtime_hooks_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6021);



var EMPTY_OBJ = {};
var EMPTY_ARR = (/* unused pure expression or super */ null && ([]));
var noop = function noop() {};
/**
 * box creates a boxed value.
 *
 * @typeparam T Value type.
 * @param v Value.
 * @returns Boxed value.
 */
var box = function box(v) {
  return {
    v: v
  };
};
/**
 * box creates a boxed value.
 *
 * @typeparam T Value type.
 * @param b Boxed value.
 * @returns Value.
 */
var unbox = function unbox(b) {
  return b.v;
};
function toDashed(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}
function toCamelCase(s) {
  var camel = '';
  var nextCap = false;
  for (var i = 0; i < s.length; i++) {
    if (s[i] !== '-') {
      camel += nextCap ? s[i].toUpperCase() : s[i];
      nextCap = false;
    } else {
      nextCap = true;
    }
  }
  return camel;
}
var toKebabCase = function toKebabCase(string) {
  return string.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
};
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
var hasOwnProperty = Object.prototype.hasOwnProperty;
var hasOwn = function hasOwn(val, key) {
  return hasOwnProperty.call(val, key);
};
/**
 * ensure takes a condition and throw a error if the condition fails,
 * like failure::ensure: https://docs.rs/failure/0.1.1/failure/macro.ensure.html
 * @param condition condition.
 * @param msg error message.
 */
function ensure(condition, msg) {
  if (!condition) {
    if (false) { var reportIssue; } else {
      throw new Error(msg);
    }
  }
}
function warn(condition, msg) {
  if (false) {}
}
function queryToJson(str) {
  var dec = decodeURIComponent;
  var qp = str.split('&');
  var ret = {};
  var name;
  var val;
  for (var i = 0, l = qp.length, item; i < l; ++i) {
    item = qp[i];
    if (item.length) {
      var s = item.indexOf('=');
      if (s < 0) {
        name = dec(item);
        val = '';
      } else {
        name = dec(item.slice(0, s));
        val = dec(item.slice(s + 1));
      }
      if (typeof ret[name] === 'string') {
        // inline'd type check
        ret[name] = [ret[name]];
      }
      if (Array.isArray(ret[name])) {
        ret[name].push(val);
      } else {
        ret[name] = val;
      }
    }
  }
  return ret; // Object
}
var _uniqueId = 1;
var _loadTime = new Date().getTime().toString();
function getUniqueKey() {
  return _loadTime + _uniqueId++;
}
var cacheData = {};
function cacheDataSet(key, val) {
  cacheData[key] = val;
}
function cacheDataGet(key, delelteAfterGet) {
  var temp = cacheData[key];
  delelteAfterGet && delete cacheData[key];
  return temp;
}
function cacheDataHas(key) {
  return key in cacheData;
}
function mergeInternalComponents(components) {
  Object.keys(components).forEach(function (name) {
    if (name in _components_js__WEBPACK_IMPORTED_MODULE_0__/* .internalComponents */ .YN) {
      Object.assign(_components_js__WEBPACK_IMPORTED_MODULE_0__/* .internalComponents */ .YN[name], components[name]);
    } else {
      _components_js__WEBPACK_IMPORTED_MODULE_0__/* .internalComponents */ .YN[name] = components[name];
    }
  });
  return _components_js__WEBPACK_IMPORTED_MODULE_0__/* .internalComponents */ .YN;
}
function getComponentsAlias(origin) {
  var mapping = {};
  var viewAttrs = origin.View;
  var extraList = {
    '#text': {},
    StaticView: viewAttrs,
    StaticImage: origin.Image,
    StaticText: origin.Text,
    PureView: viewAttrs,
    CatchView: viewAttrs,
    ClickView: viewAttrs
  };
  origin = Object.assign(Object.assign({}, origin), extraList);
  Object.keys(origin).sort(function (a, b) {
    var reg = /^(Static|Pure|Catch|Click)*(View|Image|Text)$/;
    var isACommonly = reg.test(a);
    var isBCommonly = reg.test(b);
    if (isACommonly && isBCommonly) {
      return a > b ? 1 : -1;
    } else if (isACommonly) {
      return -1;
    } else if (isBCommonly) {
      return 1;
    } else {
      return a >= b ? 1 : -1;
    }
  }).forEach(function (key, num) {
    var obj = {
      _num: String(num)
    };
    Object.keys(origin[key]).filter(function (attr) {
      return !/^bind/.test(attr) && !['focus', 'blur', '$duplicateFromComponent'].includes(attr);
    }).sort().forEach(function (attr, index) {
      obj[toCamelCase(attr)] = 'p' + index;
    });
    mapping[toDashed(key)] = obj;
  });
  return mapping;
}
function getPlatformType() {
  var platform = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'weapp';
  var configNameOrType = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : PLATFORM_TYPE.MINI;
  if (Object.keys(PLATFORM_CONFIG_MAP).includes(platform)) {
    configNameOrType = platform;
  }
  var param = PLATFORM_CONFIG_MAP[configNameOrType] || {};
  return param.type || configNameOrType;
}
function mergeReconciler(hostConfig, hooksForTest) {
  var obj = hooksForTest || _runtime_hooks_js__WEBPACK_IMPORTED_MODULE_1__/* .hooks */ .JL;
  var keys = Object.keys(hostConfig);
  keys.forEach(function (key) {
    obj.tap(key, hostConfig[key]);
  });
}
function nonsupport(api) {
  return function () {
    console.warn("\u5C0F\u7A0B\u5E8F\u6682\u4E0D\u652F\u6301 ".concat(api));
  };
}
function setUniqueKeyToRoute(key, obj) {
  var routerParamsPrivateKey = '__key_';
  var useDataCacheApis = ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab'];
  if (useDataCacheApis.indexOf(key) > -1) {
    var url = obj.url = obj.url || '';
    var hasMark = url.indexOf('?') > -1;
    var cacheKey = getUniqueKey();
    obj.url += (hasMark ? '&' : '?') + "".concat(routerParamsPrivateKey, "=").concat(cacheKey);
  }
}
function indent(str, size) {
  return str.split('\n').map(function (line, index) {
    var indent = index === 0 ? '' : Array(size).fill(' ').join('');
    return indent + line;
  }).join('\n');
}
var TTRenderType;
(function (TTRenderType) {
  TTRenderType[TTRenderType["V1"] = 1] = "V1";
  TTRenderType[TTRenderType["V2"] = 2] = "V2";
})(TTRenderType || (TTRenderType = {}));
var ttUseV2TTDom;
function isEnableTTDom() {
  // 目前仅对于 react 支持 ttdom
  if (true) {
    return false;
  }
  if (ttUseV2TTDom !== undefined) return ttUseV2TTDom;
  var ttMode = tt.getRenderMode ? tt.getRenderMode() : TTRenderType.V1;
  ttMode === TTRenderType.V2 && tt.__$enableTTDom$__ ? ttUseV2TTDom = true : ttUseV2TTDom = false;
  return ttUseV2TTDom;
}


/***/ }),

/***/ 758:
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var _require = __webpack_require__(4490),
  hooks = _require.hooks;
var taro = (__webpack_require__(3114)/* ["default"] */ .A);
if (hooks.isExist('initNativeApi')) {
  hooks.call('initNativeApi', taro);
}
module.exports = taro;
module.exports["default"] = module.exports;

/***/ }),

/***/ 8649:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   P: function() { return /* binding */ useStore; },
/* harmony export */   t: function() { return /* binding */ StoreProvider; }
/* harmony export */ });
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(436);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9379);
/* harmony import */ var D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5544);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6540);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4848);





var mockRecords = [{
  id: "1",
  category: "科创竞赛",
  competitionName: "全国大学生挑战杯",
  awardLevel: "全国一等奖",
  date: "2023-11-15",
  image: "https://images.unsplash.com/photo-1766722906733-609eebf3b63a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJ0aWZpY2F0ZSUyMGF3YXJkfGVufDF8fHx8MTc3ODgzNjYzOXww&ixlib=rb-4.1.0&q=80&w=1080",
  studentId: "20210001",
  studentName: "张三",
  major: "计算机科学与技术",
  className: "计科2101",
  workName: "智能农业监测系统",
  teamName: "星火燎原队",
  teamSize: 3,
  advisor: "李四教授",
  level: "国家级"
}, {
  id: "2",
  category: "体育竞技",
  competitionName: "校秋季运动会",
  awardLevel: "男子100米冠军",
  date: "2023-10-20",
  image: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waHklMjBhY2hpZXZlbWVudHxlbnwxfHx8fDE3Nzg4MzY2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  studentId: "20210001",
  studentName: "张三",
  major: "计算机科学与技术",
  className: "计科2101",
  level: "校级"
}];
var StoreContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(undefined);
var StoreProvider = function StoreProvider(_ref) {
  var children = _ref.children;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(mockRecords),
    _useState2 = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(_useState, 2),
    records = _useState2[0],
    setRecords = _useState2[1];
  var addRecord = function addRecord(record) {
    var newRecord = (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)({}, record), {}, {
      id: Math.random().toString(36).substr(2, 9)
    });
    setRecords([newRecord].concat((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(records)));
  };
  var updateRecord = function updateRecord(id, partial) {
    setRecords(records.map(function (r) {
      return r.id === id ? (0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)((0,D_file_work_26OPC_opcshow_taro_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A)({}, r), partial) : r;
    }));
  };
  var deleteRecord = function deleteRecord(id) {
    setRecords(records.filter(function (r) {
      return r.id !== id;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(StoreContext.Provider, {
    value: {
      records: records,
      addRecord: addRecord,
      updateRecord: updateRecord,
      deleteRecord: deleteRecord
    },
    children: children
  });
};
var useStore = function useStore() {
  var context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(StoreContext);
  if (context === undefined) {
    throw new Error("useStore 必须在 StoreProvider 内使用");
  }
  return context;
};

/***/ }),

/***/ 2564:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   k: function() { return /* binding */ getThemeColors; }
/* harmony export */ });
// Theme color definitions - pure data, no CSS variables
// Used to generate inline styles at runtime

var linear = {
  bg: '#000000',
  surface: '#0a0a0a',
  surfaceElevated: '#111111',
  surfaceContainer: '#1a1a1a',
  surfaceContainerHigh: '#222222',
  border: 'rgba(255,255,255,0.1)',
  borderHover: 'rgba(255,255,255,0.25)',
  text: '#ffffff',
  textMuted: '#a3a3a3',
  primary: '#ffffff',
  primaryText: '#000000',
  primaryContainer: 'rgba(255,255,255,0.1)',
  secondary: '#a3a3a3',
  secondaryContainer: 'rgba(255,255,255,0.08)',
  radius: '8px',
  shadow: '0 4px 20px rgba(0,0,0,0.5)',
  font: "'Inter', sans-serif"
};
function getThemeColors() {
  return linear;
}

/***/ }),

/***/ 1020:
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f=__webpack_require__(6540),k=Symbol.for("react.element"),l=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,n=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};
function q(c,a,g){var b,d={},e=null,h=null;void 0!==g&&(e=""+g);void 0!==a.key&&(e=""+a.key);void 0!==a.ref&&(h=a.ref);for(b in a)m.call(a,b)&&!p.hasOwnProperty(b)&&(d[b]=a[b]);if(c&&c.defaultProps)for(b in a=c.defaultProps,a)void 0===d[b]&&(d[b]=a[b]);return{$$typeof:k,type:c,key:e,ref:h,props:d,_owner:n.current}}exports.Fragment=l;exports.jsx=q;exports.jsxs=q;


/***/ }),

/***/ 5287:
/***/ (function(__unused_webpack_module, exports) {

"use strict";
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l=Symbol.for("react.element"),n=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),t=Symbol.for("react.provider"),u=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),z=Symbol.iterator;function A(a){if(null===a||"object"!==typeof a)return null;a=z&&a[z]||a["@@iterator"];return"function"===typeof a?a:null}
var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,D={};function E(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}E.prototype.isReactComponent={};
E.prototype.setState=function(a,b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")};E.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function F(){}F.prototype=E.prototype;function G(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}var H=G.prototype=new F;
H.constructor=G;C(H,E.prototype);H.isPureReactComponent=!0;var I=Array.isArray,J=Object.prototype.hasOwnProperty,K={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};
function M(a,b,e){var d,c={},k=null,h=null;if(null!=b)for(d in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(k=""+b.key),b)J.call(b,d)&&!L.hasOwnProperty(d)&&(c[d]=b[d]);var g=arguments.length-2;if(1===g)c.children=e;else if(1<g){for(var f=Array(g),m=0;m<g;m++)f[m]=arguments[m+2];c.children=f}if(a&&a.defaultProps)for(d in g=a.defaultProps,g)void 0===c[d]&&(c[d]=g[d]);return{$$typeof:l,type:a,key:k,ref:h,props:c,_owner:K.current}}
function N(a,b){return{$$typeof:l,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}function O(a){return"object"===typeof a&&null!==a&&a.$$typeof===l}function escape(a){var b={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(a){return b[a]})}var P=/\/+/g;function Q(a,b){return"object"===typeof a&&null!==a&&null!=a.key?escape(""+a.key):b.toString(36)}
function R(a,b,e,d,c){var k=typeof a;if("undefined"===k||"boolean"===k)a=null;var h=!1;if(null===a)h=!0;else switch(k){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case l:case n:h=!0}}if(h)return h=a,c=c(h),a=""===d?"."+Q(h,0):d,I(c)?(e="",null!=a&&(e=a.replace(P,"$&/")+"/"),R(c,b,e,"",function(a){return a})):null!=c&&(O(c)&&(c=N(c,e+(!c.key||h&&h.key===c.key?"":(""+c.key).replace(P,"$&/")+"/")+a)),b.push(c)),1;h=0;d=""===d?".":d+":";if(I(a))for(var g=0;g<a.length;g++){k=
a[g];var f=d+Q(k,g);h+=R(k,b,e,f,c)}else if(f=A(a),"function"===typeof f)for(a=f.call(a),g=0;!(k=a.next()).done;)k=k.value,f=d+Q(k,g++),h+=R(k,b,e,f,c);else if("object"===k)throw b=String(a),Error("Objects are not valid as a React child (found: "+("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}
function S(a,b,e){if(null==a)return a;var d=[],c=0;R(a,d,"","",function(a){return b.call(e,a,c++)});return d}function T(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b});-1===a._status&&(a._status=0,a._result=b)}if(1===a._status)return a._result.default;throw a._result;}
var U={current:null},V={transition:null},W={ReactCurrentDispatcher:U,ReactCurrentBatchConfig:V,ReactCurrentOwner:K};function X(){throw Error("act(...) is not supported in production builds of React.");}
exports.Children={map:S,forEach:function(a,b,e){S(a,function(){b.apply(this,arguments)},e)},count:function(a){var b=0;S(a,function(){b++});return b},toArray:function(a){return S(a,function(a){return a})||[]},only:function(a){if(!O(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};exports.Component=E;exports.Fragment=p;exports.Profiler=r;exports.PureComponent=G;exports.StrictMode=q;exports.Suspense=w;
exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W;exports.act=X;
exports.cloneElement=function(a,b,e){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var d=C({},a.props),c=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=K.current);void 0!==b.key&&(c=""+b.key);if(a.type&&a.type.defaultProps)var g=a.type.defaultProps;for(f in b)J.call(b,f)&&!L.hasOwnProperty(f)&&(d[f]=void 0===b[f]&&void 0!==g?g[f]:b[f])}var f=arguments.length-2;if(1===f)d.children=e;else if(1<f){g=Array(f);
for(var m=0;m<f;m++)g[m]=arguments[m+2];d.children=g}return{$$typeof:l,type:a.type,key:c,ref:k,props:d,_owner:h}};exports.createContext=function(a){a={$$typeof:u,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:t,_context:a};return a.Consumer=a};exports.createElement=M;exports.createFactory=function(a){var b=M.bind(null,a);b.type=a;return b};exports.createRef=function(){return{current:null}};
exports.forwardRef=function(a){return{$$typeof:v,render:a}};exports.isValidElement=O;exports.lazy=function(a){return{$$typeof:y,_payload:{_status:-1,_result:a},_init:T}};exports.memo=function(a,b){return{$$typeof:x,type:a,compare:void 0===b?null:b}};exports.startTransition=function(a){var b=V.transition;V.transition={};try{a()}finally{V.transition=b}};exports.unstable_act=X;exports.useCallback=function(a,b){return U.current.useCallback(a,b)};exports.useContext=function(a){return U.current.useContext(a)};
exports.useDebugValue=function(){};exports.useDeferredValue=function(a){return U.current.useDeferredValue(a)};exports.useEffect=function(a,b){return U.current.useEffect(a,b)};exports.useId=function(){return U.current.useId()};exports.useImperativeHandle=function(a,b,e){return U.current.useImperativeHandle(a,b,e)};exports.useInsertionEffect=function(a,b){return U.current.useInsertionEffect(a,b)};exports.useLayoutEffect=function(a,b){return U.current.useLayoutEffect(a,b)};
exports.useMemo=function(a,b){return U.current.useMemo(a,b)};exports.useReducer=function(a,b,e){return U.current.useReducer(a,b,e)};exports.useRef=function(a){return U.current.useRef(a)};exports.useState=function(a){return U.current.useState(a)};exports.useSyncExternalStore=function(a,b,e){return U.current.useSyncExternalStore(a,b,e)};exports.useTransition=function(){return U.current.useTransition()};exports.version="18.3.1";


/***/ }),

/***/ 6540:
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";


if (true) {
  module.exports = __webpack_require__(5287);
} else {}


/***/ }),

/***/ 4848:
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";


if (true) {
  module.exports = __webpack_require__(1020);
} else {}


/***/ }),

/***/ 3145:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _arrayLikeToArray; }
/* harmony export */ });
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}


/***/ }),

/***/ 6369:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _arrayWithHoles; }
/* harmony export */ });
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}


/***/ }),

/***/ 6919:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ _callSuper; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__(3954);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/isNativeReflectConstruct.js
var isNativeReflectConstruct = __webpack_require__(2176);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/typeof.js
var esm_typeof = __webpack_require__(2284);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js
function _assertThisInitialized(e) {
  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}

;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/possibleConstructorReturn.js


function _possibleConstructorReturn(t, e) {
  if (e && ("object" == (0,esm_typeof/* default */.A)(e) || "function" == typeof e)) return e;
  if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}

;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/callSuper.js



function _callSuper(t, o, e) {
  return o = (0,getPrototypeOf/* default */.A)(o), _possibleConstructorReturn(t, (0,isNativeReflectConstruct/* default */.A)() ? Reflect.construct(o, e || [], (0,getPrototypeOf/* default */.A)(t).constructor) : o.apply(t, e));
}


/***/ }),

/***/ 3029:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _classCallCheck; }
/* harmony export */ });
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}


/***/ }),

/***/ 2901:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _createClass; }
/* harmony export */ });
/* harmony import */ var _toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(816);

function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, (0,_toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: !1
  }), e;
}


/***/ }),

/***/ 4467:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _defineProperty; }
/* harmony export */ });
/* harmony import */ var _toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(816);

function _defineProperty(e, r, t) {
  return (r = (0,_toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}


/***/ }),

/***/ 3954:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _getPrototypeOf; }
/* harmony export */ });
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, _getPrototypeOf(t);
}


/***/ }),

/***/ 5501:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _inherits; }
/* harmony export */ });
/* harmony import */ var _setPrototypeOf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3662);

function _inherits(t, e) {
  if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: !0,
      configurable: !0
    }
  }), Object.defineProperty(t, "prototype", {
    writable: !1
  }), e && (0,_setPrototypeOf_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(t, e);
}


/***/ }),

/***/ 2176:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _isNativeReflectConstruct; }
/* harmony export */ });
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch (t) {}
  return (_isNativeReflectConstruct = function _isNativeReflectConstruct() {
    return !!t;
  })();
}


/***/ }),

/***/ 3893:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _iterableToArray; }
/* harmony export */ });
function _iterableToArray(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}


/***/ }),

/***/ 6562:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _nonIterableRest; }
/* harmony export */ });
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}


/***/ }),

/***/ 9379:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _objectSpread2; }
/* harmony export */ });
/* harmony import */ var _defineProperty_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4467);

function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
      (0,_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}


/***/ }),

/***/ 3662:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _setPrototypeOf; }
/* harmony export */ });
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
    return t.__proto__ = e, t;
  }, _setPrototypeOf(t, e);
}


/***/ }),

/***/ 5544:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ _slicedToArray; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/arrayWithHoles.js
var arrayWithHoles = __webpack_require__(6369);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/iterableToArrayLimit.js
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/unsupportedIterableToArray.js
var unsupportedIterableToArray = __webpack_require__(7800);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/nonIterableRest.js
var nonIterableRest = __webpack_require__(6562);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js




function _slicedToArray(r, e) {
  return (0,arrayWithHoles/* default */.A)(r) || _iterableToArrayLimit(r, e) || (0,unsupportedIterableToArray/* default */.A)(r, e) || (0,nonIterableRest/* default */.A)();
}


/***/ }),

/***/ 966:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _superPropBase; }
/* harmony export */ });
/* harmony import */ var _getPrototypeOf_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3954);

function _superPropBase(t, o) {
  for (; !{}.hasOwnProperty.call(t, o) && null !== (t = (0,_getPrototypeOf_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(t)););
  return t;
}


/***/ }),

/***/ 5311:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ _superPropGet; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/superPropBase.js
var superPropBase = __webpack_require__(966);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/get.js

function _get() {
  return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) {
    var p = (0,superPropBase/* default */.A)(e, t);
    if (p) {
      var n = Object.getOwnPropertyDescriptor(p, t);
      return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
    }
  }, _get.apply(null, arguments);
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js
var getPrototypeOf = __webpack_require__(3954);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/superPropGet.js


function _superPropGet(t, o, e, r) {
  var p = _get((0,getPrototypeOf/* default */.A)(1 & r ? t.prototype : t), o, e);
  return 2 & r && "function" == typeof p ? function (t) {
    return p.apply(e, t);
  } : p;
}


/***/ }),

/***/ 436:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ _toConsumableArray; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/arrayLikeToArray.js
var arrayLikeToArray = __webpack_require__(3145);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/arrayWithoutHoles.js

function _arrayWithoutHoles(r) {
  if (Array.isArray(r)) return (0,arrayLikeToArray/* default */.A)(r);
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/iterableToArray.js
var iterableToArray = __webpack_require__(3893);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/unsupportedIterableToArray.js
var unsupportedIterableToArray = __webpack_require__(7800);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/nonIterableSpread.js
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js




function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || (0,iterableToArray/* default */.A)(r) || (0,unsupportedIterableToArray/* default */.A)(r) || _nonIterableSpread();
}


/***/ }),

/***/ 816:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: function() { return /* binding */ toPropertyKey; }
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/typeof.js
var esm_typeof = __webpack_require__(2284);
;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/toPrimitive.js

function toPrimitive(t, r) {
  if ("object" != (0,esm_typeof/* default */.A)(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != (0,esm_typeof/* default */.A)(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}

;// CONCATENATED MODULE: ./node_modules/@babel/runtime/helpers/esm/toPropertyKey.js


function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == (0,esm_typeof/* default */.A)(i) ? i : i + "";
}


/***/ }),

/***/ 2284:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _typeof; }
/* harmony export */ });
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}


/***/ }),

/***/ 7800:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: function() { return /* binding */ _unsupportedIterableToArray; }
/* harmony export */ });
/* harmony import */ var _arrayLikeToArray_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3145);

function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return (0,_arrayLikeToArray_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? (0,_arrayLikeToArray_js__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(r, a) : void 0;
  }
}


/***/ }),

/***/ 1635:
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GG: function() { return /* binding */ __classPrivateFieldSet; },
/* harmony export */   gn: function() { return /* binding */ __classPrivateFieldGet; }
/* harmony export */ });
/* unused harmony exports __extends, __assign, __rest, __decorate, __param, __esDecorate, __runInitializers, __propKey, __setFunctionName, __metadata, __awaiter, __generator, __createBinding, __exportStar, __values, __read, __spread, __spreadArrays, __spreadArray, __await, __asyncGenerator, __asyncDelegator, __asyncValues, __makeTemplateObject, __importStar, __importDefault, __classPrivateFieldIn, __addDisposableResource, __disposeResources, __rewriteRelativeImportExtension */
/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */

var extendStatics = function(d, b) {
  extendStatics = Object.setPrototypeOf ||
      ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
      function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
  return extendStatics(d, b);
};

function __extends(d, b) {
  if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
  extendStatics(d, b);
  function __() { this.constructor = d; }
  d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}

var __assign = function() {
  __assign = Object.assign || function __assign(t) {
      for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
      }
      return t;
  }
  return __assign.apply(this, arguments);
}

function __rest(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
          if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
              t[p[i]] = s[p[i]];
      }
  return t;
}

function __decorate(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
}

function __param(paramIndex, decorator) {
  return function (target, key) { decorator(target, key, paramIndex); }
}

function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
  function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
  var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
  var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
  var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
  var _, done = false;
  for (var i = decorators.length - 1; i >= 0; i--) {
      var context = {};
      for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
      for (var p in contextIn.access) context.access[p] = contextIn.access[p];
      context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
      var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
      if (kind === "accessor") {
          if (result === void 0) continue;
          if (result === null || typeof result !== "object") throw new TypeError("Object expected");
          if (_ = accept(result.get)) descriptor.get = _;
          if (_ = accept(result.set)) descriptor.set = _;
          if (_ = accept(result.init)) initializers.unshift(_);
      }
      else if (_ = accept(result)) {
          if (kind === "field") initializers.unshift(_);
          else descriptor[key] = _;
      }
  }
  if (target) Object.defineProperty(target, contextIn.name, descriptor);
  done = true;
};

function __runInitializers(thisArg, initializers, value) {
  var useValue = arguments.length > 2;
  for (var i = 0; i < initializers.length; i++) {
      value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
  }
  return useValue ? value : void 0;
};

function __propKey(x) {
  return typeof x === "symbol" ? x : "".concat(x);
};

function __setFunctionName(f, name, prefix) {
  if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
  return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};

function __metadata(metadataKey, metadataValue) {
  if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}

function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
  return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
      function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
      function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}

function __generator(thisArg, body) {
  var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
  function verb(n) { return function (v) { return step([n, v]); }; }
  function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _) try {
          if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
          if (y = 0, t) op = [op[0] & 2, t.value];
          switch (op[0]) {
              case 0: case 1: t = op; break;
              case 4: _.label++; return { value: op[1], done: false };
              case 5: _.label++; y = op[1]; op = [0]; continue;
              case 7: op = _.ops.pop(); _.trys.pop(); continue;
              default:
                  if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                  if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                  if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                  if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                  if (t[2]) _.ops.pop();
                  _.trys.pop(); continue;
          }
          op = body.call(thisArg, _);
      } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
      if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
  }
}

var __createBinding = Object.create ? (function(o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  var desc = Object.getOwnPropertyDescriptor(m, k);
  if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
  }
  Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  o[k2] = m[k];
});

function __exportStar(m, o) {
  for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
}

function __values(o) {
  var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
  if (m) return m.call(o);
  if (o && typeof o.length === "number") return {
      next: function () {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
      }
  };
  throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}

function __read(o, n) {
  var m = typeof Symbol === "function" && o[Symbol.iterator];
  if (!m) return o;
  var i = m.call(o), r, ar = [], e;
  try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
  }
  catch (error) { e = { error: error }; }
  finally {
      try {
          if (r && !r.done && (m = i["return"])) m.call(i);
      }
      finally { if (e) throw e.error; }
  }
  return ar;
}

/** @deprecated */
function __spread() {
  for (var ar = [], i = 0; i < arguments.length; i++)
      ar = ar.concat(__read(arguments[i]));
  return ar;
}

/** @deprecated */
function __spreadArrays() {
  for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
  for (var r = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
          r[k] = a[j];
  return r;
}

function __spreadArray(to, from, pack) {
  if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
      }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
}

function __await(v) {
  return this instanceof __await ? (this.v = v, this) : new __await(v);
}

function __asyncGenerator(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
  function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
  function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
  function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
  function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
  function fulfill(value) { resume("next", value); }
  function reject(value) { resume("throw", value); }
  function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
}

function __asyncDelegator(o) {
  var i, p;
  return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
  function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
}

function __asyncValues(o) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var m = o[Symbol.asyncIterator], i;
  return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
  function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
  function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
}

function __makeTemplateObject(cooked, raw) {
  if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
  return cooked;
};

var __setModuleDefault = Object.create ? (function(o, v) {
  Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
  o["default"] = v;
};

var ownKeys = function(o) {
  ownKeys = Object.getOwnPropertyNames || function (o) {
    var ar = [];
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
    return ar;
  };
  return ownKeys(o);
};

function __importStar(mod) {
  if (mod && mod.__esModule) return mod;
  var result = {};
  if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
  __setModuleDefault(result, mod);
  return result;
}

function __importDefault(mod) {
  return (mod && mod.__esModule) ? mod : { default: mod };
}

function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}

function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
}

function __classPrivateFieldIn(state, receiver) {
  if (receiver === null || (typeof receiver !== "object" && typeof receiver !== "function")) throw new TypeError("Cannot use 'in' operator on non-object");
  return typeof state === "function" ? receiver === state : state.has(receiver);
}

function __addDisposableResource(env, value, async) {
  if (value !== null && value !== void 0) {
    if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
    var dispose, inner;
    if (async) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      dispose = value[Symbol.asyncDispose];
    }
    if (dispose === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      dispose = value[Symbol.dispose];
      if (async) inner = dispose;
    }
    if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
    if (inner) dispose = function() { try { inner.call(this); } catch (e) { return Promise.reject(e); } };
    env.stack.push({ value: value, dispose: dispose, async: async });
  }
  else if (async) {
    env.stack.push({ async: true });
  }
  return value;
}

var _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

function __disposeResources(env) {
  function fail(e) {
    env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
    env.hasError = true;
  }
  var r, s = 0;
  function next() {
    while (r = env.stack.pop()) {
      try {
        if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
        if (r.dispose) {
          var result = r.dispose.call(r.value);
          if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) { fail(e); return next(); });
        }
        else s |= 1;
      }
      catch (e) {
        fail(e);
      }
    }
    if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
    if (env.hasError) throw env.error;
  }
  return next();
}

function __rewriteRelativeImportExtension(path, preserveJsx) {
  if (typeof path === "string" && /^\.\.?\//.test(path)) {
      return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
          return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
      });
  }
  return path;
}

/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = ({
  __extends,
  __assign,
  __rest,
  __decorate,
  __param,
  __esDecorate,
  __runInitializers,
  __propKey,
  __setFunctionName,
  __metadata,
  __awaiter,
  __generator,
  __createBinding,
  __exportStar,
  __values,
  __read,
  __spread,
  __spreadArrays,
  __spreadArray,
  __await,
  __asyncGenerator,
  __asyncDelegator,
  __asyncValues,
  __makeTemplateObject,
  __importStar,
  __importDefault,
  __classPrivateFieldGet,
  __classPrivateFieldSet,
  __classPrivateFieldIn,
  __addDisposableResource,
  __disposeResources,
  __rewriteRelativeImportExtension,
});


/***/ })

}]);