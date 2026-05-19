"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([[560],{

/***/ 6647:
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {


// UNUSED EXPORTS: default

// EXTERNAL MODULE: ./node_modules/@tarojs/runtime/dist/dsl/common.js
var common = __webpack_require__(8870);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js
var objectSpread2 = __webpack_require__(9379);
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
;// CONCATENATED MODULE: ./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/add/index!./src/pages/add/index.tsx










var categoryOptions = ['科创竞赛', '文化艺术', '体育竞技', '社会实践'];
function AddRecord() {
  var _useStore = (0,store/* useStore */.P)(),
    addRecord = _useStore.addRecord;
  var t = (0,themes/* getThemeColors */.k)();
  var _useState = (0,react.useState)('upload'),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    step = _useState2[0],
    setStep = _useState2[1];
  var _useState3 = (0,react.useState)(null),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    preview = _useState4[0],
    setPreview = _useState4[1];
  var _useState5 = (0,react.useState)('科创竞赛'),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    category = _useState6[0],
    setCategory = _useState6[1];
  var _useState7 = (0,react.useState)({
      competitionName: '',
      awardLevel: '',
      date: '',
      studentId: '20210001',
      studentName: '张三',
      major: '计算机科学与技术',
      className: '计科2101',
      workName: '',
      teamName: '',
      teamSize: '1',
      advisor: '',
      rank: '',
      level: '',
      remarks: ''
    }),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    formData = _useState8[0],
    setFormData = _useState8[1];
  var updateField = function updateField(field, value) {
    setFormData(function (prev) {
      return (0,objectSpread2/* default */.A)((0,objectSpread2/* default */.A)({}, prev), {}, (0,defineProperty/* default */.A)({}, field, value));
    });
  };
  var handleSimulateUpload = function handleSimulateUpload() {
    setPreview('https://images.unsplash.com/photo-1766722906733-609eebf3b63a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJ0aWZpY2F0ZSUyMGF3YXJkfGVufDF8fHx8MTc3ODgzNjYzOXww&ixlib=rb-4.1.0&q=80&w=1080');
    setStep('scanning');
    setTimeout(function () {
      setFormData(function (prev) {
        return (0,objectSpread2/* default */.A)((0,objectSpread2/* default */.A)({}, prev), {}, {
          competitionName: '全国大学生互联网+创新创业大赛',
          awardLevel: '省级金奖',
          date: '2023-08-20',
          level: '省级'
        });
      });
      setCategory('科创竞赛');
      setStep('form');
      taro_default().showToast({
        title: '数据提取成功',
        icon: 'success'
      });
    }, 2000);
  };
  var handleSubmit = function handleSubmit() {
    if (!formData.competitionName || !formData.awardLevel) {
      taro_default().showToast({
        title: '请填写必填项',
        icon: 'none'
      });
      return;
    }
    addRecord((0,objectSpread2/* default */.A)((0,objectSpread2/* default */.A)({
      category: category,
      image: preview || ''
    }, formData), {}, {
      teamSize: parseInt(formData.teamSize) || 1
    }));
    taro_default().showToast({
      title: '记录已保存',
      icon: 'success'
    });
    taro_default().switchTab({
      url: '/pages/home/index'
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
    padding: '56px 24px 20px',
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backgroundColor: t.surface,
    borderBottom: "1px solid ".concat(t.border)
  };
  var titleStyle = {
    fontSize: '18px',
    fontWeight: '600',
    color: t.text,
    paddingRight: '96px'
  };
  var scrollStyle = {
    flex: 1,
    padding: '24px'
  };

  // Upload step
  var uploadStepStyle = {
    height: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  };
  var uploadTitleStyle = {
    fontSize: '18px',
    fontWeight: '500',
    color: t.text
  };
  var uploadSubtitleStyle = {
    fontSize: '13px',
    color: t.textMuted,
    marginTop: '4px'
  };
  var uploadZoneStyle = {
    width: '100%',
    maxWidth: '320px',
    aspectRatio: '4/3',
    backgroundColor: t.surfaceContainer,
    border: "2px dashed ".concat(t.border),
    borderRadius: t.radius,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '32px'
  };
  var uploadIconBoxStyle = {
    padding: '12px',
    backgroundColor: t.surfaceElevated,
    borderRadius: '50%',
    marginBottom: '16px'
  };
  var uploadHintStyle = {
    fontSize: '13px',
    color: t.textMuted,
    fontWeight: '500'
  };
  var uploadInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '11px',
    color: t.textMuted,
    fontWeight: '500',
    marginTop: '24px'
  };

  // Scanning step
  var scanningStepStyle = {
    height: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  };
  var scanPreviewStyle = {
    position: 'relative',
    width: '256px',
    height: '192px',
    borderRadius: t.radius,
    overflow: 'hidden',
    border: "1px solid ".concat(t.border),
    boxShadow: t.shadow
  };
  var scanImageStyle = {
    width: '100%',
    height: '100%',
    opacity: 0.5
  };
  var scanOverlayStyle = {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.1)'
  };
  var scanLineStyle = {
    position: 'absolute',
    left: 0,
    right: 0,
    height: '2px',
    backgroundColor: t.primary,
    boxShadow: "0 0 15px 2px ".concat(t.primary)
  };
  var scanStatusStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    color: t.textMuted,
    marginTop: '32px'
  };

  // Form step
  var aiBannerStyle = {
    backgroundColor: t.primaryContainer || 'rgba(255,255,255,0.1)',
    padding: '16px',
    borderRadius: t.radius,
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    color: t.onPrimaryContainer || t.primaryText,
    marginBottom: '24px'
  };
  var sectionCardStyle = {
    backgroundColor: t.surface,
    borderRadius: t.radius,
    padding: '20px',
    border: "1px solid ".concat(t.border),
    boxShadow: t.shadow,
    marginBottom: '20px'
  };
  var sectionTitleStyle = {
    fontSize: '13px',
    fontWeight: '600',
    color: t.text,
    marginBottom: '20px'
  };
  var formGroupStyle = {
    marginBottom: '20px'
  };
  var formRowStyle = {
    display: 'flex',
    gap: '16px'
  };
  var halfGroupStyle = {
    flex: 1,
    marginBottom: 0
  };
  var labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: '500',
    color: t.textMuted,
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em'
  };
  var inputStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: t.surfaceElevated,
    border: "1px solid ".concat(t.border),
    borderRadius: "calc(".concat(t.radius, " * 0.5)"),
    fontSize: '13px',
    color: t.text
  };
  var pickerInputStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: t.surfaceElevated,
    border: "1px solid ".concat(t.border),
    borderRadius: "calc(".concat(t.radius, " * 0.5)"),
    fontSize: '13px',
    color: t.text,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };
  var textareaStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: t.surfaceElevated,
    border: "1px solid ".concat(t.border),
    borderRadius: "calc(".concat(t.radius, " * 0.5)"),
    fontSize: '13px',
    color: t.text,
    minHeight: '60px'
  };
  var submitBtnStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: t.primary,
    color: t.primaryText,
    borderRadius: '9999px',
    fontWeight: '500',
    fontSize: '14px',
    textAlign: 'center',
    boxShadow: t.shadow,
    marginTop: '24px'
  };
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
    style: pageStyle,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
      style: headerStyle,
      children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
        style: titleStyle,
        children: "\u65B0\u589E\u8BB0\u5F55"
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* ScrollView */.BM, {
      style: scrollStyle,
      scrollY: true,
      children: [step === 'upload' && /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
        style: uploadStepStyle,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: {
            textAlign: 'center',
            marginBottom: '32px'
          },
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: uploadTitleStyle,
            children: "\u4E0A\u4F20\u8BC1\u4E66"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: uploadSubtitleStyle,
            children: "AI \u5C06\u81EA\u52A8\u63D0\u53D6\u4FE1\u606F"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: uploadZoneStyle,
          onClick: handleSimulateUpload,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
            style: uploadIconBoxStyle,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: {
                fontSize: '24px'
              },
              children: "\uD83D\uDCF7"
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: uploadHintStyle,
            children: "\u70B9\u51FB\u62CD\u7167\u6216\u4E0A\u4F20"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: uploadInfoStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            children: "\u2139\uFE0F"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '11px'
            },
            children: "\u652F\u6301 JPG\u3001PNG"
          })]
        })]
      }), step === 'scanning' && /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
        style: scanningStepStyle,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: scanPreviewStyle,
          children: [preview && /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Image */._V, {
            src: preview,
            mode: "aspectFill",
            style: scanImageStyle
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
            style: scanOverlayStyle
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
            style: scanLineStyle
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: scanStatusStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '16px'
            },
            children: "\u23F3"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '13px',
              fontWeight: '500'
            },
            children: "\u6B63\u5728\u5206\u6790\u6587\u6863..."
          })]
        })]
      }), step === 'form' && /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
        style: {
          paddingBottom: '32px'
        },
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: aiBannerStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '16px'
            },
            children: "\u2728"
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: {
                fontWeight: '500',
                fontSize: '13px'
              },
              children: "AI \u81EA\u52A8\u586B\u5145"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: {
                fontSize: '11px',
                marginTop: '4px',
                opacity: 0.8
              },
              children: "\u8BF7\u6838\u5BF9\u5E76\u8865\u5145\u7F3A\u5931\u7684\u4FE1\u606F"
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: sectionCardStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: formGroupStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: labelStyle,
              children: "\u7C7B\u522B"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Picker */.LC, {
              mode: "selector",
              range: categoryOptions,
              value: categoryOptions.indexOf(category),
              onChange: function onChange(e) {
                return setCategory(categoryOptions[e.detail.value]);
              },
              children: /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                style: pickerInputStyle,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                  style: {
                    fontSize: '13px',
                    color: t.text
                  },
                  children: category
                }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                  style: {
                    fontSize: '10px',
                    color: t.textMuted
                  },
                  children: "\u25BC"
                })]
              })
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: formGroupStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: labelStyle,
              children: "\u6BD4\u8D5B\u540D\u79F0 *"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
              style: inputStyle,
              value: formData.competitionName,
              onInput: function onInput(e) {
                return updateField('competitionName', e.detail.value);
              }
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: formRowStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: [formGroupStyle, halfGroupStyle],
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: labelStyle,
                children: "\u83B7\u5956\u7B49\u7EA7 *"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                style: inputStyle,
                value: formData.awardLevel,
                onInput: function onInput(e) {
                  return updateField('awardLevel', e.detail.value);
                }
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: [formGroupStyle, halfGroupStyle],
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: labelStyle,
                children: "\u65E5\u671F"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Picker */.LC, {
                mode: "date",
                value: formData.date,
                onChange: function onChange(e) {
                  return updateField('date', e.detail.value);
                },
                children: /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                  style: pickerInputStyle,
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                    style: {
                      fontSize: '13px',
                      color: formData.date ? t.text : t.textMuted
                    },
                    children: formData.date || '选择日期'
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                    style: {
                      fontSize: '12px'
                    },
                    children: "\uD83D\uDCC5"
                  })]
                })
              })]
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
          style: sectionCardStyle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: sectionTitleStyle,
            children: "\u8865\u5145\u4FE1\u606F"
          }), category === '科创竞赛' && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: formGroupStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: labelStyle,
                children: "\u4F5C\u54C1\u540D\u79F0"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                style: inputStyle,
                value: formData.workName,
                onInput: function onInput(e) {
                  return updateField('workName', e.detail.value);
                }
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: formRowStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                style: [formGroupStyle, halfGroupStyle],
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                  style: labelStyle,
                  children: "\u961F\u4F0D\u540D\u79F0"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                  style: inputStyle,
                  value: formData.teamName,
                  onInput: function onInput(e) {
                    return updateField('teamName', e.detail.value);
                  }
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
                style: [formGroupStyle, halfGroupStyle],
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                  style: labelStyle,
                  children: "\u961F\u4F0D\u4EBA\u6570"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                  style: inputStyle,
                  type: "number",
                  value: formData.teamSize,
                  onInput: function onInput(e) {
                    return updateField('teamSize', e.detail.value);
                  }
                })]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: formGroupStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: labelStyle,
                children: "\u6307\u5BFC\u6559\u5E08"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                style: inputStyle,
                value: formData.advisor,
                onInput: function onInput(e) {
                  return updateField('advisor', e.detail.value);
                }
              })]
            })]
          }), category === '文化艺术' && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: formGroupStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: labelStyle,
                children: "\u540D\u6B21"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                style: inputStyle,
                value: formData.rank,
                onInput: function onInput(e) {
                  return updateField('rank', e.detail.value);
                }
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
              style: formGroupStyle,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
                style: labelStyle,
                children: "\u6307\u5BFC\u6559\u5E08"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Input */.pd, {
                style: inputStyle,
                value: formData.advisor,
                onInput: function onInput(e) {
                  return updateField('advisor', e.detail.value);
                }
              })]
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)(components_react/* View */.Ss, {
            style: formGroupStyle,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
              style: labelStyle,
              children: "\u5907\u6CE8"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Textarea */.TM, {
              style: textareaStyle,
              value: formData.remarks,
              onInput: function onInput(e) {
                return updateField('remarks', e.detail.value);
              },
              maxlength: 200
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* View */.Ss, {
          style: submitBtnStyle,
          onClick: handleSubmit,
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(components_react/* Text */.EY, {
            style: {
              fontSize: '14px',
              fontWeight: '500'
            },
            children: "\u4FDD\u5B58\u8BB0\u5F55"
          })
        })]
      })]
    })]
  });
}
;// CONCATENATED MODULE: ./src/pages/add/index.tsx


var config = {"navigationBarTitleText":"添加记录","navigationBarBackgroundColor":"#000000","navigationBarTextStyle":"white","backgroundColor":"#000000"};



var taroOption = (0,common/* createPageConfig */.eU)(AddRecord, 'pages/add/index', {root:{cn:[]}}, config || {})
if (AddRecord && AddRecord.behaviors) {
  taroOption.behaviors = (taroOption.behaviors || []).concat(AddRecord.behaviors)
}
var inst = Page(taroOption)



/* harmony default export */ var add = ((/* unused pure expression or super */ null && (component)));


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, [76], function() { return __webpack_exec__(6647); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);