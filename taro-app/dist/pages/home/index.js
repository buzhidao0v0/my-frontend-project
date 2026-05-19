"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([[404],{

/***/ 4468:
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {


// UNUSED EXPORTS: default

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dsl/common.js
var common = __webpack_require__(8870);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 1 modules
var slicedToArray = __webpack_require__(5544);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(6540);
// EXTERNAL MODULE: ./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js
var components_react = __webpack_require__(118);
// EXTERNAL MODULE: ./node_modules/@tarojs/taro/index.js
var taro = __webpack_require__(758);
var taro_default = /*#__PURE__*/__webpack_require__.n(taro);
// EXTERNAL MODULE: ./src/store/index.tsx
var store = __webpack_require__(8649);
// EXTERNAL MODULE: ./src/styles/themes.ts
var themes = __webpack_require__(2564);
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// CONCATENATED MODULE: ./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/home/index!./src/pages/home/index.tsx








var CATEGORIES = ['科创竞赛', '文化艺术', '体育竞技', '社会实践'];
function Home() {
  var _useStore = (0,store/* useStore */.P)(),
    records = _useStore.records,
    deleteRecord = _useStore.deleteRecord;
  var _useState = (0,react.useState)('全部'),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    activeTab = _useState2[0],
    setActiveTab = _useState2[1];
  var t = (0,themes/* getThemeColors */.k)();
  var filteredRecords = (0,react.useMemo)(function () {
    return activeTab === '全部' ? records : records.filter(function (r) {
      return r.category === activeTab;
    });
  }, [records, activeTab]);
  var tabs = ['全部'].concat(CATEGORIES);
  var handleDelete = function handleDelete(id) {
    taro_default().showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: function success(res) {
        if (res.confirm) {
          deleteRecord(id);
          taro_default().showToast({
            title: '已删除',
            icon: 'success'
          });
        }
      }
    });
  };
  var pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: t.bg,
    position: 'relative',
    fontFamily: t.font
  };
  var headerStyle = {
    padding: '56px 24px 16px',
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backgroundColor: t.surface,
    borderBottom: "1px solid ".concat(t.border)
  };
  var titleStyle = {
    fontSize: '24px',
    fontWeight: '600',
    color: t.text,
    paddingRight: '96px'
  };
  var subtitleStyle = {
    fontSize: '14px',
    color: t.textMuted,
    marginTop: '4px',
    fontWeight: '500'
  };
  var tabBarStyle = {
    padding: '16px 24px 0',
    flexShrink: 0
  };
  var tabItemStyle = function tabItemStyle(active) {
    return {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '6px 16px',
      marginRight: '8px',
      borderRadius: '9999px',
      fontSize: '13px',
      fontWeight: '500',
      border: "1px solid ".concat(active ? t.primary : t.border),
      backgroundColor: active ? t.primary : t.surfaceElevated,
      color: active ? t.primaryText : t.textMuted
    };
  };
  var listStyle = {
    flex: 1,
    padding: '8px 24px 24px'
  };
  var cardStyle = {
    display: 'flex',
    height: '128px',
    marginBottom: '16px',
    borderRadius: t.radius,
    backgroundColor: t.surfaceContainerHigh,
    border: "1px solid ".concat(t.border),
    overflow: 'hidden',
    position: 'relative'
  };
  var cardImageSectionStyle = {
    width: '33.33%',
    position: 'relative',
    backgroundColor: t.surface,
    flexShrink: 0
  };
  var cardImageStyle = {
    width: '100%',
    height: '100%',
    opacity: 0.9
  };
  var categoryTagStyle = {
    position: 'absolute',
    top: '8px',
    left: '8px',
    padding: '2px 6px',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: "calc(".concat(t.radius, " * 0.5)"),
    border: "1px solid ".concat(t.border),
    fontSize: '9px',
    color: t.text,
    fontWeight: '500'
  };
  var cardContentStyle = {
    flex: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minWidth: 0
  };
  var cardTitleStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: t.text
  };
  var cardSubtitleStyle = {
    fontSize: '12px',
    color: t.textMuted,
    fontWeight: '500',
    marginTop: '4px'
  };
  var cardDateStyle = {
    fontSize: '11px',
    color: t.textMuted,
    marginTop: '8px'
  };
  var deleteBtnStyle = {
    padding: '6px',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: "calc(".concat(t.radius, " * 0.5)"),
    border: "1px solid ".concat(t.border)
  };
  var emptyStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '192px',
    color: t.textMuted
  };
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
    style: pageStyle,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
      style: headerStyle,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
        style: titleStyle,
        children: "\u8BB0\u5F55"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
        style: subtitleStyle,
        children: "\u4F60\u7684\u6210\u5C31\u4E0E\u6210\u957F"
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* ScrollView */.BM, {
      style: tabBarStyle,
      scrollX: true,
      showScrollbar: false,
      children: tabs.map(function (tab) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
          style: tabItemStyle(activeTab === tab),
          onClick: function onClick() {
            return setActiveTab(tab);
          },
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '13px',
              fontWeight: '500'
            },
            children: tab
          })
        }, tab);
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* ScrollView */.BM, {
      style: listStyle,
      scrollY: true,
      children: filteredRecords.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
        style: emptyStyle,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
          style: {
            fontSize: '48px',
            marginBottom: '16px'
          },
          children: "\uD83C\uDFC6"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
          style: {
            fontSize: '14px'
          },
          children: "\u6682\u65E0\u8BB0\u5F55"
        })]
      }) : filteredRecords.map(function (record) {
        return /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: cardStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: cardImageSectionStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Image */._V, {
              src: record.image,
              mode: "aspectFill",
              style: cardImageStyle
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
              style: categoryTagStyle,
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: {
                  fontSize: '9px',
                  color: t.text
                },
                children: record.category
              })
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: cardContentStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: cardTitleStyle,
                numberOfLines: 1,
                children: record.competitionName
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: cardSubtitleStyle,
                children: record.awardLevel
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* Text */.EY, {
              style: cardDateStyle,
              children: ["\uD83D\uDCC5 ", record.date]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
            style: {
              position: 'absolute',
              top: '12px',
              right: '12px'
            },
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
              style: deleteBtnStyle,
              onClick: function onClick() {
                return handleDelete(record.id);
              },
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: {
                  fontSize: '14px'
                },
                children: "\uD83D\uDDD1\uFE0F"
              })
            })
          })]
        }, record.id);
      })
    })]
  });
}
;// CONCATENATED MODULE: ./src/pages/home/index.tsx


var config = {"navigationBarTitleText":"记录","navigationBarBackgroundColor":"#000000","navigationBarTextStyle":"white","backgroundColor":"#000000"};



var taroOption = (0,common/* createPageConfig */.eU)(Home, 'pages/home/index', {root:{cn:[]}}, config || {})
if (Home && Home.behaviors) {
  taroOption.behaviors = (taroOption.behaviors || []).concat(Home.behaviors)
}
var inst = Page(taroOption)



/* harmony default export */ var home = ((/* unused pure expression or super */ null && (component)));


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, [76], function() { return __webpack_exec__(4468); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);