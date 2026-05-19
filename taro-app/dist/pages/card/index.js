"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([[859],{

/***/ 7210:
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {


// UNUSED EXPORTS: default

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dsl/common.js
var common = __webpack_require__(8870);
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
;// CONCATENATED MODULE: ./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/card/index!./src/pages/card/index.tsx






function MemorialCard() {
  var _useStore = (0,store/* useStore */.P)(),
    records = _useStore.records;
  var t = (0,themes/* getThemeColors */.k)();
  var studentInfo = {
    name: '张三',
    major: '计算机科学与技术',
    className: '计科2101',
    avatar: 'https://images.unsplash.com/photo-1596247290824-e9f12b8c574f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMHN0dWR5aW5nfGVufDF8fHx8MTc3ODY3NTA2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  };
  var techCount = records.filter(function (r) {
    return r.category === '科创竞赛';
  }).length;
  var handleDownload = function handleDownload() {
    taro_default().showToast({
      title: '已保存到相册',
      icon: 'success'
    });
  };
  var pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: t.bg,
    position: 'relative',
    fontFamily: t.font
  };
  var headerStyle = {
    width: '100%',
    textAlign: 'center',
    padding: '32px 24px'
  };
  var titleStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: t.text
  };
  var subtitleStyle = {
    fontSize: '13px',
    color: t.textMuted,
    marginTop: '4px',
    fontWeight: '500'
  };
  var bodyStyle = {
    flex: 1,
    width: '100%',
    padding: '0 24px 48px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  };
  var cardStyle = {
    width: '100%',
    maxWidth: '360px',
    backgroundColor: t.surface,
    border: "1px solid ".concat(t.border),
    borderRadius: t.radius,
    boxShadow: t.shadow,
    position: 'relative',
    overflow: 'hidden'
  };
  var glowStyle = {
    position: 'absolute',
    top: '-96px',
    left: '-96px',
    width: '192px',
    height: '192px',
    backgroundColor: t.primary,
    opacity: 0.05,
    borderRadius: '50%',
    pointerEvents: 'none'
  };
  var innerStyle = {
    padding: '24px',
    position: 'relative',
    zIndex: 1
  };
  var headerRowStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '32px'
  };
  var avatarStyle = {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: "1px solid ".concat(t.border),
    overflow: 'hidden',
    backgroundColor: t.secondaryContainer,
    flexShrink: 0
  };
  var infoStyle = {
    marginLeft: '16px'
  };
  var nameStyle = {
    fontSize: '18px',
    fontWeight: '600',
    color: t.text
  };
  var detailStyle = {
    fontSize: '11px',
    color: t.textMuted,
    marginTop: '2px'
  };
  var statsStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '32px'
  };
  var statBoxStyle = {
    backgroundColor: t.surfaceElevated,
    border: "1px solid ".concat(t.border),
    borderRadius: "calc(".concat(t.radius, " * 0.8)"),
    padding: '16px',
    textAlign: 'center',
    boxShadow: t.shadow
  };
  var statNumberStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: t.text
  };
  var statLabelStyle = {
    fontSize: '10px',
    color: t.textMuted,
    fontWeight: '500',
    marginTop: '4px',
    textTransform: 'uppercase'
  };
  var milestonesTitleStyle = {
    fontSize: '11px',
    fontWeight: '500',
    color: t.textMuted,
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: '16px'
  };
  var timelineStyle = {
    position: 'relative',
    paddingLeft: '4px'
  };
  var timelineLineStyle = {
    position: 'absolute',
    left: '5px',
    top: 0,
    bottom: 0,
    width: '1px',
    backgroundColor: t.border
  };
  var milestoneItemStyle = {
    position: 'relative',
    paddingLeft: '24px',
    marginBottom: '16px'
  };
  var dotStyle = {
    position: 'absolute',
    left: '3px',
    top: '6px',
    width: '6px',
    height: '6px',
    backgroundColor: t.primary,
    borderRadius: '50%'
  };
  var milestoneNameStyle = {
    fontSize: '13px',
    fontWeight: '500',
    color: t.text
  };
  var milestoneMetaStyle = {
    display: 'flex',
    alignItems: 'center',
    fontSize: '10px',
    marginTop: '4px'
  };
  var footerStyle = {
    backgroundColor: t.surfaceElevated,
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: "1px solid ".concat(t.border),
    position: 'relative',
    zIndex: 1
  };
  var footerTextStyle = {
    fontSize: '9px',
    color: t.textMuted,
    textTransform: 'uppercase'
  };
  var qrBoxStyle = {
    width: '32px',
    height: '32px',
    backgroundColor: t.surface,
    border: "1px solid ".concat(t.border),
    borderRadius: "calc(".concat(t.radius, " * 0.3)"),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };
  var actionsStyle = {
    display: 'flex',
    gap: '16px',
    marginTop: '32px'
  };
  var btnPrimaryStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 24px',
    borderRadius: '9999px',
    backgroundColor: t.primary,
    color: t.primaryText,
    fontSize: '14px',
    fontWeight: '500',
    boxShadow: t.shadow
  };
  var btnSecondaryStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 24px',
    borderRadius: '9999px',
    backgroundColor: t.secondaryContainer,
    color: t.secondary,
    fontSize: '14px',
    fontWeight: '500'
  };
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
    style: pageStyle,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
      style: headerStyle,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
        style: titleStyle,
        children: "\u7EAA\u5FF5\u5361"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
        style: subtitleStyle,
        children: "\u4F60\u7684\u6570\u5B57\u5316\u6210\u5C31\u5C55\u793A"
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
      style: bodyStyle,
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
        style: cardStyle,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
          style: glowStyle
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: innerStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: headerRowStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
              style: avatarStyle,
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Image */._V, {
                src: studentInfo.avatar,
                mode: "aspectFill",
                style: {
                  width: '100%',
                  height: '100%',
                  opacity: 0.9
                }
              })
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: infoStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: nameStyle,
                children: studentInfo.name
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* Text */.EY, {
                style: detailStyle,
                children: [studentInfo.major, " \xB7 ", studentInfo.className]
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: statsStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: statBoxStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: {
                  fontSize: '18px',
                  marginBottom: '6px'
                },
                children: "\uD83C\uDFC6"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: statNumberStyle,
                children: records.length
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: statLabelStyle,
                children: "\u5956\u9879\u603B\u6570"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: statBoxStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: {
                  fontSize: '18px',
                  marginBottom: '6px'
                },
                children: "\u2B50"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: statNumberStyle,
                children: techCount
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: statLabelStyle,
                children: "\u79D1\u6280\u7ADE\u8D5B"
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: milestonesTitleStyle,
              children: "\u91CC\u7A0B\u7891"
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: timelineStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
                style: timelineLineStyle
              }), records.slice(0, 3).map(function (record) {
                return /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                  style: milestoneItemStyle,
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
                    style: dotStyle
                  }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                      style: milestoneNameStyle,
                      numberOfLines: 1,
                      children: record.competitionName
                    }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                      style: milestoneMetaStyle,
                      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                        style: {
                          fontSize: '10px',
                          color: t.textMuted
                        },
                        children: record.awardLevel
                      }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                        style: {
                          fontSize: '10px',
                          color: t.borderHover,
                          margin: '0 4px'
                        },
                        children: "\xB7"
                      }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                        style: {
                          fontSize: '10px',
                          color: t.textMuted
                        },
                        children: record.date.substring(0, 4)
                      })]
                    })]
                  })]
                }, record.id);
              }), records.length > 3 && /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* Text */.EY, {
                style: {
                  fontSize: '11px',
                  color: t.textMuted,
                  marginTop: '16px',
                  paddingLeft: '24px'
                },
                children: ["\u8FD8\u6709 ", records.length - 3, " \u6761\u8BB0\u5F55"]
              }), records.length === 0 && /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: {
                  textAlign: 'center',
                  fontSize: '12px',
                  color: t.textMuted,
                  padding: '16px 0'
                },
                children: "\u6682\u65E0\u8BB0\u5F55"
              })]
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: footerStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* Text */.EY, {
              style: footerTextStyle,
              children: ["\u751F\u6210\u4E8E ", new Date().toLocaleDateString()]
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: [footerTextStyle, {
                marginTop: '2px'
              }],
              children: "\u5956\u9879\u8BB0\u5F55\u7CFB\u7EDF"
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
            style: qrBoxStyle,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: {
                fontSize: '8px',
                color: t.textMuted
              },
              children: "QR"
            })
          })]
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
        style: actionsStyle,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: btnPrimaryStyle,
          onClick: handleDownload,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '16px'
            },
            children: "\uD83D\uDCBE"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '14px',
              fontWeight: '500'
            },
            children: "\u4E0B\u8F7D"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: btnSecondaryStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '16px'
            },
            children: "\uD83D\uDCE4"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '14px',
              fontWeight: '500'
            },
            children: "\u5206\u4EAB"
          })]
        })]
      })]
    })]
  });
}
;// CONCATENATED MODULE: ./src/pages/card/index.tsx


var config = {"navigationBarTitleText":"纪念卡","navigationBarBackgroundColor":"#000000","navigationBarTextStyle":"white","backgroundColor":"#000000"};



var taroOption = (0,common/* createPageConfig */.eU)(MemorialCard, 'pages/card/index', {root:{cn:[]}}, config || {})
if (MemorialCard && MemorialCard.behaviors) {
  taroOption.behaviors = (taroOption.behaviors || []).concat(MemorialCard.behaviors)
}
var inst = Page(taroOption)



/* harmony default export */ var card = ((/* unused pure expression or super */ null && (component)));


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, [76], function() { return __webpack_exec__(7210); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);