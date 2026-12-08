var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/data/seed.ts
var SEED_ROWS;
var init_seed = __esm({
  "src/data/seed.ts"() {
    "use strict";
    SEED_ROWS = {
      "area": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u533A\u57DF\u7F16\u53F7": "AREA-0001",
          "\u533A\u57DF\u540D\u79F0": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B1",
          "\u6240\u5C5E\u5382\u533A": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B1",
          "\u5DE1\u68C0\u5468\u671F\u65E5": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "AREA-0001",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B1",
          "\u9644\u6CE8": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u533A\u57DF\u7F16\u53F7": "AREA-0002",
          "\u533A\u57DF\u540D\u79F0": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B2",
          "\u6240\u5C5E\u5382\u533A": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B2",
          "\u5DE1\u68C0\u5468\u671F\u65E5": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "AREA-0002",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B2",
          "\u9644\u6CE8": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u533A\u57DF\u7F16\u53F7": "AREA-0003",
          "\u533A\u57DF\u540D\u79F0": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B3",
          "\u6240\u5C5E\u5382\u533A": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B3",
          "\u5DE1\u68C0\u5468\u671F\u65E5": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "AREA-0003",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B3",
          "\u9644\u6CE8": "\u5DE1\u68C0\u533A\u57DF\u6837\u4F8B3"
        }
      ],
      "route": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u8DEF\u7EBF\u540D\u79F0": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1",
          "\u8D77\u59CB\u70B9\u4F4D": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1",
          "\u7EC8\u70B9\u70B9\u4F4D": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1",
          "\u9884\u8BA1\u8017\u65F6": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "ROUT-0001",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1",
          "\u9644\u6CE8": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u8DEF\u7EBF\u540D\u79F0": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2",
          "\u8D77\u59CB\u70B9\u4F4D": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2",
          "\u7EC8\u70B9\u70B9\u4F4D": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2",
          "\u9884\u8BA1\u8017\u65F6": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "ROUT-0002",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2",
          "\u9644\u6CE8": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8DEF\u7EBF\u540D\u79F0": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3",
          "\u8D77\u59CB\u70B9\u4F4D": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3",
          "\u7EC8\u70B9\u70B9\u4F4D": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3",
          "\u9884\u8BA1\u8017\u65F6": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "ROUT-0003",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3",
          "\u9644\u6CE8": "\u5DE1\u68C0\u8DEF\u7EBF\u6837\u4F8B3"
        }
      ],
      "equipment": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u8BBE\u5907\u7F16\u53F7": "EQUI-0001",
          "\u8BBE\u5907\u540D\u79F0": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B1",
          "\u578B\u53F7\u89C4\u683C": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B1",
          "\u6240\u5C5E\u533A\u57DF": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "EQUI-0001",
          "\u8D1F\u8D23\u4EBA": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B1",
          "\u9644\u6CE8": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u8BBE\u5907\u7F16\u53F7": "EQUI-0002",
          "\u8BBE\u5907\u540D\u79F0": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B2",
          "\u578B\u53F7\u89C4\u683C": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B2",
          "\u6240\u5C5E\u533A\u57DF": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "EQUI-0002",
          "\u8D1F\u8D23\u4EBA": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B2",
          "\u9644\u6CE8": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BBE\u5907\u7F16\u53F7": "EQUI-0003",
          "\u8BBE\u5907\u540D\u79F0": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B3",
          "\u578B\u53F7\u89C4\u683C": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B3",
          "\u6240\u5C5E\u533A\u57DF": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "EQUI-0003",
          "\u8D1F\u8D23\u4EBA": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B3",
          "\u9644\u6CE8": "\u8BBE\u5907\u6E05\u518C\u6837\u4F8B3"
        }
      ],
      "checkin": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u7B7E\u5230\u65F6\u95F4": "2026-09-01",
          "\u7B7E\u5230\u4F4D\u70B9": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B1",
          "\u5DE1\u68C0\u4EBA\u5458": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B1",
          "\u8BBE\u5907\u7F16\u53F7": "CHEC-0001",
          "\u767B\u8BB0\u7F16\u53F7": "CHEC-0001",
          "\u8D1F\u8D23\u4EBA": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B1",
          "\u9644\u6CE8": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u7B7E\u5230\u65F6\u95F4": "2026-09-02",
          "\u7B7E\u5230\u4F4D\u70B9": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B2",
          "\u5DE1\u68C0\u4EBA\u5458": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B2",
          "\u8BBE\u5907\u7F16\u53F7": "CHEC-0002",
          "\u767B\u8BB0\u7F16\u53F7": "CHEC-0002",
          "\u8D1F\u8D23\u4EBA": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B2",
          "\u9644\u6CE8": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u7B7E\u5230\u65F6\u95F4": "2026-09-03",
          "\u7B7E\u5230\u4F4D\u70B9": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B3",
          "\u5DE1\u68C0\u4EBA\u5458": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B3",
          "\u8BBE\u5907\u7F16\u53F7": "CHEC-0003",
          "\u767B\u8BB0\u7F16\u53F7": "CHEC-0003",
          "\u8D1F\u8D23\u4EBA": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B3",
          "\u9644\u6CE8": "\u7B7E\u5230\u8BB0\u5F55\u6837\u4F8B3"
        }
      ],
      "reading": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u6284\u8868\u65F6\u95F4": "2026-09-01",
          "\u4EEA\u8868\u7F16\u53F7": "READ-0001",
          "\u5F53\u524D\u8BFB\u6570": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B1",
          "\u8BA1\u91CF\u5355\u4F4D": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "READ-0001",
          "\u8D1F\u8D23\u4EBA": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B1",
          "\u9644\u6CE8": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u6284\u8868\u65F6\u95F4": "2026-09-02",
          "\u4EEA\u8868\u7F16\u53F7": "READ-0002",
          "\u5F53\u524D\u8BFB\u6570": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B2",
          "\u8BA1\u91CF\u5355\u4F4D": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "READ-0002",
          "\u8D1F\u8D23\u4EBA": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B2",
          "\u9644\u6CE8": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6284\u8868\u65F6\u95F4": "2026-09-03",
          "\u4EEA\u8868\u7F16\u53F7": "READ-0003",
          "\u5F53\u524D\u8BFB\u6570": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B3",
          "\u8BA1\u91CF\u5355\u4F4D": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "READ-0003",
          "\u8D1F\u8D23\u4EBA": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B3",
          "\u9644\u6CE8": "\u8BFB\u6570\u6284\u8868\u6837\u4F8B3"
        }
      ],
      "defect": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u53D1\u73B0\u65F6\u95F4": "2026-09-01",
          "\u7F3A\u9677\u90E8\u4F4D": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B1",
          "\u4E25\u91CD\u7B49\u7EA7": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B1",
          "\u7F16\u53F7\u7167\u7247": "DEFE-0001",
          "\u767B\u8BB0\u7F16\u53F7": "DEFE-0001",
          "\u8D1F\u8D23\u4EBA": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B1",
          "\u9644\u6CE8": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u53D1\u73B0\u65F6\u95F4": "2026-09-02",
          "\u7F3A\u9677\u90E8\u4F4D": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B2",
          "\u4E25\u91CD\u7B49\u7EA7": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B2",
          "\u7F16\u53F7\u7167\u7247": "DEFE-0002",
          "\u767B\u8BB0\u7F16\u53F7": "DEFE-0002",
          "\u8D1F\u8D23\u4EBA": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B2",
          "\u9644\u6CE8": "\u7F3A\u9677\u767B\u8BB0\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u53D1\u73B0\u65F6\u95F4": "2026-11-28",
          "\u7F3A\u9677\u90E8\u4F4D": "2\u53F7\u673A\u7EC4\u4E1C\u4FA7\u6CD5\u5170\u5BC6\u5C01\u9762",
          "\u4E25\u91CD\u7B49\u7EA7": "\u4E25\u91CD",
          "\u7F16\u53F7\u7167\u7247": "DEFE-0003",
          "\u767B\u8BB0\u7F16\u53F7": "DEFE-0003",
          "\u8D1F\u8D23\u4EBA": "\u5468\u614E",
          "\u751F\u6548\u7248\u672C": "v2.0",
          "\u9644\u6CE8": "\u9996\u8F6E\u538B\u529B\u8BD5\u9A8C\u5408\u683C\u540E\u7B7E\u6536\uFF1B\u540C\u90E8\u4F4D\u590D\u53D1\uFF0C\u5DF2\u5F00\u7B2C2\u8F6E\u590D\u68C0\u5355",
          "\u5F53\u524D\u8F6E\u6B21": 2,
          "\u590D\u53D1\u6807\u8BB0": "\u590D\u53D1\u5F85\u590D\u68C0"
        },
        {
          "id": 4,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u53D1\u73B0\u65F6\u95F4": "2026-11-30",
          "\u7F3A\u9677\u90E8\u4F4D": "\u5FAA\u73AF\u6CF5\u897F\u4FA7\u5730\u811A\u87BA\u6813",
          "\u4E25\u91CD\u7B49\u7EA7": "\u4E00\u822C",
          "\u7F16\u53F7\u7167\u7247": "DEFE-0004",
          "\u767B\u8BB0\u7F16\u53F7": "DEFE-0004",
          "\u8D1F\u8D23\u4EBA": "\u674E\u5B9E",
          "\u751F\u6548\u7248\u672C": "v1.0",
          "\u9644\u6CE8": "\u4E0D\u540C\u7F3A\u9677\uFF1A\u7528\u4E8E\u9A8C\u8BC1\u590D\u5F00\u53EA\u9488\u5BF9\u6240\u9009\u7F3A\u9677\uFF0C\u4E0D\u4F1A\u88AB\u540C\u4E00\u5F20\u590D\u53D1\u7167\u7247\u4E00\u5E76\u590D\u5F00",
          "\u5F53\u524D\u8F6E\u6B21": 1,
          "\u590D\u53D1\u6807\u8BB0": ""
        }
      ],
      "reinspection": [
        {
          "id": 1,
          "status": "\u590D\u68C0\u7ED3\u6848",
          "pending": false,
          "abnormal": false,
          "\u5173\u8054\u7F3A\u9677": 3,
          "\u8F6E\u6B21": 1,
          "\u590D\u53D1\u7167\u7247": "PHOT-0004",
          "\u590D\u53D1\u65F6\u95F4": "2026-11-29",
          "\u590D\u68C0\u610F\u89C1": "\u66F4\u6362\u5BC6\u5C01\u57AB\u540E\u4FDD\u538B30\u5206\u949F\u65E0\u6E17\u6F0F\uFF0C\u9996\u8F6E\u590D\u68C0\u5408\u683C",
          "\u73B0\u573A\u786E\u8BA4\u4EBA": "\u5468\u614E",
          "\u73B0\u573A\u786E\u8BA4\u65F6\u95F4": "2026-11-29T16:20:00.000Z",
          "\u8BD5\u9A8C\u7C7B\u578B": "\u538B\u529B\u8BD5\u9A8C",
          "\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7": "PT-R1-0301",
          "\u505C\u673A\u7A97\u53E3": "2026-11-29 \u767D\u73ED\u505C\u673A\u7A97\u53E3",
          "\u505C\u673A\u5360\u7528\u6B21\u6570": 1,
          "\u5173\u8054\u4EA4\u63A5": 3,
          "\u590D\u68C0\u7ED3\u8BBA": "\u5408\u683C\u7ED3\u6848",
          "\u8FDF\u5230\u51ED\u636E": "",
          "\u73B0\u573A\u89C2\u5BDF": "",
          "\u767B\u8BB0\u7F16\u53F7": "REIN-0001",
          "\u8D1F\u8D23\u4EBA": "\u5468\u614E",
          "\u751F\u6548\u7248\u672C": "v1.0",
          "\u9644\u6CE8": "\u539F\u8F6E\u7B7E\u5B57\u4E0E\u505C\u673A\u8BB0\u5F55\u7559\u5728\u7B2C1\u8F6E\u4F9B\u6838\u5BF9"
        },
        {
          "id": 2,
          "status": "\u5F85\u73B0\u573A\u786E\u8BA4",
          "pending": true,
          "abnormal": false,
          "\u5173\u8054\u7F3A\u9677": 3,
          "\u8F6E\u6B21": 2,
          "\u590D\u53D1\u7167\u7247": "PHOT-0005",
          "\u590D\u53D1\u65F6\u95F4": "2026-12-08",
          "\u590D\u68C0\u610F\u89C1": "",
          "\u73B0\u573A\u786E\u8BA4\u4EBA": "",
          "\u73B0\u573A\u786E\u8BA4\u65F6\u95F4": "",
          "\u8BD5\u9A8C\u7C7B\u578B": "\u538B\u529B\u8BD5\u9A8C",
          "\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7": "",
          "\u505C\u673A\u7A97\u53E3": "2026-12-08 \u591C\u73ED\u505C\u673A\u7A97\u53E3",
          "\u505C\u673A\u5360\u7528\u6B21\u6570": 0,
          "\u5173\u8054\u4EA4\u63A5": 4,
          "\u590D\u68C0\u7ED3\u8BBA": "",
          "\u8FDF\u5230\u51ED\u636E": "2026-12-08T09:10:00.000Z|1|PT-R1-0301|\u538B\u529B\u8BD5\u9A8C|sufficient=1|\u4E0A\u4E00\u73ED\u8FDF\u5230\u56DE\u6267\uFF1A\u538B\u529B\u8BD5\u9A8C\u6570\u636E\u8DB3\u4EE5\u5224\u6E05\u539F\u6F0F\u70B9",
          "\u73B0\u573A\u89C2\u5BDF": "",
          "\u767B\u8BB0\u7F16\u53F7": "REIN-0002",
          "\u8D1F\u8D23\u4EBA": "\u5434\u65B0",
          "\u751F\u6548\u7248\u672C": "v1.0",
          "\u9644\u6CE8": "\u65B0\u73ED\u62CD\u5230\u590D\u53D1\u7167\u7247\u540E\u590D\u5F00\uFF1B\u4E0A\u4E00\u8F6E\u7B7E\u5B57\u4E0D\u80FD\u4EE3\u66FF\u672C\u8F6E\u7ED3\u6848"
        }
      ],
      "photo": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u62CD\u6444\u65F6\u95F4": "2026-09-01",
          "\u62CD\u6444\u5BF9\u8C61": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B1",
          "\u6240\u5728\u533A\u57DF": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B1",
          "\u7F16\u53F7\u7167\u7247": "PHOT-0001",
          "\u767B\u8BB0\u7F16\u53F7": "PHOT-0001",
          "\u8D1F\u8D23\u4EBA": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B1",
          "\u9644\u6CE8": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u62CD\u6444\u65F6\u95F4": "2026-09-02",
          "\u62CD\u6444\u5BF9\u8C61": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B2",
          "\u6240\u5728\u533A\u57DF": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B2",
          "\u7F16\u53F7\u7167\u7247": "PHOT-0002",
          "\u767B\u8BB0\u7F16\u53F7": "PHOT-0002",
          "\u8D1F\u8D23\u4EBA": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B2",
          "\u9644\u6CE8": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u62CD\u6444\u65F6\u95F4": "2026-09-03",
          "\u62CD\u6444\u5BF9\u8C61": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B3",
          "\u6240\u5728\u533A\u57DF": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B3",
          "\u7F16\u53F7\u7167\u7247": "PHOT-0003",
          "\u767B\u8BB0\u7F16\u53F7": "PHOT-0003",
          "\u8D1F\u8D23\u4EBA": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B3",
          "\u9644\u6CE8": "\u73B0\u573A\u62CD\u7167\u6837\u4F8B3"
        },
        {
          "id": 4,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u62CD\u6444\u65F6\u95F4": "2026-11-29",
          "\u62CD\u6444\u5BF9\u8C61": "2\u53F7\u673A\u7EC4\u4E1C\u4FA7\u6CD5\u5170\u5BC6\u5C01\u9762\uFF08\u9996\u8F6E\u590D\u68C0\uFF09",
          "\u6240\u5728\u533A\u57DF": "\u4E8C\u53F7\u673A\u7EC4\u533A",
          "\u7F16\u53F7\u7167\u7247": "PHOT-0004",
          "\u767B\u8BB0\u7F16\u53F7": "PHOT-0004",
          "\u8D1F\u8D23\u4EBA": "\u5468\u614E",
          "\u751F\u6548\u7248\u672C": "v1.0",
          "\u9644\u6CE8": "\u5173\u8054\u590D\u68C0\u5355 REIN-0001"
        },
        {
          "id": 5,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u62CD\u6444\u65F6\u95F4": "2026-12-08",
          "\u62CD\u6444\u5BF9\u8C61": "2\u53F7\u673A\u7EC4\u4E1C\u4FA7\u6CD5\u5170\u5BC6\u5C01\u9762\uFF08\u590D\u53D1\u7167\u7247\uFF09",
          "\u6240\u5728\u533A\u57DF": "\u4E8C\u53F7\u673A\u7EC4\u533A",
          "\u7F16\u53F7\u7167\u7247": "PHOT-0005",
          "\u767B\u8BB0\u7F16\u53F7": "PHOT-0005",
          "\u8D1F\u8D23\u4EBA": "\u5434\u65B0",
          "\u751F\u6548\u7248\u672C": "v1.0",
          "\u9644\u6CE8": "\u5173\u8054\u590D\u68C0\u5355 REIN-0002\uFF1B\u6307\u7EB9 key \u7531\u624B\u673A\u7AEF\u6309\u5185\u5BB9\u751F\u6210\uFF0C\u91CD\u590D\u63D0\u4EA4\u4E0D\u91CD\u590D\u5F00\u5355"
        }
      ],
      "temp": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u6D4B\u91CF\u65F6\u95F4": "2026-09-01",
          "\u6D4B\u70B9\u4F4D\u7F6E": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B1",
          "\u6E29\u5EA6\u6570\u503C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B1",
          "\u62A5\u8B66\u9608\u503C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "TEMP-0001",
          "\u8D1F\u8D23\u4EBA": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B1",
          "\u9644\u6CE8": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u6D4B\u91CF\u65F6\u95F4": "2026-09-02",
          "\u6D4B\u70B9\u4F4D\u7F6E": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B2",
          "\u6E29\u5EA6\u6570\u503C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B2",
          "\u62A5\u8B66\u9608\u503C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "TEMP-0002",
          "\u8D1F\u8D23\u4EBA": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B2",
          "\u9644\u6CE8": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6D4B\u91CF\u65F6\u95F4": "2026-09-03",
          "\u6D4B\u70B9\u4F4D\u7F6E": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B3",
          "\u6E29\u5EA6\u6570\u503C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B3",
          "\u62A5\u8B66\u9608\u503C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "TEMP-0003",
          "\u8D1F\u8D23\u4EBA": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B3",
          "\u9644\u6CE8": "\u6E29\u5EA6\u8BB0\u5F55\u6837\u4F8B3"
        }
      ],
      "vibration": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u68C0\u6D4B\u65F6\u95F4": "2026-09-01",
          "\u6D4B\u70B9\u7F16\u53F7": "VIBR-0001",
          "\u632F\u52A8\u503C": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B1",
          "\u8F6C\u901F\u6863": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "VIBR-0001",
          "\u8D1F\u8D23\u4EBA": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B1",
          "\u9644\u6CE8": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u68C0\u6D4B\u65F6\u95F4": "2026-09-02",
          "\u6D4B\u70B9\u7F16\u53F7": "VIBR-0002",
          "\u632F\u52A8\u503C": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B2",
          "\u8F6C\u901F\u6863": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "VIBR-0002",
          "\u8D1F\u8D23\u4EBA": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B2",
          "\u9644\u6CE8": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u68C0\u6D4B\u65F6\u95F4": "2026-09-03",
          "\u6D4B\u70B9\u7F16\u53F7": "VIBR-0003",
          "\u632F\u52A8\u503C": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B3",
          "\u8F6C\u901F\u6863": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "VIBR-0003",
          "\u8D1F\u8D23\u4EBA": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B3",
          "\u9644\u6CE8": "\u632F\u52A8\u68C0\u6D4B\u6837\u4F8B3"
        }
      ],
      "lubrication": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u6DA6\u6ED1\u65F6\u95F4": "2026-09-01",
          "\u6DA6\u6ED1\u70B9\u53F7": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B1",
          "\u6CB9\u8102\u578B\u53F7": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B1",
          "\u52A0\u6CE8\u91CF\u514B": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "LUBR-0001",
          "\u8D1F\u8D23\u4EBA": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B1",
          "\u9644\u6CE8": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u6DA6\u6ED1\u65F6\u95F4": "2026-09-02",
          "\u6DA6\u6ED1\u70B9\u53F7": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B2",
          "\u6CB9\u8102\u578B\u53F7": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B2",
          "\u52A0\u6CE8\u91CF\u514B": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "LUBR-0002",
          "\u8D1F\u8D23\u4EBA": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B2",
          "\u9644\u6CE8": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6DA6\u6ED1\u65F6\u95F4": "2026-09-03",
          "\u6DA6\u6ED1\u70B9\u53F7": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B3",
          "\u6CB9\u8102\u578B\u53F7": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B3",
          "\u52A0\u6CE8\u91CF\u514B": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "LUBR-0003",
          "\u8D1F\u8D23\u4EBA": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B3",
          "\u9644\u6CE8": "\u6DA6\u6ED1\u8BB0\u5F55\u6837\u4F8B3"
        }
      ],
      "clean": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u6E05\u6D01\u65F6\u95F4": "2026-09-01",
          "\u6E05\u6D01\u5BF9\u8C61": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B1",
          "\u6E05\u6D01\u65B9\u5F0F": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B1",
          "\u64CD\u4F5C\u4EBA\u5458": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "CLEA-0001",
          "\u8D1F\u8D23\u4EBA": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B1",
          "\u9644\u6CE8": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u6E05\u6D01\u65F6\u95F4": "2026-09-02",
          "\u6E05\u6D01\u5BF9\u8C61": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B2",
          "\u6E05\u6D01\u65B9\u5F0F": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B2",
          "\u64CD\u4F5C\u4EBA\u5458": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "CLEA-0002",
          "\u8D1F\u8D23\u4EBA": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B2",
          "\u9644\u6CE8": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6E05\u6D01\u65F6\u95F4": "2026-09-03",
          "\u6E05\u6D01\u5BF9\u8C61": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B3",
          "\u6E05\u6D01\u65B9\u5F0F": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B3",
          "\u64CD\u4F5C\u4EBA\u5458": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "CLEA-0003",
          "\u8D1F\u8D23\u4EBA": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B3",
          "\u9644\u6CE8": "\u6E05\u6D01\u8BB0\u5F55\u6837\u4F8B3"
        }
      ],
      "spare": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u6838\u5BF9\u65F6\u95F4": "2026-09-01",
          "\u5907\u4EF6\u7F16\u53F7": "SPAR-0001",
          "\u8D26\u9762\u6570\u91CF": 10,
          "\u5B9E\u7269\u6570\u91CF": 10,
          "\u767B\u8BB0\u7F16\u53F7": "SPAR-0001",
          "\u8D1F\u8D23\u4EBA": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B1",
          "\u9644\u6CE8": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u6838\u5BF9\u65F6\u95F4": "2026-09-02",
          "\u5907\u4EF6\u7F16\u53F7": "SPAR-0002",
          "\u8D26\u9762\u6570\u91CF": 20,
          "\u5B9E\u7269\u6570\u91CF": 20,
          "\u767B\u8BB0\u7F16\u53F7": "SPAR-0002",
          "\u8D1F\u8D23\u4EBA": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B2",
          "\u9644\u6CE8": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6838\u5BF9\u65F6\u95F4": "2026-09-03",
          "\u5907\u4EF6\u7F16\u53F7": "SPAR-0003",
          "\u8D26\u9762\u6570\u91CF": 30,
          "\u5B9E\u7269\u6570\u91CF": 30,
          "\u767B\u8BB0\u7F16\u53F7": "SPAR-0003",
          "\u8D1F\u8D23\u4EBA": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B3",
          "\u9644\u6CE8": "\u5907\u4EF6\u6838\u5BF9\u6837\u4F8B3"
        }
      ],
      "tool": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u5DE5\u5177\u7F16\u53F7": "TOOL-0001",
          "\u501F\u51FA\u65F6\u95F4": "2026-09-01",
          "\u501F\u51FA\u4EBA\u5458": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B1",
          "\u5F52\u8FD8\u65F6\u95F4": "2026-09-01",
          "\u767B\u8BB0\u7F16\u53F7": "TOOL-0001",
          "\u8D1F\u8D23\u4EBA": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B1",
          "\u9644\u6CE8": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u5DE5\u5177\u7F16\u53F7": "TOOL-0002",
          "\u501F\u51FA\u65F6\u95F4": "2026-09-02",
          "\u501F\u51FA\u4EBA\u5458": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B2",
          "\u5F52\u8FD8\u65F6\u95F4": "2026-09-02",
          "\u767B\u8BB0\u7F16\u53F7": "TOOL-0002",
          "\u8D1F\u8D23\u4EBA": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B2",
          "\u9644\u6CE8": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u5DE5\u5177\u7F16\u53F7": "TOOL-0003",
          "\u501F\u51FA\u65F6\u95F4": "2026-09-03",
          "\u501F\u51FA\u4EBA\u5458": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B3",
          "\u5F52\u8FD8\u65F6\u95F4": "2026-09-03",
          "\u767B\u8BB0\u7F16\u53F7": "TOOL-0003",
          "\u8D1F\u8D23\u4EBA": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B3",
          "\u9644\u6CE8": "\u5DE5\u5177\u501F\u8FD8\u6837\u4F8B3"
        }
      ],
      "note": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u8BB0\u5F55\u65F6\u95F4": "2026-09-01",
          "\u8BB0\u5F55\u5730\u70B9": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
          "\u7B80\u8981\u63CF\u8FF0": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
          "\u5F85\u529E\u6807\u8BB0": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "NOTE-0001",
          "\u8D1F\u8D23\u4EBA": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
          "\u9644\u6CE8": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u8BB0\u5F55\u65F6\u95F4": "2026-09-02",
          "\u8BB0\u5F55\u5730\u70B9": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
          "\u7B80\u8981\u63CF\u8FF0": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
          "\u5F85\u529E\u6807\u8BB0": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "NOTE-0002",
          "\u8D1F\u8D23\u4EBA": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
          "\u9644\u6CE8": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BB0\u5F55\u65F6\u95F4": "2026-09-03",
          "\u8BB0\u5F55\u5730\u70B9": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
          "\u7B80\u8981\u63CF\u8FF0": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
          "\u5F85\u529E\u6807\u8BB0": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "NOTE-0003",
          "\u8D1F\u8D23\u4EBA": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
          "\u9644\u6CE8": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3"
        }
      ],
      "draft": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u8349\u7A3F\u6807\u9898": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B1",
          "\u521B\u5EFA\u65F6\u95F4": "2026-09-01",
          "\u5173\u8054\u533A\u57DF": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B1",
          "\u540C\u6B65\u72B6\u6001": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "DRAF-0001",
          "\u8D1F\u8D23\u4EBA": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B1",
          "\u9644\u6CE8": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u8349\u7A3F\u6807\u9898": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B2",
          "\u521B\u5EFA\u65F6\u95F4": "2026-09-02",
          "\u5173\u8054\u533A\u57DF": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B2",
          "\u540C\u6B65\u72B6\u6001": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "DRAF-0002",
          "\u8D1F\u8D23\u4EBA": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B2",
          "\u9644\u6CE8": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8349\u7A3F\u6807\u9898": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B3",
          "\u521B\u5EFA\u65F6\u95F4": "2026-09-03",
          "\u5173\u8054\u533A\u57DF": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B3",
          "\u540C\u6B65\u72B6\u6001": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "DRAF-0003",
          "\u8D1F\u8D23\u4EBA": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B3",
          "\u9644\u6CE8": "\u79BB\u7EBF\u8349\u7A3F\u6837\u4F8B3"
        }
      ],
      "review": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u8BB0\u5F55\u7F16\u53F7": "REVI-0001",
          "\u590D\u6838\u4EBA\u5458": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
          "\u590D\u6838\u610F\u89C1": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
          "\u4FEE\u8BA2\u6807\u5FD7": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "REVI-0001",
          "\u8D1F\u8D23\u4EBA": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
          "\u9644\u6CE8": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u8BB0\u5F55\u7F16\u53F7": "REVI-0002",
          "\u590D\u6838\u4EBA\u5458": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
          "\u590D\u6838\u610F\u89C1": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
          "\u4FEE\u8BA2\u6807\u5FD7": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "REVI-0002",
          "\u8D1F\u8D23\u4EBA": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
          "\u9644\u6CE8": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u8BB0\u5F55\u7F16\u53F7": "REVI-0003",
          "\u590D\u6838\u4EBA\u5458": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
          "\u590D\u6838\u610F\u89C1": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
          "\u4FEE\u8BA2\u6807\u5FD7": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "REVI-0003",
          "\u8D1F\u8D23\u4EBA": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
          "\u9644\u6CE8": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3"
        }
      ],
      "report": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u65E5\u62A5\u65E5\u671F": "2026-09-01",
          "\u5DE1\u68C0\u533A\u57DF": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B1",
          "\u5F02\u5E38\u9879\u6570": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B1",
          "\u5904\u7406\u72B6\u6001": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "REPO-0001",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B1",
          "\u9644\u6CE8": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u65E5\u62A5\u65E5\u671F": "2026-09-02",
          "\u5DE1\u68C0\u533A\u57DF": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B2",
          "\u5F02\u5E38\u9879\u6570": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B2",
          "\u5904\u7406\u72B6\u6001": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "REPO-0002",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B2",
          "\u9644\u6CE8": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u65E5\u62A5\u65E5\u671F": "2026-09-03",
          "\u5DE1\u68C0\u533A\u57DF": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B3",
          "\u5F02\u5E38\u9879\u6570": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B3",
          "\u5904\u7406\u72B6\u6001": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "REPO-0003",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B3",
          "\u9644\u6CE8": "\u5DE1\u68C0\u65E5\u62A5\u6837\u4F8B3"
        }
      ],
      "handover": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u4EA4\u51FA\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
          "\u63A5\u73ED\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
          "\u672A\u5B8C\u6210\u9879": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
          "\u4EA4\u63A5\u5730\u70B9": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "HAND-0001",
          "\u8D1F\u8D23\u4EBA": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
          "\u9644\u6CE8": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u4EA4\u51FA\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
          "\u63A5\u73ED\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
          "\u672A\u5B8C\u6210\u9879": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
          "\u4EA4\u63A5\u5730\u70B9": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "HAND-0002",
          "\u8D1F\u8D23\u4EBA": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
          "\u9644\u6CE8": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4EA4\u51FA\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
          "\u63A5\u73ED\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
          "\u672A\u5B8C\u6210\u9879": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
          "\u4EA4\u63A5\u5730\u70B9": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "HAND-0003",
          "\u8D1F\u8D23\u4EBA": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
          "\u9644\u6CE8": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3"
        },
        {
          "id": 4,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u4EA4\u51FA\u4EBA\u5458": "\u5468\u614E",
          "\u63A5\u73ED\u4EBA\u5458": "\u5434\u65B0",
          "\u672A\u5B8C\u6210\u9879": "\u590D\u68C0\u5355 REIN-0002\uFF08\u7B2C2\u8F6E\uFF09\u5F85\u73B0\u573A\u786E\u8BA4\uFF1A\u7F3A\u9677 DEFE-0003 \u590D\u53D1\uFF0C\u7167\u7247 PHOT-0005",
          "\u4EA4\u63A5\u5730\u70B9": "\u4E8C\u53F7\u673A\u7EC4\u533A",
          "\u767B\u8BB0\u7F16\u53F7": "HAND-0004",
          "\u8D1F\u8D23\u4EBA": "\u5434\u65B0",
          "\u751F\u6548\u7248\u672C": "v1.0",
          "\u9644\u6CE8": "\u63A5\u73ED\u6E05\u5355\uFF1A\u590D\u5F00\u7ED3\u679C\u56DE\u5199\u672C\u8F6E\uFF1B\u4E0A\u4E00\u73ED HAND-0003 \u7684\u539F\u8F6E\u7B7E\u5B57\u4FDD\u7559\u4E0D\u52A8"
        }
      ],
      "alert": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u544A\u8B66\u7EA7\u522B": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1",
          "\u544A\u8B66\u5185\u5BB9": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1",
          "\u6D89\u53CA\u8BBE\u5907": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1",
          "\u63A8\u9001\u4EBA\u5458": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "ALER-0001",
          "\u8D1F\u8D23\u4EBA": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1",
          "\u9644\u6CE8": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u544A\u8B66\u7EA7\u522B": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2",
          "\u544A\u8B66\u5185\u5BB9": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2",
          "\u6D89\u53CA\u8BBE\u5907": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2",
          "\u63A8\u9001\u4EBA\u5458": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "ALER-0002",
          "\u8D1F\u8D23\u4EBA": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2",
          "\u9644\u6CE8": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u544A\u8B66\u7EA7\u522B": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3",
          "\u544A\u8B66\u5185\u5BB9": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3",
          "\u6D89\u53CA\u8BBE\u5907": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3",
          "\u63A8\u9001\u4EBA\u5458": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "ALER-0003",
          "\u8D1F\u8D23\u4EBA": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3",
          "\u9644\u6CE8": "\u544A\u8B66\u63A8\u9001\u6837\u4F8B3"
        }
      ],
      "bundle": [
        {
          "id": 1,
          "status": "\u8349\u7A3F",
          "pending": true,
          "abnormal": false,
          "\u6C47\u603B\u65E5\u671F": "2026-09-01",
          "\u8986\u76D6\u533A\u57DF": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B1",
          "\u5B8C\u6210\u7387": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B1",
          "\u672A\u68C0\u9879": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B1",
          "\u767B\u8BB0\u7F16\u53F7": "BUND-0001",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B1",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B1",
          "\u9644\u6CE8": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B1"
        },
        {
          "id": 2,
          "status": "\u5F85\u786E\u8BA4",
          "pending": true,
          "abnormal": true,
          "\u6C47\u603B\u65E5\u671F": "2026-09-02",
          "\u8986\u76D6\u533A\u57DF": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B2",
          "\u5B8C\u6210\u7387": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B2",
          "\u672A\u68C0\u9879": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B2",
          "\u767B\u8BB0\u7F16\u53F7": "BUND-0002",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B2",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B2",
          "\u9644\u6CE8": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B2"
        },
        {
          "id": 3,
          "status": "\u5DF2\u786E\u8BA4",
          "pending": false,
          "abnormal": false,
          "\u6C47\u603B\u65E5\u671F": "2026-09-03",
          "\u8986\u76D6\u533A\u57DF": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B3",
          "\u5B8C\u6210\u7387": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B3",
          "\u672A\u68C0\u9879": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B3",
          "\u767B\u8BB0\u7F16\u53F7": "BUND-0003",
          "\u8D1F\u8D23\u4EBA": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B3",
          "\u751F\u6548\u7248\u672C": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B3",
          "\u9644\u6CE8": "\u5DE1\u68C0\u6C47\u603B\u6837\u4F8B3"
        }
      ]
    };
  }
});

// src/data/local-store.ts
var local_store_exports = {};
__export(local_store_exports, {
  MOBILE_INBOX_KEY: () => MOBILE_INBOX_KEY,
  PHOTO_BLOB_KEY: () => PHOTO_BLOB_KEY,
  allRows: () => allRows,
  allRowsSync: () => allRowsSync,
  clearQueue: () => clearQueue,
  createLink: () => createLink,
  enqueueOffline: () => enqueueOffline,
  getLinksBySource: () => getLinksBySource,
  getLinksByTarget: () => getLinksByTarget,
  getPendingQueue: () => getPendingQueue,
  getPhotoBlob: () => getPhotoBlob,
  getSyncMeta: () => getSyncMeta,
  listRows: () => listRows,
  putPhotoBlob: () => putPhotoBlob,
  readMobileInbox: () => readMobileInbox,
  readRawStorage: () => readRawStorage,
  removeQueueItem: () => removeQueueItem,
  resetRows: () => resetRows,
  saveRows: () => saveRows,
  setSyncMeta: () => setSyncMeta,
  storageKey: () => storageKey,
  updateQueueItem: () => updateQueueItem,
  writeMobileInbox: () => writeMobileInbox,
  writeRawStorage: () => writeRawStorage
});
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
function openDB() {
  if (dbPromise) return dbPromise;
  if (typeof window === "undefined" || !window.indexedDB) {
    return Promise.reject(new Error("IndexedDB \u4E0D\u53EF\u7528"));
  }
  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(ENTRIES_STORE)) {
        db.createObjectStore(ENTRIES_STORE, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(QUEUE_STORE)) {
        const queueStore = db.createObjectStore(QUEUE_STORE, { keyPath: "id" });
        queueStore.createIndex("createdAt", "createdAt");
      }
      if (!db.objectStoreNames.contains(LINKS_STORE)) {
        const linksStore = db.createObjectStore(LINKS_STORE, { keyPath: "id" });
        linksStore.createIndex("sourceModule", "sourceModule");
        linksStore.createIndex("targetModule", "targetModule");
      }
      if (!db.objectStoreNames.contains(SYNC_STORE)) {
        db.createObjectStore(SYNC_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = (event) => {
      resolve(event.target.result);
    };
    request.onerror = () => void reject(request.error || new Error("IndexedDB \u6253\u5F00\u5931\u8D25"));
    request.onblocked = () => {
      console.warn("IndexedDB \u88AB\u963B\u585E\uFF0C\u5173\u95ED\u65E7\u8FDE\u63A5\u540E\u91CD\u8BD5");
      setTimeout(() => {
        dbPromise = null;
        void openDB();
      }, 1e3);
    };
  });
  return dbPromise;
}
async function idbGet(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const store = tx.objectStore(storeName);
    const request = store.get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function idbPut(storeName, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    const request = store.put(value);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
async function idbDelete(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    const request = store.delete(key);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
async function idbGetAll(storeName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const store = tx.objectStore(storeName);
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function readMobileInbox() {
  if (memoryInbox) return memoryInbox;
  memoryInbox = readRawStorage(MOBILE_INBOX_KEY, []);
  return memoryInbox;
}
function writeMobileInbox(items) {
  memoryInbox = items;
  writeRawStorage(MOBILE_INBOX_KEY, items);
}
function readRawStorage(key, fallback) {
  if (typeof window === "undefined" || !window.localStorage) return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function writeRawStorage(key, value) {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}
function putPhotoBlob(photoKey, dataUrl) {
  memoryBlobs[photoKey] = dataUrl;
  const all = readRawStorage(PHOTO_BLOB_KEY, {});
  all[photoKey] = dataUrl;
  writeRawStorage(PHOTO_BLOB_KEY, all);
}
function getPhotoBlob(photoKey) {
  return memoryBlobs[photoKey] ?? readRawStorage(PHOTO_BLOB_KEY, {})[photoKey];
}
function readStorage() {
  const fallback = clone(SEED_ROWS);
  if (typeof window === "undefined" || !window.localStorage) return fallback;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}
async function ensureCache() {
  if (cache) return cache;
  try {
    const stored = await idbGet(ENTRIES_STORE, "entries");
    if (stored && Object.keys(stored).length > 0) {
      cache = { ...clone(SEED_ROWS), ...stored };
    } else {
      cache = readStorage();
      await persistCache();
    }
  } catch {
    cache = readStorage();
  }
  return cache;
}
async function persistCache() {
  if (!cache) return;
  try {
    await idbPut(ENTRIES_STORE, { key: "entries", value: cache });
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    }
  } catch {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    }
  }
}
async function allRows() {
  return ensureCache();
}
function allRowsSync() {
  if (cache) return cache;
  return readStorage();
}
async function listRows(key) {
  const all = await ensureCache();
  return all[key] ?? [];
}
async function saveRows(key, rows) {
  const all = await ensureCache();
  const next = { ...all, [key]: rows };
  cache = next;
  await persistCache();
}
async function resetRows(key) {
  const rows = clone(SEED_ROWS[key] ?? []);
  await saveRows(key, rows);
  return rows;
}
function storageKey() {
  return STORAGE_KEY;
}
async function enqueueOffline(item) {
  const id = `offline-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const queueItem = { ...item, id, createdAt: Date.now(), retryCount: 0 };
  try {
    await idbPut(QUEUE_STORE, queueItem);
  } catch {
  }
  return id;
}
async function getPendingQueue() {
  try {
    const items = await idbGetAll(QUEUE_STORE);
    return items.sort((a, b) => a.createdAt - b.createdAt);
  } catch {
    return [];
  }
}
async function updateQueueItem(id, updates) {
  try {
    const existing = await idbGet(QUEUE_STORE, id);
    if (existing) {
      await idbPut(QUEUE_STORE, { ...existing, ...updates });
    }
  } catch {
  }
}
async function removeQueueItem(id) {
  try {
    await idbDelete(QUEUE_STORE, id);
  } catch {
  }
}
async function clearQueue() {
}
async function createLink(link) {
  const id = `link-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const fullLink = { ...link, id, createdAt: Date.now() };
  try {
    await idbPut(LINKS_STORE, fullLink);
  } catch {
  }
  return id;
}
async function getLinksBySource(sourceModule, sourceId) {
  try {
    const all = await idbGetAll(LINKS_STORE);
    return all.filter((l) => l.sourceModule === sourceModule && l.sourceId === sourceId);
  } catch {
    return [];
  }
}
async function getLinksByTarget(targetModule, targetId) {
  try {
    const all = await idbGetAll(LINKS_STORE);
    return all.filter((l) => l.targetModule === targetModule && l.targetId === targetId);
  } catch {
    return [];
  }
}
async function getSyncMeta(key) {
  try {
    const meta = await idbGet(SYNC_STORE, key);
    return meta?.lastSynced ?? 0;
  } catch {
    return 0;
  }
}
async function setSyncMeta(key, lastSynced) {
  try {
    await idbPut(SYNC_STORE, { key, lastSynced });
  } catch {
  }
}
var DB_NAME, DB_VERSION, ENTRIES_STORE, QUEUE_STORE, LINKS_STORE, SYNC_STORE, dbPromise, STORAGE_KEY, MOBILE_INBOX_KEY, PHOTO_BLOB_KEY, memoryBlobs, memoryInbox, cache;
var init_local_store = __esm({
  "src/data/local-store.ts"() {
    "use strict";
    init_seed();
    DB_NAME = "patrol-notes-db";
    DB_VERSION = 2;
    ENTRIES_STORE = "entries";
    QUEUE_STORE = "offline-queue";
    LINKS_STORE = "cross-links";
    SYNC_STORE = "sync-meta";
    dbPromise = null;
    STORAGE_KEY = "patrol-notes:entries";
    MOBILE_INBOX_KEY = "patrol-notes:mobile-inbox";
    PHOTO_BLOB_KEY = "patrol-notes:photo-blobs";
    memoryBlobs = {};
    memoryInbox = null;
    cache = null;
  }
});

// src/data/modules.ts
var modules_exports = {};
__export(modules_exports, {
  MODULES: () => MODULES,
  MODULE_BY_KEY: () => MODULE_BY_KEY,
  moduleMeta: () => moduleMeta
});
function moduleMeta(key) {
  const meta = MODULE_BY_KEY.get(key);
  if (!meta) throw new Error(`\u6CA1\u6709\u767B\u8BB0\u540D\u4E3A ${key} \u7684\u4E1A\u52A1\u6A21\u5757`);
  return meta;
}
var MODULES, MODULE_BY_KEY;
var init_modules = __esm({
  "src/data/modules.ts"() {
    "use strict";
    MODULES = [
      {
        key: "area",
        name: "\u5DE1\u68C0\u533A\u57DF",
        entity: "\u5DE1\u68C0\u533A\u57DF",
        desc: "\u5DE1\u68C0\u5458\u5728\u5DE1\u68C0\u533A\u57DF\u4E2D\u6838\u5BF9\u533A\u57DF\u7F16\u53F7\u548C\u533A\u57DF\u540D\u79F0\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u533A\u57DF\u3002",
        fields: ["\u533A\u57DF\u7F16\u53F7", "\u533A\u57DF\u540D\u79F0", "\u6240\u5C5E\u5382\u533A", "\u5DE1\u68C0\u5468\u671F\u65E5", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u533A\u57DF", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u533A\u57DF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u5DE1\u68C0\u533A\u57DF\u603B\u6570", "\u5F85\u786E\u8BA4\u533A\u57DF", "\u5DF2\u786E\u8BA4\u533A\u57DF"]
      },
      {
        key: "route",
        name: "\u5DE1\u68C0\u8DEF\u7EBF",
        entity: "\u5DE1\u68C0\u8DEF\u7EBF",
        desc: "\u5DE1\u68C0\u5458\u5728\u5DE1\u68C0\u8DEF\u7EBF\u4E2D\u6838\u5BF9\u8DEF\u7EBF\u540D\u79F0\u548C\u8D77\u59CB\u70B9\u4F4D\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u8DEF\u7EBF\u3002",
        fields: ["\u8DEF\u7EBF\u540D\u79F0", "\u8D77\u59CB\u70B9\u4F4D", "\u7EC8\u70B9\u70B9\u4F4D", "\u9884\u8BA1\u8017\u65F6", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u8DEF\u7EBF", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u8DEF\u7EBF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u5DE1\u68C0\u8DEF\u7EBF\u603B\u6570", "\u5F85\u786E\u8BA4\u8DEF\u7EBF", "\u5DF2\u786E\u8BA4\u8DEF\u7EBF"]
      },
      {
        key: "equipment",
        name: "\u8BBE\u5907\u6E05\u518C",
        entity: "\u8BBE\u5907",
        desc: "\u5DE1\u68C0\u5458\u5728\u8BBE\u5907\u6E05\u518C\u4E2D\u6838\u5BF9\u8BBE\u5907\u7F16\u53F7\u548C\u8BBE\u5907\u540D\u79F0\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u8BBE\u5907\u3002",
        fields: ["\u8BBE\u5907\u7F16\u53F7", "\u8BBE\u5907\u540D\u79F0", "\u578B\u53F7\u89C4\u683C", "\u6240\u5C5E\u533A\u57DF", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u8BBE\u5907", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u8BBE\u5907": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u8BBE\u5907\u603B\u6570", "\u5F85\u786E\u8BA4\u8BBE\u5907", "\u5DF2\u786E\u8BA4\u8BBE\u5907"]
      },
      {
        key: "checkin",
        name: "\u7B7E\u5230\u8BB0\u5F55",
        entity: "\u7B7E\u5230\u8BB0\u5F55",
        desc: "\u5DE1\u68C0\u5458\u5728\u7B7E\u5230\u8BB0\u5F55\u4E2D\u6838\u5BF9\u7B7E\u5230\u65F6\u95F4\u548C\u7B7E\u5230\u4F4D\u70B9\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u767B\u8BB0\u7B7E\u5230\u3002",
        fields: ["\u7B7E\u5230\u65F6\u95F4", "\u7B7E\u5230\u4F4D\u70B9", "\u5DE1\u68C0\u4EBA\u5458", "\u8BBE\u5907\u7F16\u53F7", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u767B\u8BB0\u7B7E\u5230", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u767B\u8BB0\u7B7E\u5230": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u7B7E\u5230\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u7B7E\u5230", "\u5DF2\u786E\u8BA4\u7B7E\u5230"]
      },
      {
        key: "reading",
        name: "\u8BFB\u6570\u6284\u8868",
        entity: "\u8BFB\u6570\u8BB0\u5F55",
        desc: "\u5DE1\u68C0\u5458\u5728\u8BFB\u6570\u6284\u8868\u4E2D\u6838\u5BF9\u6284\u8868\u65F6\u95F4\u548C\u4EEA\u8868\u7F16\u53F7\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u8BB0\u5F55\u8BFB\u6570\u3002",
        fields: ["\u6284\u8868\u65F6\u95F4", "\u4EEA\u8868\u7F16\u53F7", "\u5F53\u524D\u8BFB\u6570", "\u8BA1\u91CF\u5355\u4F4D", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u8BB0\u5F55\u8BFB\u6570", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u8BB0\u5F55\u8BFB\u6570": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u8BFB\u6570\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u8BFB\u6570", "\u5DF2\u786E\u8BA4\u8BFB\u6570"]
      },
      {
        key: "defect",
        name: "\u7F3A\u9677\u767B\u8BB0",
        entity: "\u7F3A\u9677\u8BB0\u5F55",
        desc: "\u5DE1\u68C0\u5458\u5728\u7F3A\u9677\u767B\u8BB0\u4E2D\u6838\u5BF9\u53D1\u73B0\u65F6\u95F4\u548C\u7F3A\u9677\u90E8\u4F4D\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u767B\u8BB0\u7F3A\u9677\u3002",
        fields: ["\u53D1\u73B0\u65F6\u95F4", "\u7F3A\u9677\u90E8\u4F4D", "\u4E25\u91CD\u7B49\u7EA7", "\u7F16\u53F7\u7167\u7247", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u767B\u8BB0\u7F3A\u9677", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u767B\u8BB0\u7F3A\u9677": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u7F3A\u9677\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u7F3A\u9677", "\u5DF2\u786E\u8BA4\u7F3A\u9677"]
      },
      {
        key: "reinspection",
        name: "\u7F3A\u9677\u590D\u68C0",
        entity: "\u7F3A\u9677\u590D\u68C0\u5355",
        desc: "\u5DF2\u7ED3\u6848\u7F3A\u9677\u51ED\u590D\u53D1\u7167\u7247\u91CD\u5F00\u590D\u68C0\u5355\uFF1B\u6309\u8F6E\u6B21\u9694\u79BB\u7B7E\u5B57\u4E0E\u505C\u673A\u51ED\u636E\uFF0C\u65E7\u8F6E\u7B7E\u5B57\u7559\u5728\u539F\u8F6E\uFF0C\u65B0\u8F6E\u73B0\u573A\u786E\u8BA4\u540E\u624D\u80FD\u7ED3\u6848\u3002",
        fields: ["\u5173\u8054\u7F3A\u9677", "\u8F6E\u6B21", "\u590D\u53D1\u7167\u7247", "\u590D\u53D1\u65F6\u95F4", "\u590D\u68C0\u610F\u89C1", "\u73B0\u573A\u786E\u8BA4\u4EBA", "\u73B0\u573A\u786E\u8BA4\u65F6\u95F4", "\u8BD5\u9A8C\u7C7B\u578B", "\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7", "\u505C\u673A\u7A97\u53E3", "\u505C\u673A\u5360\u7528\u6B21\u6570", "\u5173\u8054\u4EA4\u63A5", "\u590D\u68C0\u7ED3\u8BBA", "\u8FDF\u5230\u51ED\u636E", "\u73B0\u573A\u89C2\u5BDF", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u73B0\u573A\u786E\u8BA4", "\u5F85\u7ED3\u6848", "\u590D\u68C0\u7ED3\u6848"],
        actions: ["\u63D0\u4EA4\u590D\u68C0\u5355", "\u73B0\u573A\u786E\u8BA4", "\u590D\u68C0\u7ED3\u6848", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u63D0\u4EA4\u590D\u68C0\u5355": "\u5F85\u73B0\u573A\u786E\u8BA4", "\u73B0\u573A\u786E\u8BA4": "\u5F85\u7ED3\u6848", "\u590D\u68C0\u7ED3\u6848": "\u590D\u68C0\u7ED3\u6848", "\u64A4\u56DE\u8BB0\u5F55": "\u8349\u7A3F" },
        metrics: ["\u590D\u68C0\u5355\u603B\u6570", "\u5F85\u73B0\u573A\u786E\u8BA4", "\u590D\u68C0\u7ED3\u6848"]
      },
      {
        key: "photo",
        name: "\u73B0\u573A\u62CD\u7167",
        entity: "\u7167\u7247\u7D22\u5F15",
        desc: "\u5DE1\u68C0\u5458\u5728\u73B0\u573A\u62CD\u7167\u4E2D\u6838\u5BF9\u62CD\u6444\u65F6\u95F4\u548C\u62CD\u6444\u5BF9\u8C61\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u7167\u7247\u3002",
        fields: ["\u62CD\u6444\u65F6\u95F4", "\u62CD\u6444\u5BF9\u8C61", "\u6240\u5728\u533A\u57DF", "\u7F16\u53F7\u7167\u7247", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u7167\u7247", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u7167\u7247": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u7167\u7247\u7D22\u5F15\u603B\u6570", "\u5F85\u786E\u8BA4\u7167\u7247", "\u5DF2\u786E\u8BA4\u7167\u7247"]
      },
      {
        key: "temp",
        name: "\u6E29\u5EA6\u8BB0\u5F55",
        entity: "\u6E29\u5EA6\u8BB0\u5F55",
        desc: "\u5DE1\u68C0\u5458\u5728\u6E29\u5EA6\u8BB0\u5F55\u4E2D\u6838\u5BF9\u6D4B\u91CF\u65F6\u95F4\u548C\u6D4B\u70B9\u4F4D\u7F6E\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u8BB0\u5F55\u6E29\u5EA6\u3002",
        fields: ["\u6D4B\u91CF\u65F6\u95F4", "\u6D4B\u70B9\u4F4D\u7F6E", "\u6E29\u5EA6\u6570\u503C", "\u62A5\u8B66\u9608\u503C", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u8BB0\u5F55\u6E29\u5EA6", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u8BB0\u5F55\u6E29\u5EA6": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u6E29\u5EA6\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u6E29\u5EA6", "\u5DF2\u786E\u8BA4\u6E29\u5EA6"]
      },
      {
        key: "vibration",
        name: "\u632F\u52A8\u68C0\u6D4B",
        entity: "\u632F\u52A8\u68C0\u6D4B",
        desc: "\u5DE1\u68C0\u5458\u5728\u632F\u52A8\u68C0\u6D4B\u4E2D\u6838\u5BF9\u68C0\u6D4B\u65F6\u95F4\u548C\u6D4B\u70B9\u7F16\u53F7\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u8BB0\u5F55\u632F\u52A8\u3002",
        fields: ["\u68C0\u6D4B\u65F6\u95F4", "\u6D4B\u70B9\u7F16\u53F7", "\u632F\u52A8\u503C", "\u8F6C\u901F\u6863", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u8BB0\u5F55\u632F\u52A8", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u8BB0\u5F55\u632F\u52A8": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u632F\u52A8\u68C0\u6D4B\u603B\u6570", "\u5F85\u786E\u8BA4\u68C0\u6D4B", "\u5DF2\u786E\u8BA4\u68C0\u6D4B"]
      },
      {
        key: "lubrication",
        name: "\u6DA6\u6ED1\u8BB0\u5F55",
        entity: "\u6DA6\u6ED1\u8BB0\u5F55",
        desc: "\u5DE1\u68C0\u5458\u5728\u6DA6\u6ED1\u8BB0\u5F55\u4E2D\u6838\u5BF9\u6DA6\u6ED1\u65F6\u95F4\u548C\u6DA6\u6ED1\u70B9\u53F7\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u6DA6\u6ED1\u3002",
        fields: ["\u6DA6\u6ED1\u65F6\u95F4", "\u6DA6\u6ED1\u70B9\u53F7", "\u6CB9\u8102\u578B\u53F7", "\u52A0\u6CE8\u91CF\u514B", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u6DA6\u6ED1", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u6DA6\u6ED1": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u6DA6\u6ED1\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u6DA6\u6ED1", "\u5DF2\u786E\u8BA4\u6DA6\u6ED1"]
      },
      {
        key: "clean",
        name: "\u6E05\u6D01\u8BB0\u5F55",
        entity: "\u6E05\u6D01\u8BB0\u5F55",
        desc: "\u5DE1\u68C0\u5458\u5728\u6E05\u6D01\u8BB0\u5F55\u4E2D\u6838\u5BF9\u6E05\u6D01\u65F6\u95F4\u548C\u6E05\u6D01\u5BF9\u8C61\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u6E05\u6D01\u3002",
        fields: ["\u6E05\u6D01\u65F6\u95F4", "\u6E05\u6D01\u5BF9\u8C61", "\u6E05\u6D01\u65B9\u5F0F", "\u64CD\u4F5C\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u6E05\u6D01", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u6E05\u6D01": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u6E05\u6D01\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u6E05\u6D01", "\u5DF2\u786E\u8BA4\u6E05\u6D01"]
      },
      {
        key: "spare",
        name: "\u5907\u4EF6\u6838\u5BF9",
        entity: "\u5907\u4EF6\u6838\u5BF9",
        desc: "\u5DE1\u68C0\u5458\u5728\u5907\u4EF6\u6838\u5BF9\u4E2D\u6838\u5BF9\u6838\u5BF9\u65F6\u95F4\u548C\u5907\u4EF6\u7F16\u53F7\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u5907\u4EF6\u3002",
        fields: ["\u6838\u5BF9\u65F6\u95F4", "\u5907\u4EF6\u7F16\u53F7", "\u8D26\u9762\u6570\u91CF", "\u5B9E\u7269\u6570\u91CF", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u5907\u4EF6", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u5907\u4EF6": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u5907\u4EF6\u6838\u5BF9\u603B\u6570", "\u5F85\u786E\u8BA4\u5907\u4EF6", "\u5DF2\u786E\u8BA4\u5907\u4EF6"]
      },
      {
        key: "tool",
        name: "\u5DE5\u5177\u501F\u8FD8",
        entity: "\u5DE5\u5177\u501F\u8FD8",
        desc: "\u5DE1\u68C0\u5458\u5728\u5DE5\u5177\u501F\u8FD8\u4E2D\u6838\u5BF9\u5DE5\u5177\u7F16\u53F7\u548C\u501F\u51FA\u65F6\u95F4\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u501F\u8FD8\u3002",
        fields: ["\u5DE5\u5177\u7F16\u53F7", "\u501F\u51FA\u65F6\u95F4", "\u501F\u51FA\u4EBA\u5458", "\u5F52\u8FD8\u65F6\u95F4", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u501F\u8FD8", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u501F\u8FD8": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u5DE5\u5177\u501F\u8FD8\u603B\u6570", "\u5F85\u786E\u8BA4\u501F\u8FD8", "\u5DF2\u786E\u8BA4\u501F\u8FD8"]
      },
      {
        key: "note",
        name: "\u968F\u624B\u7B14\u8BB0",
        entity: "\u968F\u624B\u7B14\u8BB0",
        desc: "\u5DE1\u68C0\u5458\u5728\u968F\u624B\u7B14\u8BB0\u4E2D\u6838\u5BF9\u8BB0\u5F55\u65F6\u95F4\u548C\u8BB0\u5F55\u5730\u70B9\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u4FDD\u5B58\u7B14\u8BB0\u3002",
        fields: ["\u8BB0\u5F55\u65F6\u95F4", "\u8BB0\u5F55\u5730\u70B9", "\u7B80\u8981\u63CF\u8FF0", "\u5F85\u529E\u6807\u8BB0", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u4FDD\u5B58\u7B14\u8BB0", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u4FDD\u5B58\u7B14\u8BB0": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u968F\u624B\u7B14\u8BB0\u603B\u6570", "\u5F85\u786E\u8BA4\u7B14\u8BB0", "\u5DF2\u786E\u8BA4\u7B14\u8BB0"]
      },
      {
        key: "draft",
        name: "\u79BB\u7EBF\u8349\u7A3F",
        entity: "\u79BB\u7EBF\u8349\u7A3F",
        desc: "\u5DE1\u68C0\u5458\u5728\u79BB\u7EBF\u8349\u7A3F\u4E2D\u6838\u5BF9\u8349\u7A3F\u6807\u9898\u548C\u521B\u5EFA\u65F6\u95F4\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u8349\u7A3F\u3002",
        fields: ["\u8349\u7A3F\u6807\u9898", "\u521B\u5EFA\u65F6\u95F4", "\u5173\u8054\u533A\u57DF", "\u540C\u6B65\u72B6\u6001", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u8349\u7A3F", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u8349\u7A3F": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u79BB\u7EBF\u8349\u7A3F\u603B\u6570", "\u5F85\u786E\u8BA4\u8349\u7A3F", "\u5DF2\u786E\u8BA4\u8349\u7A3F"]
      },
      {
        key: "review",
        name: "\u65E5\u5FD7\u590D\u6838",
        entity: "\u65E5\u5FD7\u590D\u6838",
        desc: "\u5DE1\u68C0\u5458\u5728\u65E5\u5FD7\u590D\u6838\u4E2D\u6838\u5BF9\u8BB0\u5F55\u7F16\u53F7\u548C\u590D\u6838\u4EBA\u5458\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u63D0\u4EA4\u590D\u6838\u3002",
        fields: ["\u8BB0\u5F55\u7F16\u53F7", "\u590D\u6838\u4EBA\u5458", "\u590D\u6838\u610F\u89C1", "\u4FEE\u8BA2\u6807\u5FD7", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u63D0\u4EA4\u590D\u6838", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u63D0\u4EA4\u590D\u6838": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u65E5\u5FD7\u590D\u6838\u603B\u6570", "\u5F85\u786E\u8BA4\u590D\u6838", "\u5DF2\u786E\u8BA4\u590D\u6838"]
      },
      {
        key: "report",
        name: "\u5DE1\u68C0\u65E5\u62A5",
        entity: "\u5DE1\u68C0\u65E5\u62A5",
        desc: "\u5DE1\u68C0\u5458\u5728\u5DE1\u68C0\u65E5\u62A5\u4E2D\u6838\u5BF9\u65E5\u62A5\u65E5\u671F\u548C\u5DE1\u68C0\u533A\u57DF\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u63D0\u4EA4\u65E5\u62A5\u3002",
        fields: ["\u65E5\u62A5\u65E5\u671F", "\u5DE1\u68C0\u533A\u57DF", "\u5F02\u5E38\u9879\u6570", "\u5904\u7406\u72B6\u6001", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u63D0\u4EA4\u65E5\u62A5", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u63D0\u4EA4\u65E5\u62A5": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u5DE1\u68C0\u65E5\u62A5\u603B\u6570", "\u5F85\u786E\u8BA4\u65E5\u62A5", "\u5DF2\u786E\u8BA4\u65E5\u62A5"]
      },
      {
        key: "handover",
        name: "\u73ED\u6B21\u4EA4\u63A5",
        entity: "\u73ED\u6B21\u4EA4\u63A5",
        desc: "\u5DE1\u68C0\u5458\u5728\u73ED\u6B21\u4EA4\u63A5\u4E2D\u6838\u5BF9\u4EA4\u51FA\u4EBA\u5458\u548C\u63A5\u73ED\u4EBA\u5458\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u4EA4\u63A5\u3002",
        fields: ["\u4EA4\u51FA\u4EBA\u5458", "\u63A5\u73ED\u4EBA\u5458", "\u672A\u5B8C\u6210\u9879", "\u4EA4\u63A5\u5730\u70B9", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u4EA4\u63A5", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u4EA4\u63A5": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u73ED\u6B21\u4EA4\u63A5\u603B\u6570", "\u5F85\u786E\u8BA4\u4EA4\u63A5", "\u5DF2\u786E\u8BA4\u4EA4\u63A5"]
      },
      {
        key: "alert",
        name: "\u544A\u8B66\u63A8\u9001",
        entity: "\u544A\u8B66\u63A8\u9001",
        desc: "\u5DE1\u68C0\u5458\u5728\u544A\u8B66\u63A8\u9001\u4E2D\u6838\u5BF9\u544A\u8B66\u7EA7\u522B\u548C\u544A\u8B66\u5185\u5BB9\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u544A\u8B66\u3002",
        fields: ["\u544A\u8B66\u7EA7\u522B", "\u544A\u8B66\u5185\u5BB9", "\u6D89\u53CA\u8BBE\u5907", "\u63A8\u9001\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u544A\u8B66", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u544A\u8B66": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u544A\u8B66\u63A8\u9001\u603B\u6570", "\u5F85\u786E\u8BA4\u544A\u8B66", "\u5DF2\u786E\u8BA4\u544A\u8B66"]
      },
      {
        key: "bundle",
        name: "\u5DE1\u68C0\u6C47\u603B",
        entity: "\u5DE1\u68C0\u6C47\u603B",
        desc: "\u5DE1\u68C0\u5458\u5728\u5DE1\u68C0\u6C47\u603B\u4E2D\u6838\u5BF9\u6C47\u603B\u65E5\u671F\u548C\u8986\u76D6\u533A\u57DF\uFF0C\u7531\u8D1F\u8D23\u4EBA\u6267\u884C\u786E\u8BA4\u6C47\u603B\u3002",
        fields: ["\u6C47\u603B\u65E5\u671F", "\u8986\u76D6\u533A\u57DF", "\u5B8C\u6210\u7387", "\u672A\u68C0\u9879", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
        statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
        actions: ["\u786E\u8BA4\u6C47\u603B", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
        hold: null,
        actionTargets: { "\u786E\u8BA4\u6C47\u603B": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
        metrics: ["\u5DE1\u68C0\u6C47\u603B\u603B\u6570", "\u5F85\u786E\u8BA4\u6C47\u603B", "\u5DF2\u786E\u8BA4\u6C47\u603B"]
      }
    ];
    MODULE_BY_KEY = new Map(
      MODULES.map((item) => [item.key, item])
    );
  }
});

// test/reinspection.test.ts
init_local_store();
init_seed();
import test from "node:test";
import assert from "node:assert/strict";

// src/api/local-service.ts
init_modules();
init_local_store();

// src/domain/area.ts
var area_exports = {};
__export(area_exports, {
  ACTION_RULES: () => ACTION_RULES,
  ENTITY: () => ENTITY,
  FIELDS: () => FIELDS,
  MODULE: () => MODULE,
  NAME: () => NAME,
  OPERATION_TERM: () => OPERATION_TERM,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS,
  STATUS_ORDER: () => STATUS_ORDER,
  actionTarget: () => actionTarget,
  domainSnapshot: () => domainSnapshot,
  getAreaSummary: () => getAreaSummary,
  getCheckinsInArea: () => getCheckinsInArea,
  getEquipmentInArea: () => getEquipmentInArea,
  validate: () => validate
});
init_local_store();
var MODULE = "area";
var ENTITY = "\u5DE1\u68C0\u533A\u57DF";
var NAME = "\u5DE1\u68C0\u533A\u57DF";
var OPERATION_TERM = "\u786E\u8BA4\u533A\u57DF";
var FIELDS = ["\u533A\u57DF\u7F16\u53F7", "\u533A\u57DF\u540D\u79F0", "\u6240\u5C5E\u5382\u533A", "\u5DE1\u68C0\u5468\u671F\u65E5", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS = ["\u533A\u57DF\u7F16\u53F7", "\u533A\u57DF\u540D\u79F0", "\u6240\u5C5E\u5382\u533A"];
var STATUS_ORDER = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES = { "\u786E\u8BA4\u533A\u57DF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate(values) {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim());
}
function actionTarget(action) {
  return ACTION_RULES[action];
}
function domainSnapshot(rows) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getEquipmentInArea(areaId) {
  const areas = await listRows("area");
  const area = areas.find((r) => Number(r.id) === areaId);
  if (!area) return [];
  const areaName = String(area["\u533A\u57DF\u540D\u79F0"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.filter((e) => String(e["\u6240\u5C5E\u533A\u57DF"] ?? "").includes(areaName.slice(0, 2)));
}
async function getCheckinsInArea(areaId) {
  const areas = await listRows("area");
  const area = areas.find((r) => Number(r.id) === areaId);
  if (!area) return [];
  const areaCode = String(area["\u533A\u57DF\u7F16\u53F7"] ?? "");
  const checkins = await listRows("checkin");
  return checkins.filter((c) => String(c["\u7B7E\u5230\u4F4D\u70B9"] ?? "").includes(areaCode.slice(-4)));
}
async function getAreaSummary(areaId) {
  const areas = await listRows("area");
  const area = areas.find((r) => Number(r.id) === areaId) ?? null;
  const equip = await getEquipmentInArea(areaId);
  const checkins = await getCheckinsInArea(areaId);
  const defects = await listRows("defect");
  const areaCode = area ? String(area["\u533A\u57DF\u7F16\u53F7"] ?? "") : "";
  const areaDefects = defects.filter((d) => String(d["\u7F3A\u9677\u90E8\u4F4D"] ?? "").includes(areaCode.slice(-4)));
  return { area, equipmentCount: equip.length, checkinCount: checkins.length, defectCount: areaDefects.length };
}

// src/domain/route.ts
var route_exports = {};
__export(route_exports, {
  ACTION_RULES: () => ACTION_RULES2,
  ENTITY: () => ENTITY2,
  FIELDS: () => FIELDS2,
  MODULE: () => MODULE2,
  NAME: () => NAME2,
  OPERATION_TERM: () => OPERATION_TERM2,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS2,
  STATUS_ORDER: () => STATUS_ORDER2,
  actionTarget: () => actionTarget2,
  domainSnapshot: () => domainSnapshot2,
  getRouteCheckpoints: () => getRouteCheckpoints,
  getRouteEquipment: () => getRouteEquipment,
  getRouteProgressDetail: () => getRouteProgressDetail,
  validate: () => validate2
});
init_local_store();
var MODULE2 = "route";
var ENTITY2 = "\u5DE1\u68C0\u8DEF\u7EBF";
var NAME2 = "\u5DE1\u68C0\u8DEF\u7EBF";
var OPERATION_TERM2 = "\u786E\u8BA4\u8DEF\u7EBF";
var FIELDS2 = ["\u8DEF\u7EBF\u540D\u79F0", "\u8D77\u59CB\u70B9\u4F4D", "\u7EC8\u70B9\u70B9\u4F4D", "\u9884\u8BA1\u8017\u65F6", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS2 = ["\u8DEF\u7EBF\u540D\u79F0", "\u8D77\u59CB\u70B9\u4F4D", "\u7EC8\u70B9\u70B9\u4F4D"];
var STATUS_ORDER2 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES2 = { "\u786E\u8BA4\u8DEF\u7EBF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate2(values) {
  return REQUIRED_FIELDS2.filter((field) => !values[field]?.trim());
}
function actionTarget2(action) {
  return ACTION_RULES2[action];
}
function domainSnapshot2(rows) {
  return {
    module: MODULE2,
    entity: ENTITY2,
    artifact: `${ENTITY2}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER2.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getRouteCheckpoints(routeId) {
  const routes = await listRows("route");
  const checkins = await listRows("checkin");
  const route = routes.find((r) => Number(r.id) === routeId);
  if (!route) return { route: null, checkpoints: [] };
  const routeName = String(route["\u8DEF\u7EBF\u540D\u79F0"] ?? "");
  return { route, checkpoints: checkins.filter((c) => String(c["\u7B7E\u5230\u4F4D\u70B9"] ?? "").includes(routeName.slice(0, 2))) };
}
async function getRouteEquipment(routeId) {
  const routes = await listRows("route");
  const route = routes.find((r) => Number(r.id) === routeId);
  if (!route) return [];
  const startPoint = String(route["\u8D77\u59CB\u70B9\u4F4D"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.filter((e) => String(e["\u6240\u5C5E\u533A\u57DF"] ?? "").includes(startPoint.slice(0, 2)));
}
async function getRouteProgressDetail(routeId) {
  const { checkpoints } = await getRouteCheckpoints(routeId);
  const total = Math.max(checkpoints.length, 1);
  const completed = checkpoints.filter((c) => c.status === "\u5DF2\u786E\u8BA4").length;
  return { total, completed, percent: Math.round(completed / total * 100) };
}

// src/domain/equipment.ts
var equipment_exports = {};
__export(equipment_exports, {
  ACTION_RULES: () => ACTION_RULES3,
  ENTITY: () => ENTITY3,
  FIELDS: () => FIELDS3,
  MODULE: () => MODULE3,
  NAME: () => NAME3,
  OPERATION_TERM: () => OPERATION_TERM3,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS3,
  STATUS_ORDER: () => STATUS_ORDER3,
  actionTarget: () => actionTarget3,
  domainSnapshot: () => domainSnapshot3,
  getEquipmentDefects: () => getEquipmentDefects,
  getEquipmentMaintenanceHistory: () => getEquipmentMaintenanceHistory,
  getEquipmentReadings: () => getEquipmentReadings,
  getEquipmentSpares: () => getEquipmentSpares,
  validate: () => validate3
});
init_local_store();
var MODULE3 = "equipment";
var ENTITY3 = "\u8BBE\u5907";
var NAME3 = "\u8BBE\u5907\u6E05\u518C";
var OPERATION_TERM3 = "\u786E\u8BA4\u8BBE\u5907";
var FIELDS3 = ["\u8BBE\u5907\u7F16\u53F7", "\u8BBE\u5907\u540D\u79F0", "\u578B\u53F7\u89C4\u683C", "\u6240\u5C5E\u533A\u57DF", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS3 = ["\u8BBE\u5907\u7F16\u53F7", "\u8BBE\u5907\u540D\u79F0", "\u578B\u53F7\u89C4\u683C"];
var STATUS_ORDER3 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES3 = { "\u786E\u8BA4\u8BBE\u5907": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate3(values) {
  return REQUIRED_FIELDS3.filter((field) => !values[field]?.trim());
}
function actionTarget3(action) {
  return ACTION_RULES3[action];
}
function domainSnapshot3(rows) {
  return {
    module: MODULE3,
    entity: ENTITY3,
    artifact: `${ENTITY3}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER3.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getEquipmentReadings(equipmentId) {
  const equipments = await listRows("equipment");
  const equipment = equipments.find((r) => Number(r.id) === equipmentId);
  if (!equipment) return [];
  const equipCode = String(equipment["\u8BBE\u5907\u7F16\u53F7"] ?? "");
  const readings = await listRows("reading");
  return readings.filter((r) => String(r["\u4EEA\u8868\u7F16\u53F7"] ?? "").startsWith(equipCode.slice(0, 4)));
}
async function getEquipmentDefects(equipmentId) {
  const equipments = await listRows("equipment");
  const equipment = equipments.find((r) => Number(r.id) === equipmentId);
  if (!equipment) return [];
  const equipName = String(equipment["\u8BBE\u5907\u540D\u79F0"] ?? "");
  const defects = await listRows("defect");
  return defects.filter((d) => String(d["\u7F3A\u9677\u90E8\u4F4D"] ?? "").includes(equipName.slice(0, 2)));
}
async function getEquipmentSpares(equipmentId) {
  const equipments = await listRows("equipment");
  const equipment = equipments.find((r) => Number(r.id) === equipmentId);
  if (!equipment) return [];
  const equipCode = String(equipment["\u8BBE\u5907\u7F16\u53F7"] ?? "");
  const spares = await listRows("spare");
  return spares.filter((s) => String(s["\u9644\u6CE8"] ?? "").includes(equipCode));
}
async function getEquipmentMaintenanceHistory(equipmentId) {
  const readings = await getEquipmentReadings(equipmentId);
  const defects = await getEquipmentDefects(equipmentId);
  const lubrications = await listRows("lubrication");
  const cleans = await listRows("clean");
  return { readings: readings.length, defects: defects.length, lubrications: lubrications.length, cleans: cleans.length };
}

// src/domain/checkin.ts
var checkin_exports = {};
__export(checkin_exports, {
  ACTION_RULES: () => ACTION_RULES4,
  ENTITY: () => ENTITY4,
  FIELDS: () => FIELDS4,
  MODULE: () => MODULE4,
  NAME: () => NAME4,
  OPERATION_TERM: () => OPERATION_TERM4,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS4,
  STATUS_ORDER: () => STATUS_ORDER4,
  actionTarget: () => actionTarget4,
  domainSnapshot: () => domainSnapshot4,
  getCheckinRoute: () => getCheckinRoute,
  getCheckinStats: () => getCheckinStats,
  getRecentCheckins: () => getRecentCheckins,
  validate: () => validate4
});
init_local_store();
var MODULE4 = "checkin";
var ENTITY4 = "\u7B7E\u5230\u8BB0\u5F55";
var NAME4 = "\u7B7E\u5230\u8BB0\u5F55";
var OPERATION_TERM4 = "\u767B\u8BB0\u7B7E\u5230";
var FIELDS4 = ["\u7B7E\u5230\u65F6\u95F4", "\u7B7E\u5230\u4F4D\u70B9", "\u5DE1\u68C0\u4EBA\u5458", "\u8BBE\u5907\u7F16\u53F7", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS4 = ["\u7B7E\u5230\u65F6\u95F4", "\u7B7E\u5230\u4F4D\u70B9", "\u5DE1\u68C0\u4EBA\u5458"];
var STATUS_ORDER4 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES4 = { "\u767B\u8BB0\u7B7E\u5230": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate4(values) {
  return REQUIRED_FIELDS4.filter((field) => !values[field]?.trim());
}
function actionTarget4(action) {
  return ACTION_RULES4[action];
}
function domainSnapshot4(rows) {
  return {
    module: MODULE4,
    entity: ENTITY4,
    artifact: `${ENTITY4}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER4.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getCheckinRoute(checkinId) {
  const checkins = await listRows("checkin");
  const checkin = checkins.find((r) => Number(r.id) === checkinId);
  if (!checkin) return null;
  const location = String(checkin["\u7B7E\u5230\u4F4D\u70B9"] ?? "");
  const routes = await listRows("route");
  return routes.find((r) => {
    const start = String(r["\u8D77\u59CB\u70B9\u4F4D"] ?? "");
    const end = String(r["\u7EC8\u70B9\u70B9\u4F4D"] ?? "");
    return location.includes(start.slice(0, 2)) || location.includes(end.slice(0, 2));
  }) ?? null;
}
async function getCheckinStats() {
  const checkins = await listRows("checkin");
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const todayCheckins = checkins.filter((c) => String(c["\u7B7E\u5230\u65F6\u95F4"] ?? "").startsWith(today));
  const byRoute = {};
  for (const c of checkins) {
    const location = String(c["\u7B7E\u5230\u4F4D\u70B9"] ?? "").slice(0, 3) || "\u672A\u77E5";
    byRoute[location] = (byRoute[location] || 0) + 1;
  }
  return { total: checkins.length, today: todayCheckins.length, pending: checkins.filter((c) => c.pending).length, byRoute };
}
async function getRecentCheckins(limit = 10) {
  const checkins = await listRows("checkin");
  return checkins.sort((a, b) => String(b["\u7B7E\u5230\u65F6\u95F4"] ?? "").localeCompare(String(a["\u7B7E\u5230\u65F6\u95F4"] ?? ""))).slice(0, limit);
}

// src/domain/reading.ts
var reading_exports = {};
__export(reading_exports, {
  ACTION_RULES: () => ACTION_RULES5,
  ENTITY: () => ENTITY5,
  FIELDS: () => FIELDS5,
  MODULE: () => MODULE5,
  NAME: () => NAME5,
  OPERATION_TERM: () => OPERATION_TERM5,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS5,
  STATUS_ORDER: () => STATUS_ORDER5,
  actionTarget: () => actionTarget5,
  detectReadingAnomaly: () => detectReadingAnomaly,
  domainSnapshot: () => domainSnapshot5,
  getReadingEquipment: () => getReadingEquipment,
  getReadingsByMeterCode: () => getReadingsByMeterCode,
  getRecentReadings: () => getRecentReadings,
  validate: () => validate5
});
init_local_store();
var MODULE5 = "reading";
var ENTITY5 = "\u8BFB\u6570\u8BB0\u5F55";
var NAME5 = "\u8BFB\u6570\u6284\u8868";
var OPERATION_TERM5 = "\u8BB0\u5F55\u8BFB\u6570";
var FIELDS5 = ["\u6284\u8868\u65F6\u95F4", "\u4EEA\u8868\u7F16\u53F7", "\u5F53\u524D\u8BFB\u6570", "\u8BA1\u91CF\u5355\u4F4D", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS5 = ["\u6284\u8868\u65F6\u95F4", "\u4EEA\u8868\u7F16\u53F7", "\u5F53\u524D\u8BFB\u6570"];
var STATUS_ORDER5 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES5 = { "\u8BB0\u5F55\u8BFB\u6570": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate5(values) {
  return REQUIRED_FIELDS5.filter((field) => !values[field]?.trim());
}
function actionTarget5(action) {
  return ACTION_RULES5[action];
}
function domainSnapshot5(rows) {
  return {
    module: MODULE5,
    entity: ENTITY5,
    artifact: `${ENTITY5}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER5.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getReadingEquipment(readingId) {
  const readings = await listRows("reading");
  const reading = readings.find((r) => Number(r.id) === readingId);
  if (!reading) return null;
  const meterCode = String(reading["\u4EEA\u8868\u7F16\u53F7"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u8BBE\u5907\u7F16\u53F7"] ?? "").startsWith(meterCode.slice(0, 4))) ?? null;
}
async function getReadingsByMeterCode(meterCode) {
  const readings = await listRows("reading");
  return readings.filter((r) => String(r["\u4EEA\u8868\u7F16\u53F7"] ?? "").includes(meterCode)).sort((a, b) => String(b["\u6284\u8868\u65F6\u95F4"] ?? "").localeCompare(String(a["\u6284\u8868\u65F6\u95F4"] ?? "")));
}
async function getRecentReadings(limit = 20) {
  const readings = await listRows("reading");
  return readings.sort((a, b) => String(b["\u6284\u8868\u65F6\u95F4"] ?? "").localeCompare(String(a["\u6284\u8868\u65F6\u95F4"] ?? ""))).slice(0, limit);
}
async function detectReadingAnomaly(readingId) {
  const readings = await listRows("reading");
  const reading = readings.find((r) => Number(r.id) === readingId);
  if (!reading) return { anomalous: false, value: 0, threshold: 0, level: "\u6B63\u5E38" };
  const value = parseFloat(String(reading["\u5F53\u524D\u8BFB\u6570"] ?? "0"));
  const thresholds = { READ: 80, HIGR: 90, PRER: 100 };
  const prefix = String(reading["\u4EEA\u8868\u7F16\u53F7"] ?? "").slice(0, 4);
  const threshold = thresholds[prefix] || 80;
  if (value > threshold * 1.5) return { anomalous: true, value, threshold, level: "\u4E25\u91CD" };
  if (value > threshold) return { anomalous: true, value, threshold, level: "\u4E00\u822C" };
  return { anomalous: false, value, threshold, level: "\u6B63\u5E38" };
}

// src/domain/defect.ts
var defect_exports = {};
__export(defect_exports, {
  ACTION_RULES: () => ACTION_RULES6,
  ENTITY: () => ENTITY6,
  FIELDS: () => FIELDS6,
  MODULE: () => MODULE6,
  NAME: () => NAME6,
  OPERATION_TERM: () => OPERATION_TERM6,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS6,
  STATUS_ORDER: () => STATUS_ORDER6,
  actionTarget: () => actionTarget6,
  domainSnapshot: () => domainSnapshot6,
  getDefectEquipment: () => getDefectEquipment,
  getDefectPhotos: () => getDefectPhotos,
  getDefectSeverityStats: () => getDefectSeverityStats,
  isDefectReopenable: () => isDefectReopenable,
  validate: () => validate6
});
init_local_store();
var MODULE6 = "defect";
var ENTITY6 = "\u7F3A\u9677\u8BB0\u5F55";
var NAME6 = "\u7F3A\u9677\u767B\u8BB0";
var OPERATION_TERM6 = "\u767B\u8BB0\u7F3A\u9677";
var FIELDS6 = ["\u53D1\u73B0\u65F6\u95F4", "\u7F3A\u9677\u90E8\u4F4D", "\u4E25\u91CD\u7B49\u7EA7", "\u7F16\u53F7\u7167\u7247", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS6 = ["\u53D1\u73B0\u65F6\u95F4", "\u7F3A\u9677\u90E8\u4F4D", "\u4E25\u91CD\u7B49\u7EA7"];
var STATUS_ORDER6 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES6 = { "\u767B\u8BB0\u7F3A\u9677": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate6(values) {
  return REQUIRED_FIELDS6.filter((field) => !values[field]?.trim());
}
function actionTarget6(action) {
  return ACTION_RULES6[action];
}
function domainSnapshot6(rows) {
  return {
    module: MODULE6,
    entity: ENTITY6,
    artifact: `${ENTITY6}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER6.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getDefectPhotos(defectId) {
  const defects = await listRows("defect");
  const defect = defects.find((r) => Number(r.id) === defectId);
  if (!defect) return [];
  const defectCode = String(defect["\u767B\u8BB0\u7F16\u53F7"] ?? "");
  const photos = await listRows("photo");
  return photos.filter((p) => String(p["\u7F16\u53F7\u7167\u7247"] ?? "").includes(defectCode));
}
async function getDefectEquipment(defectId) {
  const defects = await listRows("defect");
  const defect = defects.find((r) => Number(r.id) === defectId);
  if (!defect) return null;
  const location = String(defect["\u7F3A\u9677\u90E8\u4F4D"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u8BBE\u5907\u540D\u79F0"] ?? "").includes(location.slice(0, 2))) ?? null;
}
async function getDefectSeverityStats() {
  const defects = await listRows("defect");
  return {
    total: defects.length,
    serious: defects.filter((d) => String(d["\u4E25\u91CD\u7B49\u7EA7"] ?? "").includes("\u4E25\u91CD")).length,
    general: defects.filter((d) => String(d["\u4E25\u91CD\u7B49\u7EA7"] ?? "").includes("\u4E00\u822C")).length,
    pending: defects.filter((d) => d.pending).length
  };
}
function isDefectReopenable(defect) {
  return !!defect && defect.status === "\u5DF2\u786E\u8BA4";
}

// src/domain/photo.ts
var photo_exports = {};
__export(photo_exports, {
  ACTION_RULES: () => ACTION_RULES7,
  ENTITY: () => ENTITY7,
  FIELDS: () => FIELDS7,
  MODULE: () => MODULE7,
  NAME: () => NAME7,
  OPERATION_TERM: () => OPERATION_TERM7,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS7,
  STATUS_ORDER: () => STATUS_ORDER7,
  actionTarget: () => actionTarget7,
  batchLinkPhotosToDefect: () => batchLinkPhotosToDefect,
  domainSnapshot: () => domainSnapshot7,
  getPhotoDefect: () => getPhotoDefect,
  getPhotosByArea: () => getPhotosByArea,
  validate: () => validate7
});
init_local_store();
var MODULE7 = "photo";
var ENTITY7 = "\u7167\u7247\u7D22\u5F15";
var NAME7 = "\u73B0\u573A\u62CD\u7167";
var OPERATION_TERM7 = "\u786E\u8BA4\u7167\u7247";
var FIELDS7 = ["\u62CD\u6444\u65F6\u95F4", "\u62CD\u6444\u5BF9\u8C61", "\u6240\u5728\u533A\u57DF", "\u7F16\u53F7\u7167\u7247", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS7 = ["\u62CD\u6444\u65F6\u95F4", "\u62CD\u6444\u5BF9\u8C61", "\u6240\u5728\u533A\u57DF"];
var STATUS_ORDER7 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES7 = { "\u786E\u8BA4\u7167\u7247": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate7(values) {
  return REQUIRED_FIELDS7.filter((field) => !values[field]?.trim());
}
function actionTarget7(action) {
  return ACTION_RULES7[action];
}
function domainSnapshot7(rows) {
  return {
    module: MODULE7,
    entity: ENTITY7,
    artifact: `${ENTITY7}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER7.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getPhotoDefect(photoId) {
  const photos = await listRows("photo");
  const photo = photos.find((r) => Number(r.id) === photoId);
  if (!photo) return null;
  const photoRef = String(photo["\u7F16\u53F7\u7167\u7247"] ?? "");
  if (!photoRef || photoRef.startsWith("PHOT")) return null;
  const defects = await listRows("defect");
  return defects.find((d) => String(d["\u767B\u8BB0\u7F16\u53F7"] ?? "") === photoRef) ?? null;
}
async function getPhotosByArea(areaName) {
  const photos = await listRows("photo");
  return photos.filter((p) => String(p["\u6240\u5728\u533A\u57DF"] ?? "").includes(areaName.slice(0, 2)));
}
async function batchLinkPhotosToDefect(photoIds, defectId) {
  const defects = await listRows("defect");
  const defect = defects.find((r) => Number(r.id) === defectId);
  if (!defect) return 0;
  const defectCode = String(defect["\u767B\u8BB0\u7F16\u53F7"] ?? "");
  const photos = await listRows("photo");
  let linkedCount = 0;
  for (const photoId of photoIds) {
    const idx = photos.findIndex((r) => Number(r.id) === photoId);
    if (idx >= 0) {
      photos[idx] = { ...photos[idx], ["\u7F16\u53F7\u7167\u7247"]: defectCode, ["\u9644\u6CE8"]: `\u5DF2\u5173\u8054\u7F3A\u9677:${defectCode}` };
      linkedCount++;
    }
  }
  if (linkedCount > 0) {
    const { saveRows: saveRows3 } = await Promise.resolve().then(() => (init_local_store(), local_store_exports));
    await saveRows3("photo", photos);
  }
  return linkedCount;
}

// src/domain/temp.ts
var temp_exports = {};
__export(temp_exports, {
  ACTION_RULES: () => ACTION_RULES8,
  ENTITY: () => ENTITY8,
  FIELDS: () => FIELDS8,
  MODULE: () => MODULE8,
  NAME: () => NAME8,
  OPERATION_TERM: () => OPERATION_TERM8,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS8,
  STATUS_ORDER: () => STATUS_ORDER8,
  actionTarget: () => actionTarget8,
  checkTempThreshold: () => checkTempThreshold,
  domainSnapshot: () => domainSnapshot8,
  getTempEquipment: () => getTempEquipment,
  getTempHistory: () => getTempHistory,
  validate: () => validate8
});
init_local_store();
var MODULE8 = "temp";
var ENTITY8 = "\u6E29\u5EA6\u8BB0\u5F55";
var NAME8 = "\u6E29\u5EA6\u8BB0\u5F55";
var OPERATION_TERM8 = "\u8BB0\u5F55\u6E29\u5EA6";
var FIELDS8 = ["\u6D4B\u91CF\u65F6\u95F4", "\u6D4B\u70B9\u4F4D\u7F6E", "\u6E29\u5EA6\u6570\u503C", "\u62A5\u8B66\u9608\u503C", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS8 = ["\u6D4B\u91CF\u65F6\u95F4", "\u6D4B\u70B9\u4F4D\u7F6E", "\u6E29\u5EA6\u6570\u503C"];
var STATUS_ORDER8 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES8 = { "\u8BB0\u5F55\u6E29\u5EA6": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate8(values) {
  return REQUIRED_FIELDS8.filter((field) => !values[field]?.trim());
}
function actionTarget8(action) {
  return ACTION_RULES8[action];
}
function domainSnapshot8(rows) {
  return {
    module: MODULE8,
    entity: ENTITY8,
    artifact: `${ENTITY8}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER8.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getTempEquipment(tempId) {
  const temps = await listRows("temp");
  const temp = temps.find((r) => Number(r.id) === tempId);
  if (!temp) return null;
  const location = String(temp["\u6D4B\u70B9\u4F4D\u7F6E"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u6240\u5C5E\u533A\u57DF"] ?? "").includes(location.slice(0, 2))) ?? null;
}
async function checkTempThreshold(tempId) {
  const temps = await listRows("temp");
  const temp = temps.find((r) => Number(r.id) === tempId);
  if (!temp) return { exceeded: false, value: 0, threshold: 0 };
  const value = parseFloat(String(temp["\u6E29\u5EA6\u6570\u503C"] ?? "0"));
  const threshold = parseFloat(String(temp["\u62A5\u8B66\u9608\u503C"] ?? "80"));
  return { exceeded: value > threshold, value, threshold };
}
async function getTempHistory(limit = 10) {
  const temps = await listRows("temp");
  return temps.sort((a, b) => String(b["\u6D4B\u91CF\u65F6\u95F4"] ?? "").localeCompare(String(a["\u6D4B\u91CF\u65F6\u95F4"] ?? ""))).slice(0, limit);
}

// src/domain/vibration.ts
var vibration_exports = {};
__export(vibration_exports, {
  ACTION_RULES: () => ACTION_RULES9,
  ENTITY: () => ENTITY9,
  FIELDS: () => FIELDS9,
  MODULE: () => MODULE9,
  NAME: () => NAME9,
  OPERATION_TERM: () => OPERATION_TERM9,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS9,
  STATUS_ORDER: () => STATUS_ORDER9,
  actionTarget: () => actionTarget9,
  checkVibrationThreshold: () => checkVibrationThreshold,
  domainSnapshot: () => domainSnapshot9,
  getVibrationEquipment: () => getVibrationEquipment,
  getVibrationHistory: () => getVibrationHistory,
  validate: () => validate9
});
init_local_store();
var MODULE9 = "vibration";
var ENTITY9 = "\u632F\u52A8\u68C0\u6D4B";
var NAME9 = "\u632F\u52A8\u68C0\u6D4B";
var OPERATION_TERM9 = "\u8BB0\u5F55\u632F\u52A8";
var FIELDS9 = ["\u68C0\u6D4B\u65F6\u95F4", "\u6D4B\u70B9\u7F16\u53F7", "\u632F\u52A8\u503C", "\u8F6C\u901F\u6863", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS9 = ["\u68C0\u6D4B\u65F6\u95F4", "\u6D4B\u70B9\u7F16\u53F7", "\u632F\u52A8\u503C"];
var STATUS_ORDER9 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES9 = { "\u8BB0\u5F55\u632F\u52A8": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate9(values) {
  return REQUIRED_FIELDS9.filter((field) => !values[field]?.trim());
}
function actionTarget9(action) {
  return ACTION_RULES9[action];
}
function domainSnapshot9(rows) {
  return {
    module: MODULE9,
    entity: ENTITY9,
    artifact: `${ENTITY9}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER9.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getVibrationEquipment(vibId) {
  const vibs = await listRows("vibration");
  const vib = vibs.find((r) => Number(r.id) === vibId);
  if (!vib) return null;
  const pointCode = String(vib["\u6D4B\u70B9\u7F16\u53F7"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u8BBE\u5907\u7F16\u53F7"] ?? "").startsWith(pointCode.slice(0, 4))) ?? null;
}
async function checkVibrationThreshold(vibId) {
  const vibs = await listRows("vibration");
  const vib = vibs.find((r) => Number(r.id) === vibId);
  if (!vib) return { danger: false, value: 0, level: "\u6B63\u5E38" };
  const value = parseFloat(String(vib["\u632F\u52A8\u503C"] ?? "0"));
  if (value > 10) return { danger: true, value, level: "\u4E25\u91CD" };
  if (value > 7) return { danger: true, value, level: "\u6CE8\u610F" };
  return { danger: false, value, level: "\u6B63\u5E38" };
}
async function getVibrationHistory(limit = 10) {
  const vibs = await listRows("vibration");
  return vibs.sort((a, b) => String(b["\u68C0\u6D4B\u65F6\u95F4"] ?? "").localeCompare(String(a["\u68C0\u6D4B\u65F6\u95F4"] ?? ""))).slice(0, limit);
}

// src/domain/lubrication.ts
var lubrication_exports = {};
__export(lubrication_exports, {
  ACTION_RULES: () => ACTION_RULES10,
  ENTITY: () => ENTITY10,
  FIELDS: () => FIELDS10,
  MODULE: () => MODULE10,
  NAME: () => NAME10,
  OPERATION_TERM: () => OPERATION_TERM10,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS10,
  STATUS_ORDER: () => STATUS_ORDER10,
  actionTarget: () => actionTarget10,
  domainSnapshot: () => domainSnapshot10,
  getLubeEquipment: () => getLubeEquipment,
  getLubeHistory: () => getLubeHistory,
  getLubeSchedule: () => getLubeSchedule,
  validate: () => validate10
});
init_local_store();
var MODULE10 = "lubrication";
var ENTITY10 = "\u6DA6\u6ED1\u8BB0\u5F55";
var NAME10 = "\u6DA6\u6ED1\u8BB0\u5F55";
var OPERATION_TERM10 = "\u786E\u8BA4\u6DA6\u6ED1";
var FIELDS10 = ["\u6DA6\u6ED1\u65F6\u95F4", "\u6DA6\u6ED1\u70B9\u53F7", "\u6CB9\u8102\u578B\u53F7", "\u52A0\u6CE8\u91CF\u514B", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS10 = ["\u6DA6\u6ED1\u65F6\u95F4", "\u6DA6\u6ED1\u70B9\u53F7", "\u6CB9\u8102\u578B\u53F7"];
var STATUS_ORDER10 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES10 = { "\u786E\u8BA4\u6DA6\u6ED1": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate10(values) {
  return REQUIRED_FIELDS10.filter((field) => !values[field]?.trim());
}
function actionTarget10(action) {
  return ACTION_RULES10[action];
}
function domainSnapshot10(rows) {
  return {
    module: MODULE10,
    entity: ENTITY10,
    artifact: `${ENTITY10}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER10.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getLubeEquipment(lubeId) {
  const lubes = await listRows("lubrication");
  const lube = lubes.find((r) => Number(r.id) === lubeId);
  if (!lube) return null;
  const pointNo = String(lube["\u6DA6\u6ED1\u70B9\u53F7"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u9644\u6CE8"] ?? "").includes(pointNo.slice(0, 3))) ?? null;
}
async function getLubeSchedule() {
  const lubes = await listRows("lubrication");
  const completed = lubes.filter((l) => l.status === "\u5DF2\u786E\u8BA4").length;
  return { total: lubes.length, completed, overdue: lubes.filter((l) => l.pending && String(l["\u6DA6\u6ED1\u65F6\u95F4"] ?? "") < (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).length };
}
async function getLubeHistory(limit = 10) {
  const lubes = await listRows("lubrication");
  return lubes.sort((a, b) => String(b["\u6DA6\u6ED1\u65F6\u95F4"] ?? "").localeCompare(String(a["\u6DA6\u6ED1\u65F6\u95F4"] ?? ""))).slice(0, limit);
}

// src/domain/clean.ts
var clean_exports = {};
__export(clean_exports, {
  ACTION_RULES: () => ACTION_RULES11,
  ENTITY: () => ENTITY11,
  FIELDS: () => FIELDS11,
  MODULE: () => MODULE11,
  NAME: () => NAME11,
  OPERATION_TERM: () => OPERATION_TERM11,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS11,
  STATUS_ORDER: () => STATUS_ORDER11,
  actionTarget: () => actionTarget11,
  domainSnapshot: () => domainSnapshot11,
  getCleanEquipment: () => getCleanEquipment,
  getCleanHistory: () => getCleanHistory,
  getCleanStats: () => getCleanStats,
  validate: () => validate11
});
init_local_store();
var MODULE11 = "clean";
var ENTITY11 = "\u6E05\u6D01\u8BB0\u5F55";
var NAME11 = "\u6E05\u6D01\u8BB0\u5F55";
var OPERATION_TERM11 = "\u786E\u8BA4\u6E05\u6D01";
var FIELDS11 = ["\u6E05\u6D01\u65F6\u95F4", "\u6E05\u6D01\u5BF9\u8C61", "\u6E05\u6D01\u65B9\u5F0F", "\u64CD\u4F5C\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS11 = ["\u6E05\u6D01\u65F6\u95F4", "\u6E05\u6D01\u5BF9\u8C61", "\u6E05\u6D01\u65B9\u5F0F"];
var STATUS_ORDER11 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES11 = { "\u786E\u8BA4\u6E05\u6D01": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate11(values) {
  return REQUIRED_FIELDS11.filter((field) => !values[field]?.trim());
}
function actionTarget11(action) {
  return ACTION_RULES11[action];
}
function domainSnapshot11(rows) {
  return {
    module: MODULE11,
    entity: ENTITY11,
    artifact: `${ENTITY11}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER11.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getCleanEquipment(cleanId) {
  const cleans = await listRows("clean");
  const clean = cleans.find((r) => Number(r.id) === cleanId);
  if (!clean) return null;
  const target = String(clean["\u6E05\u6D01\u5BF9\u8C61"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u8BBE\u5907\u540D\u79F0"] ?? "").includes(target.slice(0, 2))) ?? null;
}
async function getCleanStats() {
  const cleans = await listRows("clean");
  const byMethod = {};
  for (const c of cleans) {
    const method = String(c["\u6E05\u6D01\u65B9\u5F0F"] ?? "\u5176\u4ED6");
    byMethod[method] = (byMethod[method] || 0) + 1;
  }
  return { total: cleans.length, byMethod };
}
async function getCleanHistory(limit = 10) {
  const cleans = await listRows("clean");
  return cleans.sort((a, b) => String(b["\u6E05\u6D01\u65F6\u95F4"] ?? "").localeCompare(String(a["\u6E05\u6D01\u65F6\u95F4"] ?? ""))).slice(0, limit);
}

// src/domain/spare.ts
var spare_exports = {};
__export(spare_exports, {
  ACTION_RULES: () => ACTION_RULES12,
  ENTITY: () => ENTITY12,
  FIELDS: () => FIELDS12,
  MODULE: () => MODULE12,
  NAME: () => NAME12,
  OPERATION_TERM: () => OPERATION_TERM12,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS12,
  STATUS_ORDER: () => STATUS_ORDER12,
  actionTarget: () => actionTarget12,
  domainSnapshot: () => domainSnapshot12,
  getSpareDiscrepancy: () => getSpareDiscrepancy,
  getSpareEquipment: () => getSpareEquipment,
  getSpareHistory: () => getSpareHistory,
  validate: () => validate12
});
init_local_store();
var MODULE12 = "spare";
var ENTITY12 = "\u5907\u4EF6\u6838\u5BF9";
var NAME12 = "\u5907\u4EF6\u6838\u5BF9";
var OPERATION_TERM12 = "\u786E\u8BA4\u5907\u4EF6";
var FIELDS12 = ["\u6838\u5BF9\u65F6\u95F4", "\u5907\u4EF6\u7F16\u53F7", "\u8D26\u9762\u6570\u91CF", "\u5B9E\u7269\u6570\u91CF", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS12 = ["\u6838\u5BF9\u65F6\u95F4", "\u5907\u4EF6\u7F16\u53F7"];
var STATUS_ORDER12 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES12 = { "\u786E\u8BA4\u5907\u4EF6": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate12(values) {
  return REQUIRED_FIELDS12.filter((field) => !values[field]?.trim());
}
function actionTarget12(action) {
  return ACTION_RULES12[action];
}
function domainSnapshot12(rows) {
  return {
    module: MODULE12,
    entity: ENTITY12,
    artifact: `${ENTITY12}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER12.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getSpareEquipment(spareId) {
  const spares = await listRows("spare");
  const spare = spares.find((r) => Number(r.id) === spareId);
  if (!spare) return null;
  const note = String(spare["\u9644\u6CE8"] ?? "");
  const equipCode = note.includes("\u5173\u8054\u8BBE\u5907:") ? note.split("\u5173\u8054\u8BBE\u5907:")[1].trim() : "";
  if (!equipCode) return null;
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u8BBE\u5907\u7F16\u53F7"] ?? "") === equipCode) ?? null;
}
async function getSpareDiscrepancy() {
  const spares = await listRows("spare");
  const mismatched = spares.filter((s) => Number(s["\u8D26\u9762\u6570\u91CF"]) !== Number(s["\u5B9E\u7269\u6570\u91CF"])).map((s) => ({ id: Number(s.id), diff: Number(s["\u8D26\u9762\u6570\u91CF"]) - Number(s["\u5B9E\u7269\u6570\u91CF"]) }));
  return { total: spares.length, matched: spares.length - mismatched.length, mismatched };
}
async function getSpareHistory(limit = 10) {
  const spares = await listRows("spare");
  return spares.sort((a, b) => String(b["\u6838\u5BF9\u65F6\u95F4"] ?? "").localeCompare(String(a["\u6838\u5BF9\u65F6\u95F4"] ?? ""))).slice(0, limit);
}

// src/domain/tool.ts
var tool_exports = {};
__export(tool_exports, {
  ACTION_RULES: () => ACTION_RULES13,
  ENTITY: () => ENTITY13,
  FIELDS: () => FIELDS13,
  MODULE: () => MODULE13,
  NAME: () => NAME13,
  OPERATION_TERM: () => OPERATION_TERM13,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS13,
  STATUS_ORDER: () => STATUS_ORDER13,
  actionTarget: () => actionTarget13,
  domainSnapshot: () => domainSnapshot13,
  getOverdueTools: () => getOverdueTools,
  getToolBorrowHistory: () => getToolBorrowHistory,
  getToolStatus: () => getToolStatus,
  validate: () => validate13
});
init_local_store();
var MODULE13 = "tool";
var ENTITY13 = "\u5DE5\u5177\u501F\u8FD8";
var NAME13 = "\u5DE5\u5177\u501F\u8FD8";
var OPERATION_TERM13 = "\u786E\u8BA4\u501F\u8FD8";
var FIELDS13 = ["\u5DE5\u5177\u7F16\u53F7", "\u501F\u51FA\u65F6\u95F4", "\u501F\u51FA\u4EBA\u5458", "\u5F52\u8FD8\u65F6\u95F4", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS13 = ["\u5DE5\u5177\u7F16\u53F7", "\u501F\u51FA\u65F6\u95F4", "\u501F\u51FA\u4EBA\u5458"];
var STATUS_ORDER13 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES13 = { "\u786E\u8BA4\u501F\u8FD8": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate13(values) {
  return REQUIRED_FIELDS13.filter((field) => !values[field]?.trim());
}
function actionTarget13(action) {
  return ACTION_RULES13[action];
}
function domainSnapshot13(rows) {
  return {
    module: MODULE13,
    entity: ENTITY13,
    artifact: `${ENTITY13}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER13.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getToolStatus() {
  const tools = await listRows("tool");
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const borrowed = tools.filter((t) => t.status === "\u8349\u7A3F" || !t["\u5F52\u8FD8\u65F6\u95F4"]);
  const returned = tools.filter((t) => t.status === "\u5DF2\u786E\u8BA4");
  const overdue = tools.filter((t) => String(t["\u5F52\u8FD8\u65F6\u95F4"] ?? "") < today && t.status !== "\u5DF2\u786E\u8BA4");
  return { total: tools.length, borrowed: borrowed.length, returned: returned.length, overdue: overdue.length };
}
async function getToolBorrowHistory(toolCode) {
  const tools = await listRows("tool");
  return tools.filter((t) => String(t["\u5DE5\u5177\u7F16\u53F7"] ?? "").includes(toolCode)).sort((a, b) => String(b["\u501F\u51FA\u65F6\u95F4"] ?? "").localeCompare(String(a["\u501F\u51FA\u65F6\u95F4"] ?? "")));
}
async function getOverdueTools() {
  const tools = await listRows("tool");
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return tools.filter((t) => String(t["\u5F52\u8FD8\u65F6\u95F4"] ?? "") < today && t.status !== "\u5DF2\u786E\u8BA4");
}

// src/domain/note.ts
var note_exports = {};
__export(note_exports, {
  ACTION_RULES: () => ACTION_RULES14,
  ENTITY: () => ENTITY14,
  FIELDS: () => FIELDS14,
  MODULE: () => MODULE14,
  NAME: () => NAME14,
  OPERATION_TERM: () => OPERATION_TERM14,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS14,
  STATUS_ORDER: () => STATUS_ORDER14,
  actionTarget: () => actionTarget14,
  domainSnapshot: () => domainSnapshot14,
  linkNoteToDefect: () => linkNoteToDefect,
  linkNoteToEquipment: () => linkNoteToEquipment,
  searchNotes: () => searchNotes,
  validate: () => validate14
});
init_local_store();
var MODULE14 = "note";
var ENTITY14 = "\u968F\u624B\u7B14\u8BB0";
var NAME14 = "\u968F\u624B\u7B14\u8BB0";
var OPERATION_TERM14 = "\u4FDD\u5B58\u7B14\u8BB0";
var FIELDS14 = ["\u8BB0\u5F55\u65F6\u95F4", "\u8BB0\u5F55\u5730\u70B9", "\u7B80\u8981\u63CF\u8FF0", "\u5F85\u529E\u6807\u8BB0", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS14 = ["\u8BB0\u5F55\u65F6\u95F4", "\u8BB0\u5F55\u5730\u70B9", "\u7B80\u8981\u63CF\u8FF0"];
var STATUS_ORDER14 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES14 = { "\u4FDD\u5B58\u7B14\u8BB0": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate14(values) {
  return REQUIRED_FIELDS14.filter((field) => !values[field]?.trim());
}
function actionTarget14(action) {
  return ACTION_RULES14[action];
}
function domainSnapshot14(rows) {
  return {
    module: MODULE14,
    entity: ENTITY14,
    artifact: `${ENTITY14}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER14.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function linkNoteToDefect(noteId, defectId) {
  const notes = await listRows("note");
  const note = notes.find((r) => Number(r.id) === noteId);
  const defects = await listRows("defect");
  const defect = defects.find((r) => Number(r.id) === defectId);
  if (!note || !defect) return false;
  const defectCode = String(defect["\u767B\u8BB0\u7F16\u53F7"] ?? "");
  const idx = notes.findIndex((r) => Number(r.id) === noteId);
  notes[idx] = { ...note, ["\u5F85\u529E\u6807\u8BB0"]: "\u5DF2\u5173\u8054", ["\u9644\u6CE8"]: `\u5173\u8054\u7F3A\u9677:${defectCode}` };
  const { saveRows: saveRows3 } = await Promise.resolve().then(() => (init_local_store(), local_store_exports));
  await saveRows3("note", notes);
  return true;
}
async function linkNoteToEquipment(noteId, equipmentId) {
  const notes = await listRows("note");
  const note = notes.find((r) => Number(r.id) === noteId);
  const equipments = await listRows("equipment");
  const equipment = equipments.find((r) => Number(r.id) === equipmentId);
  if (!note || !equipment) return false;
  const equipCode = String(equipment["\u8BBE\u5907\u7F16\u53F7"] ?? "");
  const idx = notes.findIndex((r) => Number(r.id) === noteId);
  notes[idx] = { ...note, ["\u5F85\u529E\u6807\u8BB0"]: "\u5DF2\u5173\u8054", ["\u9644\u6CE8"]: `\u5173\u8054\u8BBE\u5907:${equipCode}` };
  const { saveRows: saveRows3 } = await Promise.resolve().then(() => (init_local_store(), local_store_exports));
  await saveRows3("note", notes);
  return true;
}
async function searchNotes(keyword) {
  const notes = await listRows("note");
  return notes.filter((n) => JSON.stringify(n).includes(keyword));
}

// src/domain/draft.ts
var draft_exports = {};
__export(draft_exports, {
  ACTION_RULES: () => ACTION_RULES15,
  ENTITY: () => ENTITY15,
  FIELDS: () => FIELDS15,
  MODULE: () => MODULE15,
  NAME: () => NAME15,
  OPERATION_TERM: () => OPERATION_TERM15,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS15,
  STATUS_ORDER: () => STATUS_ORDER15,
  actionTarget: () => actionTarget15,
  domainSnapshot: () => domainSnapshot15,
  getDraftTargetModule: () => getDraftTargetModule,
  getPendingDrafts: () => getPendingDrafts,
  syncDraftToTarget: () => syncDraftToTarget,
  validate: () => validate15
});
init_local_store();
var MODULE15 = "draft";
var ENTITY15 = "\u79BB\u7EBF\u8349\u7A3F";
var NAME15 = "\u79BB\u7EBF\u8349\u7A3F";
var OPERATION_TERM15 = "\u786E\u8BA4\u8349\u7A3F";
var FIELDS15 = ["\u8349\u7A3F\u6807\u9898", "\u521B\u5EFA\u65F6\u95F4", "\u5173\u8054\u533A\u57DF", "\u540C\u6B65\u72B6\u6001", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS15 = ["\u8349\u7A3F\u6807\u9898", "\u521B\u5EFA\u65F6\u95F4"];
var STATUS_ORDER15 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES15 = { "\u786E\u8BA4\u8349\u7A3F": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate15(values) {
  return REQUIRED_FIELDS15.filter((field) => !values[field]?.trim());
}
function actionTarget15(action) {
  return ACTION_RULES15[action];
}
function domainSnapshot15(rows) {
  return {
    module: MODULE15,
    entity: ENTITY15,
    artifact: `${ENTITY15}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER15.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getDraftTargetModule(draftId) {
  const drafts = await listRows("draft");
  const draft = drafts.find((r) => Number(r.id) === draftId);
  if (!draft) return null;
  const area = String(draft["\u5173\u8054\u533A\u57DF"] ?? "");
  const { MODULE_BY_KEY: MODULE_BY_KEY2 } = await Promise.resolve().then(() => (init_modules(), modules_exports));
  for (const [key, meta] of MODULE_BY_KEY2) {
    if (key === "draft" || key === "bundle") continue;
    if (area.includes(meta.name.slice(0, 2)) || meta.name.includes(area.slice(0, 2))) {
      return { moduleKey: key, moduleName: meta.name };
    }
  }
  return null;
}
async function getPendingDrafts() {
  const drafts = await listRows("draft");
  return drafts.filter((d) => String(d["\u540C\u6B65\u72B6\u6001"] ?? "").includes("\u5F85\u540C\u6B65") || d.pending);
}
async function syncDraftToTarget(draftId, targetKey) {
  const drafts = await listRows("draft");
  const draft = drafts.find((r) => Number(r.id) === draftId);
  if (!draft) return false;
  const dIdx = drafts.findIndex((r) => Number(r.id) === draftId);
  drafts[dIdx] = { ...draft, ["\u540C\u6B65\u72B6\u6001"]: "\u5DF2\u540C\u6B65", pending: false, status: "\u5DF2\u786E\u8BA4" };
  const { saveRows: saveRows3 } = await Promise.resolve().then(() => (init_local_store(), local_store_exports));
  await saveRows3("draft", drafts);
  return true;
}

// src/domain/review.ts
var review_exports = {};
__export(review_exports, {
  ACTION_RULES: () => ACTION_RULES16,
  ENTITY: () => ENTITY16,
  FIELDS: () => FIELDS16,
  MODULE: () => MODULE16,
  NAME: () => NAME16,
  OPERATION_TERM: () => OPERATION_TERM16,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS16,
  STATUS_ORDER: () => STATUS_ORDER16,
  actionTarget: () => actionTarget16,
  batchReview: () => batchReview,
  domainSnapshot: () => domainSnapshot16,
  getReviewModule: () => getReviewModule,
  getReviewStatus: () => getReviewStatus,
  validate: () => validate16
});
init_local_store();
var MODULE16 = "review";
var ENTITY16 = "\u65E5\u5FD7\u590D\u6838";
var NAME16 = "\u65E5\u5FD7\u590D\u6838";
var OPERATION_TERM16 = "\u63D0\u4EA4\u590D\u6838";
var FIELDS16 = ["\u8BB0\u5F55\u7F16\u53F7", "\u590D\u6838\u4EBA\u5458", "\u590D\u6838\u610F\u89C1", "\u4FEE\u8BA2\u6807\u5FD7", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS16 = ["\u8BB0\u5F55\u7F16\u53F7", "\u590D\u6838\u4EBA\u5458"];
var STATUS_ORDER16 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES16 = { "\u63D0\u4EA4\u590D\u6838": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate16(values) {
  return REQUIRED_FIELDS16.filter((field) => !values[field]?.trim());
}
function actionTarget16(action) {
  return ACTION_RULES16[action];
}
function domainSnapshot16(rows) {
  return {
    module: MODULE16,
    entity: ENTITY16,
    artifact: `${ENTITY16}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER16.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getReviewModule(reviewId) {
  const reviews = await listRows("review");
  const review = reviews.find((r) => Number(r.id) === reviewId);
  if (!review) return null;
  const recordNo = String(review["\u8BB0\u5F55\u7F16\u53F7"] ?? "");
  const { MODULE_BY_KEY: MODULE_BY_KEY2 } = await Promise.resolve().then(() => (init_modules(), modules_exports));
  for (const [key, meta] of MODULE_BY_KEY2) {
    if (key === "review" || key === "bundle") continue;
    if (recordNo.startsWith(key.toUpperCase().slice(0, 4))) {
      return { moduleKey: key, moduleName: meta.name };
    }
  }
  return null;
}
async function getReviewStatus() {
  const reviews = await listRows("review");
  return {
    total: reviews.length,
    pending: reviews.filter((r) => r.pending).length,
    completed: reviews.filter((r) => r.status === "\u5DF2\u786E\u8BA4").length,
    revised: reviews.filter((r) => String(r["\u4FEE\u8BA2\u6807\u5FD7"] ?? "").includes("\u4FEE\u8BA2")).length
  };
}
async function batchReview(reviewIds) {
  const reviews = await listRows("review");
  let count = 0;
  for (const id of reviewIds) {
    const idx = reviews.findIndex((r) => Number(r.id) === id);
    if (idx >= 0 && reviews[idx].pending) {
      reviews[idx] = { ...reviews[idx], status: "\u5DF2\u786E\u8BA4", pending: false };
      count++;
    }
  }
  if (count > 0) {
    const { saveRows: saveRows3 } = await Promise.resolve().then(() => (init_local_store(), local_store_exports));
    await saveRows3("review", reviews);
  }
  return count;
}

// src/domain/report.ts
var report_exports = {};
__export(report_exports, {
  ACTION_RULES: () => ACTION_RULES17,
  ENTITY: () => ENTITY17,
  FIELDS: () => FIELDS17,
  MODULE: () => MODULE17,
  NAME: () => NAME17,
  OPERATION_TERM: () => OPERATION_TERM17,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS17,
  STATUS_ORDER: () => STATUS_ORDER17,
  actionTarget: () => actionTarget17,
  domainSnapshot: () => domainSnapshot17,
  getReportAbnormalStats: () => getReportAbnormalStats,
  getReportDetails: () => getReportDetails,
  getWeeklyTrend: () => getWeeklyTrend,
  validate: () => validate17
});
init_local_store();
var MODULE17 = "report";
var ENTITY17 = "\u5DE1\u68C0\u65E5\u62A5";
var NAME17 = "\u5DE1\u68C0\u65E5\u62A5";
var OPERATION_TERM17 = "\u63D0\u4EA4\u65E5\u62A5";
var FIELDS17 = ["\u65E5\u62A5\u65E5\u671F", "\u5DE1\u68C0\u533A\u57DF", "\u5F02\u5E38\u9879\u6570", "\u5904\u7406\u72B6\u6001", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS17 = ["\u65E5\u62A5\u65E5\u671F", "\u5DE1\u68C0\u533A\u57DF"];
var STATUS_ORDER17 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES17 = { "\u63D0\u4EA4\u65E5\u62A5": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate17(values) {
  return REQUIRED_FIELDS17.filter((field) => !values[field]?.trim());
}
function actionTarget17(action) {
  return ACTION_RULES17[action];
}
function domainSnapshot17(rows) {
  return {
    module: MODULE17,
    entity: ENTITY17,
    artifact: `${ENTITY17}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER17.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getReportDetails(reportId) {
  const reports = await listRows("report");
  const report = reports.find((r) => Number(r.id) === reportId) ?? null;
  if (!report) return { report: null, defects: 0, readings: 0, checkins: 0 };
  const dateStr = String(report["\u65E5\u62A5\u65E5\u671F"] ?? "");
  const defects = (await listRows("defect")).filter((d) => String(d["\u53D1\u73B0\u65F6\u95F4"] ?? "").startsWith(dateStr)).length;
  const readings = (await listRows("reading")).filter((r) => String(r["\u6284\u8868\u65F6\u95F4"] ?? "").startsWith(dateStr)).length;
  const checkins = (await listRows("checkin")).filter((c) => String(c["\u7B7E\u5230\u65F6\u95F4"] ?? "").startsWith(dateStr)).length;
  return { report, defects, readings, checkins };
}
async function getReportAbnormalStats() {
  const reports = await listRows("report");
  return reports.map((r) => ({ date: String(r["\u65E5\u62A5\u65E5\u671F"] ?? ""), abnormalCount: Number(r["\u5F02\u5E38\u9879\u6570"] ?? 0) })).sort((a, b) => a.date.localeCompare(b.date));
}
async function getWeeklyTrend() {
  const reports = await listRows("report");
  const trend = {};
  for (const r of reports) {
    const date = String(r["\u65E5\u62A5\u65E5\u671F"] ?? "");
    if (date) trend[date] = Number(r["\u5F02\u5E38\u9879\u6570"] ?? 0);
  }
  return trend;
}

// src/domain/handover.ts
var handover_exports = {};
__export(handover_exports, {
  ACTION_RULES: () => ACTION_RULES18,
  ENTITY: () => ENTITY18,
  FIELDS: () => FIELDS18,
  MODULE: () => MODULE18,
  NAME: () => NAME18,
  OPERATION_TERM: () => OPERATION_TERM18,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS18,
  STATUS_ORDER: () => STATUS_ORDER18,
  actionTarget: () => actionTarget18,
  domainSnapshot: () => domainSnapshot18,
  getHandoverLog: () => getHandoverLog,
  getHandoverSummary: () => getHandoverSummary,
  getHandoverUnfinished: () => getHandoverUnfinished,
  validate: () => validate18
});
init_local_store();
var MODULE18 = "handover";
var ENTITY18 = "\u73ED\u6B21\u4EA4\u63A5";
var NAME18 = "\u73ED\u6B21\u4EA4\u63A5";
var OPERATION_TERM18 = "\u786E\u8BA4\u4EA4\u63A5";
var FIELDS18 = ["\u4EA4\u51FA\u4EBA\u5458", "\u63A5\u73ED\u4EBA\u5458", "\u672A\u5B8C\u6210\u9879", "\u4EA4\u63A5\u5730\u70B9", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS18 = ["\u4EA4\u51FA\u4EBA\u5458", "\u63A5\u73ED\u4EBA\u5458"];
var STATUS_ORDER18 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES18 = { "\u786E\u8BA4\u4EA4\u63A5": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate18(values) {
  return REQUIRED_FIELDS18.filter((field) => !values[field]?.trim());
}
function actionTarget18(action) {
  return ACTION_RULES18[action];
}
function domainSnapshot18(rows) {
  return {
    module: MODULE18,
    entity: ENTITY18,
    artifact: `${ENTITY18}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER18.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getHandoverUnfinished(handoverId) {
  const handovers = await listRows("handover");
  const handover = handovers.find((r) => Number(r.id) === handoverId);
  if (!handover) return [];
  return String(handover["\u672A\u5B8C\u6210\u9879"] ?? "").split(",").filter(Boolean).map((s) => s.trim());
}
async function getHandoverSummary() {
  const handovers = await listRows("handover");
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const openItems = [];
  for (const h of handovers) {
    const items = String(h["\u672A\u5B8C\u6210\u9879"] ?? "").split(",").filter(Boolean).map((s) => s.trim());
    openItems.push(...items);
  }
  return { total: handovers.length, today: handovers.filter((h) => String(h["\u4EA4\u63A5\u5730\u70B9"] ?? "").includes(today)).length, openItems: [...new Set(openItems)] };
}
async function getHandoverLog(limit = 10) {
  const handovers = await listRows("handover");
  return handovers.slice(-limit);
}

// src/domain/alert.ts
var alert_exports = {};
__export(alert_exports, {
  ACTION_RULES: () => ACTION_RULES19,
  ENTITY: () => ENTITY19,
  FIELDS: () => FIELDS19,
  MODULE: () => MODULE19,
  NAME: () => NAME19,
  OPERATION_TERM: () => OPERATION_TERM19,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS19,
  STATUS_ORDER: () => STATUS_ORDER19,
  actionTarget: () => actionTarget19,
  domainSnapshot: () => domainSnapshot19,
  getActiveAlerts: () => getActiveAlerts,
  getAlertEquipment: () => getAlertEquipment,
  getAlertStats: () => getAlertStats,
  validate: () => validate19
});
init_local_store();
var MODULE19 = "alert";
var ENTITY19 = "\u544A\u8B66\u63A8\u9001";
var NAME19 = "\u544A\u8B66\u63A8\u9001";
var OPERATION_TERM19 = "\u786E\u8BA4\u544A\u8B66";
var FIELDS19 = ["\u544A\u8B66\u7EA7\u522B", "\u544A\u8B66\u5185\u5BB9", "\u6D89\u53CA\u8BBE\u5907", "\u63A8\u9001\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS19 = ["\u544A\u8B66\u7EA7\u522B", "\u544A\u8B66\u5185\u5BB9"];
var STATUS_ORDER19 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES19 = { "\u786E\u8BA4\u544A\u8B66": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate19(values) {
  return REQUIRED_FIELDS19.filter((field) => !values[field]?.trim());
}
function actionTarget19(action) {
  return ACTION_RULES19[action];
}
function domainSnapshot19(rows) {
  return {
    module: MODULE19,
    entity: ENTITY19,
    artifact: `${ENTITY19}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER19.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getAlertEquipment(alertId) {
  const alerts = await listRows("alert");
  const alert = alerts.find((r) => Number(r.id) === alertId);
  if (!alert) return null;
  const equipRef = String(alert["\u6D89\u53CA\u8BBE\u5907"] ?? "");
  const equipments = await listRows("equipment");
  return equipments.find((e) => String(e["\u767B\u8BB0\u7F16\u53F7"] ?? "").includes(equipRef)) ?? equipments.find((e) => String(e["\u8BBE\u5907\u7F16\u53F7"] ?? "").includes(equipRef.slice(0, 4))) ?? null;
}
async function getActiveAlerts() {
  const alerts = await listRows("alert");
  return alerts.filter((a) => a.pending || a.status !== "\u5DF2\u786E\u8BA4").sort((a, b) => {
    const order = { "\u4E25\u91CD": 0, "\u91CD\u8981": 1, "\u4E00\u822C": 2 };
    return (order[String(a["\u544A\u8B66\u7EA7\u522B"] ?? "")] ?? 9) - (order[String(b["\u544A\u8B66\u7EA7\u522B"] ?? "")] ?? 9);
  });
}
async function getAlertStats() {
  const alerts = await listRows("alert");
  return {
    total: alerts.length,
    serious: alerts.filter((a) => String(a["\u544A\u8B66\u7EA7\u522B"] ?? "").includes("\u4E25\u91CD")).length,
    major: alerts.filter((a) => String(a["\u544A\u8B66\u7EA7\u522B"] ?? "").includes("\u91CD\u8981")).length,
    minor: alerts.filter((a) => String(a["\u544A\u8B66\u7EA7\u522B"] ?? "").includes("\u4E00\u822C")).length,
    resolved: alerts.filter((a) => a.status === "\u5DF2\u786E\u8BA4").length
  };
}

// src/domain/bundle.ts
var bundle_exports = {};
__export(bundle_exports, {
  ACTION_RULES: () => ACTION_RULES20,
  ENTITY: () => ENTITY20,
  FIELDS: () => FIELDS20,
  MODULE: () => MODULE20,
  NAME: () => NAME20,
  OPERATION_TERM: () => OPERATION_TERM20,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS20,
  STATUS_ORDER: () => STATUS_ORDER20,
  actionTarget: () => actionTarget20,
  domainSnapshot: () => domainSnapshot20,
  getBundleDetails: () => getBundleDetails,
  getBundleTrend: () => getBundleTrend,
  getCrossModuleAggregation: () => getCrossModuleAggregation,
  validate: () => validate20
});
init_local_store();
var MODULE20 = "bundle";
var ENTITY20 = "\u5DE1\u68C0\u6C47\u603B";
var NAME20 = "\u5DE1\u68C0\u6C47\u603B";
var OPERATION_TERM20 = "\u786E\u8BA4\u6C47\u603B";
var FIELDS20 = ["\u6C47\u603B\u65E5\u671F", "\u8986\u76D6\u533A\u57DF", "\u5B8C\u6210\u7387", "\u672A\u68C0\u9879", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS20 = ["\u6C47\u603B\u65E5\u671F", "\u8986\u76D6\u533A\u57DF"];
var STATUS_ORDER20 = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES20 = { "\u786E\u8BA4\u6C47\u603B": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" };
function validate20(values) {
  return REQUIRED_FIELDS20.filter((field) => !values[field]?.trim());
}
function actionTarget20(action) {
  return ACTION_RULES20[action];
}
function domainSnapshot20(rows) {
  return {
    module: MODULE20,
    entity: ENTITY20,
    artifact: `${ENTITY20}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER20.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
async function getBundleDetails(bundleId) {
  const bundles = await listRows("bundle");
  const bundle = bundles.find((r) => Number(r.id) === bundleId) ?? null;
  if (!bundle) return { bundle: null, modules: [] };
  const { MODULE_BY_KEY: MODULE_BY_KEY2 } = await Promise.resolve().then(() => (init_modules(), modules_exports));
  const modules = [];
  for (const [key, meta] of MODULE_BY_KEY2) {
    if (key === "bundle") continue;
    const rows = await listRows(key);
    modules.push({ name: meta.name, created: rows.length, completed: rows.filter((r) => r.status === "\u5DF2\u786E\u8BA4").length });
  }
  return { bundle, modules };
}
async function getBundleTrend() {
  const bundles = await listRows("bundle");
  return bundles.map((b) => ({ date: String(b["\u6C47\u603B\u65E5\u671F"] ?? ""), completion: String(b["\u5B8C\u6210\u7387"] ?? "0%") })).sort((a, b) => a.date.localeCompare(b.date));
}
async function getCrossModuleAggregation(dateStr) {
  const { MODULE_BY_KEY: MODULE_BY_KEY2 } = await Promise.resolve().then(() => (init_modules(), modules_exports));
  const result = {};
  for (const [key] of MODULE_BY_KEY2) {
    if (key === "bundle") continue;
    const rows = await listRows(key);
    result[key] = rows.length;
  }
  return result;
}

// src/domain/reinspection.ts
var reinspection_exports = {};
__export(reinspection_exports, {
  ACTION_RULES: () => ACTION_RULES21,
  ENTITY: () => ENTITY21,
  FIELDS: () => FIELDS21,
  MODULE: () => MODULE21,
  NAME: () => NAME21,
  OPERATION_TERM: () => OPERATION_TERM21,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS21,
  STATUS_ORDER: () => STATUS_ORDER21,
  actionTarget: () => actionTarget21,
  appendLine: () => appendLine,
  assessEvidence: () => assessEvidence,
  currentRound: () => currentRound,
  domainSnapshot: () => domainSnapshot21,
  downtimeLedger: () => downtimeLedger,
  findOpenTicket: () => findOpenTicket,
  findTicketByPhoto: () => findTicketByPhoto,
  formatLateEvidence: () => formatLateEvidence,
  getDefectLifecycle: () => getDefectLifecycle,
  isDefectReopenable: () => isDefectReopenable2,
  isTicketClosed: () => isTicketClosed,
  isTicketCurrentRound: () => isTicketCurrentRound,
  parseLateEvidence: () => parseLateEvidence,
  splitLines: () => splitLines,
  ticketRound: () => ticketRound,
  ticketsOf: () => ticketsOf,
  validate: () => validate21
});
var MODULE21 = "reinspection";
var ENTITY21 = "\u7F3A\u9677\u590D\u68C0\u5355";
var NAME21 = "\u7F3A\u9677\u590D\u68C0";
var OPERATION_TERM21 = "\u767B\u8BB0\u590D\u68C0\u5355";
var FIELDS21 = [
  "\u5173\u8054\u7F3A\u9677",
  "\u8F6E\u6B21",
  "\u590D\u53D1\u7167\u7247",
  "\u590D\u53D1\u65F6\u95F4",
  "\u590D\u68C0\u610F\u89C1",
  "\u73B0\u573A\u786E\u8BA4\u4EBA",
  "\u73B0\u573A\u786E\u8BA4\u65F6\u95F4",
  "\u8BD5\u9A8C\u7C7B\u578B",
  "\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7",
  "\u505C\u673A\u7A97\u53E3",
  "\u505C\u673A\u5360\u7528\u6B21\u6570",
  "\u5173\u8054\u4EA4\u63A5",
  "\u590D\u68C0\u7ED3\u8BBA",
  "\u8FDF\u5230\u51ED\u636E",
  "\u73B0\u573A\u89C2\u5BDF",
  "\u767B\u8BB0\u7F16\u53F7",
  "\u8D1F\u8D23\u4EBA",
  "\u751F\u6548\u7248\u672C",
  "\u9644\u6CE8"
];
var REQUIRED_FIELDS21 = ["\u5173\u8054\u7F3A\u9677", "\u8F6E\u6B21", "\u590D\u53D1\u7167\u7247"];
var STATUS_ORDER21 = ["\u8349\u7A3F", "\u5F85\u73B0\u573A\u786E\u8BA4", "\u5F85\u7ED3\u6848", "\u590D\u68C0\u7ED3\u6848"];
var ACTION_RULES21 = {
  \u63D0\u4EA4\u590D\u68C0\u5355: "\u5F85\u73B0\u573A\u786E\u8BA4",
  \u73B0\u573A\u786E\u8BA4: "\u5F85\u7ED3\u6848",
  \u590D\u68C0\u7ED3\u6848: "\u590D\u68C0\u7ED3\u6848",
  \u64A4\u56DE\u8BB0\u5F55: "\u8349\u7A3F"
};
function validate21(values) {
  return REQUIRED_FIELDS21.filter((field) => !String(values[field] ?? "").trim());
}
function actionTarget21(action) {
  return ACTION_RULES21[action];
}
function domainSnapshot21(rows) {
  return {
    module: MODULE21,
    entity: ENTITY21,
    artifact: `${ENTITY21}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER21.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
function ticketRound(ticket) {
  const round = Number(ticket["\u8F6E\u6B21"]);
  return Number.isFinite(round) && round > 0 ? round : 1;
}
function ticketsOf(tickets, defectId) {
  return tickets.filter((ticket) => Number(ticket["\u5173\u8054\u7F3A\u9677"]) === defectId).sort((a, b) => ticketRound(a) - ticketRound(b));
}
function currentRound(tickets, defectId) {
  const mine = ticketsOf(tickets, defectId);
  return mine.length ? ticketRound(mine[mine.length - 1]) : 1;
}
function isDefectReopenable2(defect) {
  return !!defect && defect.status === "\u5DF2\u786E\u8BA4";
}
function isTicketClosed(ticket) {
  return ticket.status === "\u590D\u68C0\u7ED3\u6848";
}
function findOpenTicket(tickets, defectId) {
  return ticketsOf(tickets, defectId).find((ticket) => !isTicketClosed(ticket));
}
function findTicketByPhoto(tickets, defectId, photoKey) {
  const key = photoKey.trim();
  if (!key) return void 0;
  return ticketsOf(tickets, defectId).find((ticket) => String(ticket["\u590D\u53D1\u7167\u7247"] ?? "") === key);
}
function isTicketCurrentRound(ticket, tickets) {
  const defectId = Number(ticket["\u5173\u8054\u7F3A\u9677"]);
  return ticketRound(ticket) === currentRound(tickets, defectId) && !isTicketClosed(ticket);
}
function appendLine(existing, line) {
  const text = String(existing ?? "").trim();
  return text ? `${text}
${line}` : line;
}
function splitLines(value) {
  return String(value ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
}
function formatLateEvidence(input) {
  return [
    (/* @__PURE__ */ new Date()).toISOString(),
    input.sourceRound,
    input.testNo,
    input.testType,
    input.sufficient ? "sufficient=1" : "sufficient=0",
    input.summary
  ].join("|");
}
function parseLateEvidence(value) {
  return splitLines(value).flatMap((line) => {
    const [receivedAt, round, testNo, testType, flag, ...rest] = line.split("|");
    if (!testNo) return [];
    return [{
      receivedAt,
      sourceRound: Number(round) || 0,
      testNo,
      testType: testType ?? "",
      sufficient: flag === "sufficient=1",
      summary: rest.join("|")
    }];
  });
}
function assessEvidence(ticket, tickets) {
  const defectId = Number(ticket["\u5173\u8054\u7F3A\u9677"]);
  const thisRound = ticketRound(ticket);
  const priorTests = [];
  for (const older of ticketsOf(tickets, defectId).filter((t) => ticketRound(t) < thisRound)) {
    const testNo = String(older["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"] ?? "").trim();
    if (!testNo) continue;
    const testType = String(older["\u8BD5\u9A8C\u7C7B\u578B"] ?? "").trim();
    const reusable = testType.includes("\u538B\u529B");
    priorTests.push({
      testNo,
      testType,
      round: ticketRound(older),
      source: "\u65E7\u8F6E\u5B9E\u5730\u8BD5\u9A8C",
      reusable,
      reason: reusable ? "\u65E7\u8F6E\u538B\u529B\u8BD5\u9A8C\u53EF\u5224\u6E05\u540C\u4E00\u6F0F\u70B9\uFF0C\u5141\u8BB8\u672C\u8F6E\u5F15\u7528\uFF0C\u4E0D\u518D\u91CD\u590D\u505C\u673A" : "\u975E\u538B\u529B\u8BD5\u9A8C\uFF0C\u4E0D\u8DB3\u4EE5\u5355\u72EC\u5224\u6E05\u6F0F\u70B9"
    });
  }
  for (const evidence of parseLateEvidence(ticket["\u8FDF\u5230\u51ED\u636E"])) {
    const reusable = evidence.testType.includes("\u538B\u529B") && evidence.sufficient;
    priorTests.push({
      testNo: evidence.testNo,
      testType: evidence.testType,
      round: evidence.sourceRound,
      source: "\u8FDF\u5230\u51ED\u636E",
      reusable,
      reason: !evidence.testType.includes("\u538B\u529B") ? "\u975E\u538B\u529B\u8BD5\u9A8C\uFF0C\u4E0D\u80FD\u4F5C\u4E3A\u6F0F\u70B9\u5224\u6E05\u4F9D\u636E" : evidence.sufficient ? "\u8FDF\u5230\u538B\u529B\u8BD5\u9A8C\u51ED\u636E\u5145\u5206\uFF0C\u53EF\u5F15\u7528\u514D\u91CD\u590D\u505C\u673A" : "\u51ED\u636E\u81EA\u8FF0\u4E0D\u8DB3\u4EE5\u5224\u6E05\u539F\u6F0F\u70B9\uFF0C\u4E0D\u80FD\u66FF\u4EE3\u672C\u8F6E\u8BD5\u9A8C"
    });
  }
  const cited = String(ticket["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"] ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  const hasReusableCited = cited.some(
    (testNo) => priorTests.some((test2) => test2.testNo === testNo && test2.reusable)
  );
  const mustAttend = ["\u73B0\u573A\u76EE\u89C6\u590D\u6838\u540C\u4E00\u6F0F\u70B9\u72B6\u6001", "\u672C\u8F6E\u590D\u68C0\u5458\u73B0\u573A\u7B7E\u5B57\u786E\u8BA4"];
  if (!hasReusableCited) mustAttend.unshift("\u672C\u8F6E\u505C\u673A\u7A97\u53E3\u5185\u5B8C\u6210\u538B\u529B\u8BD5\u9A8C");
  return {
    priorTests,
    mustAttend,
    downtimeNeeded: !hasReusableCited,
    downtimeCharge: hasReusableCited ? 0 : 1
  };
}
function downtimeLedger(tickets) {
  const rows = [];
  for (const ticket of tickets) {
    const testNo = String(ticket["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"] ?? "").trim();
    if (!testNo || Number(ticket["\u505C\u673A\u5360\u7528\u6B21\u6570"] ?? 0) <= 0) continue;
    rows.push({
      testNo,
      testType: String(ticket["\u8BD5\u9A8C\u7C7B\u578B"] ?? ""),
      physicalTicketId: Number(ticket.id),
      physicalRound: ticketRound(ticket),
      downtimeWindow: String(ticket["\u505C\u673A\u7A97\u53E3"] ?? ""),
      citedBy: [],
      actualDowntime: 1
    });
  }
  for (const ticket of tickets) {
    for (const testNo of String(ticket["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"] ?? "").split(",").map((value) => value.trim()).filter(Boolean)) {
      const owner = rows.find((row) => row.testNo === testNo);
      if (owner && owner.physicalTicketId !== Number(ticket.id)) {
        owner.citedBy.push({ ticketId: Number(ticket.id), round: ticketRound(ticket) });
      }
    }
  }
  return rows;
}
function getDefectLifecycle(defect, tickets) {
  if (!defect) return null;
  const defectId = Number(defect.id);
  const mine = ticketsOf(tickets, defectId);
  const rounds = [{ round: 1, kind: "\u539F\u59CB\u7B7E\u6536" }];
  for (const ticket of mine) {
    rounds.push({ round: ticketRound(ticket), kind: "\u590D\u53D1\u590D\u68C0", ticket });
  }
  return {
    defectId,
    currentRound: currentRound(tickets, defectId),
    reopenable: isDefectReopenable2(defect) && !findOpenTicket(tickets, defectId),
    openTicket: findOpenTicket(tickets, defectId),
    rounds
  };
}

// src/domain/index.ts
var DOMAINS = {
  area: area_exports,
  route: route_exports,
  equipment: equipment_exports,
  checkin: checkin_exports,
  reading: reading_exports,
  defect: defect_exports,
  photo: photo_exports,
  temp: temp_exports,
  vibration: vibration_exports,
  lubrication: lubrication_exports,
  clean: clean_exports,
  spare: spare_exports,
  tool: tool_exports,
  note: note_exports,
  draft: draft_exports,
  review: review_exports,
  report: report_exports,
  handover: handover_exports,
  alert: alert_exports,
  bundle: bundle_exports,
  reinspection: reinspection_exports
};
function domainFor(key) {
  const domain = DOMAINS[key];
  if (!domain) throw new Error(`\u6CA1\u6709\u767B\u8BB0\u540D\u4E3A ${key} \u7684\u672C\u5730\u9886\u57DF\u6A21\u5757`);
  return domain;
}

// src/api/reinspection-service.ts
init_local_store();
function nextId(rows) {
  return Math.max(0, ...rows.map((row) => Number(row.id) || 0)) + 1;
}
function nowText() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function ensureNotGeneric(key) {
  if (key !== "reinspection") return null;
  return { ok: false, message: "\u7F3A\u9677\u590D\u68C0\u5355\u8BF7\u8D70\u300C\u7F3A\u9677\u590D\u68C0\u300D\u4E13\u7528\u6D41\u7A0B\uFF08\u590D\u5F00/\u73B0\u573A\u786E\u8BA4/\u7ED3\u6848\uFF09\uFF0C\u4E0D\u652F\u6301\u901A\u7528\u767B\u8BB0" };
}
async function pickHandoverId() {
  const handovers = await listRows("handover");
  if (!handovers.length) return "";
  const confirmed = handovers.filter((row) => row.status === "\u5DF2\u786E\u8BA4");
  const target = confirmed[confirmed.length - 1] ?? handovers[handovers.length - 1];
  return Number(target.id);
}
async function updateDefect(defectId, patch) {
  const defects = await listRows("defect");
  const index = defects.findIndex((row) => Number(row.id) === defectId);
  if (index < 0) return;
  defects[index] = { ...defects[index], ...patch };
  await saveRows("defect", defects);
}
async function writebackHandover(line, handoverId) {
  if (!handoverId) return;
  const handovers = await listRows("handover");
  const index = handovers.findIndex((row) => Number(row.id) === handoverId);
  if (index < 0) return;
  const current = String(handovers[index]["\u672A\u5B8C\u6210\u9879"] ?? "");
  handovers[index] = {
    ...handovers[index],
    ["\u672A\u5B8C\u6210\u9879"]: current.includes(line) ? current : appendLine(current, line)
  };
  await saveRows("handover", handovers);
}
async function findTicket(ticketId) {
  const rows = await listRows("reinspection");
  const index = rows.findIndex((row) => Number(row.id) === ticketId);
  return { ticket: rows[index], rows, index };
}
function guardTicket(ticket, rows, allowedStatuses, action) {
  if (!ticket) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u5BF9\u5E94\u7684\u7F3A\u9677\u590D\u68C0\u5355" };
  if (isTicketClosed(ticket)) return { ok: false, message: `\u590D\u68C0\u5355\u5DF2\u6309\u7B2C${ticketRound(ticket)}\u8F6E\u7B7E\u5B57\u7ED3\u6848\u5F52\u6863\uFF0C\u72B6\u6001\u4E0D\u518D\u53D8\u66F4` };
  if (!isTicketCurrentRound(ticket, rows)) return { ok: false, message: `\u8FD9\u662F\u7B2C${ticketRound(ticket)}\u8F6E\u7684\u65E7\u5355\uFF0C${action}\u53EA\u80FD\u5728\u7F3A\u9677\u5F53\u524D\u8F6E\uFF08\u7B2C${currentRound(rows, Number(ticket["\u5173\u8054\u7F3A\u9677"]))}\u8F6E\uFF09\u529E\u7406` };
  if (!allowedStatuses.includes(String(ticket.status))) {
    return { ok: false, message: `\u5F53\u524D\u72B6\u6001\u300C${ticket.status}\u300D\u4E0D\u80FD\u6267\u884C${action}` };
  }
  return null;
}
async function reopenDefectFromPhoto(input) {
  const photoKey = input.photoKey.trim();
  if (!photoKey) return { ok: false, message: "\u7F3A\u5C11\u590D\u53D1\u7167\u7247\uFF0C\u4E0D\u80FD\u590D\u5F00\u590D\u68C0\u5355" };
  const defects = await listRows("defect");
  const defect = defects.find((row) => Number(row.id) === Number(input.defectId));
  if (!defect) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u5BF9\u5E94\u7F3A\u9677\u8BB0\u5F55" };
  const tickets = await listRows("reinspection");
  if (!isDefectReopenable2(defect)) {
    return { ok: false, message: `\u7F3A\u9677\u5F53\u524D\u72B6\u6001\u300C${defect.status}\u300D\uFF0C\u53EA\u6709\u5DF2\u7ED3\u6848\u7F3A\u9677\u624D\u80FD\u51ED\u590D\u53D1\u7167\u7247\u590D\u5F00` };
  }
  const duplicate = findTicketByPhoto(tickets, Number(defect.id), photoKey);
  if (duplicate) {
    return { ok: false, ticketId: Number(duplicate.id), round: ticketRound(duplicate), message: `\u8BE5\u590D\u53D1\u7167\u7247\u5DF2\u590D\u5F00\u8FC7\u590D\u68C0\u5355 ${duplicate["\u767B\u8BB0\u7F16\u53F7"]}\uFF08\u7B2C${ticketRound(duplicate)}\u8F6E\uFF09\uFF0C\u4E0D\u91CD\u590D\u5F00\u5355` };
  }
  const open = findOpenTicket(tickets, Number(defect.id));
  if (open) {
    return { ok: false, ticketId: Number(open.id), round: ticketRound(open), message: `\u7F3A\u9677\u5DF2\u6709\u7B2C${ticketRound(open)}\u8F6E\u590D\u68C0\u5355 ${open["\u767B\u8BB0\u7F16\u53F7"]} \u672A\u7ED3\u6848\uFF0C\u8BF7\u5148\u5B8C\u6210\u672C\u8F6E\u590D\u68C0` };
  }
  const round = currentRound(tickets, Number(defect.id)) + 1;
  const timeText = input.timeText ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const handoverId = await pickHandoverId();
  const ticketId = nextId(tickets);
  const ticketNo = `REIN-${String(ticketId).padStart(4, "0")}`;
  const ticket = {
    id: ticketId,
    status: "\u5F85\u73B0\u573A\u786E\u8BA4",
    pending: true,
    abnormal: false,
    ["\u5173\u8054\u7F3A\u9677"]: Number(defect.id),
    ["\u8F6E\u6B21"]: round,
    ["\u590D\u53D1\u7167\u7247"]: photoKey,
    ["\u590D\u53D1\u65F6\u95F4"]: timeText,
    ["\u590D\u68C0\u610F\u89C1"]: "",
    ["\u73B0\u573A\u786E\u8BA4\u4EBA"]: "",
    ["\u73B0\u573A\u786E\u8BA4\u65F6\u95F4"]: "",
    ["\u8BD5\u9A8C\u7C7B\u578B"]: "\u538B\u529B\u8BD5\u9A8C",
    ["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"]: "",
    ["\u505C\u673A\u7A97\u53E3"]: "",
    ["\u505C\u673A\u5360\u7528\u6B21\u6570"]: 0,
    ["\u5173\u8054\u4EA4\u63A5"]: handoverId,
    ["\u590D\u68C0\u7ED3\u8BBA"]: "",
    ["\u8FDF\u5230\u51ED\u636E"]: "",
    ["\u73B0\u573A\u89C2\u5BDF"]: "",
    ["\u767B\u8BB0\u7F16\u53F7"]: ticketNo,
    ["\u8D1F\u8D23\u4EBA"]: (input.operator ?? "").trim(),
    ["\u751F\u6548\u7248\u672C"]: "v1.0",
    ["\u9644\u6CE8"]: (input.note ?? "").trim()
  };
  await saveRows("reinspection", [...tickets, ticket]);
  let photoId;
  const photos = await listRows("photo");
  photoId = nextId(photos);
  const photoRow = {
    id: photoId,
    status: "\u5DF2\u786E\u8BA4",
    pending: false,
    abnormal: true,
    ["\u62CD\u6444\u65F6\u95F4"]: timeText,
    ["\u62CD\u6444\u5BF9\u8C61"]: `${defect["\u7F3A\u9677\u90E8\u4F4D"]}\uFF08\u590D\u53D1\u7167\u7247\uFF09`,
    ["\u6240\u5728\u533A\u57DF"]: String(defect["\u9644\u6CE8"] ?? ""),
    ["\u7F16\u53F7\u7167\u7247"]: photoKey,
    ["\u767B\u8BB0\u7F16\u53F7"]: `PHOT-${String(photoId).padStart(4, "0")}`,
    ["\u8D1F\u8D23\u4EBA"]: (input.operator ?? "").trim(),
    ["\u751F\u6548\u7248\u672C"]: "v1.0",
    ["\u9644\u6CE8"]: `\u590D\u53D1\u7167\u7247\u590D\u5F00\u590D\u68C0\u5355 ${ticketNo}\uFF08\u7B2C${round}\u8F6E\uFF09`
  };
  await saveRows("photo", [...photos, photoRow]);
  if (input.photoData) putPhotoBlob(photoKey, input.photoData);
  const handoverLine = `\u590D\u68C0\u5355 ${ticketNo}\uFF08\u7B2C${round}\u8F6E\uFF09\u5F85\u73B0\u573A\u786E\u8BA4\uFF1A\u7F3A\u9677 ${defect["\u767B\u8BB0\u7F16\u53F7"]} \u590D\u53D1\uFF0C\u7167\u7247 ${photoKey}`;
  await writebackHandover(handoverLine, handoverId);
  await updateDefect(Number(defect.id), { ["\u5F53\u524D\u8F6E\u6B21"]: round, ["\u590D\u53D1\u6807\u8BB0"]: "\u590D\u53D1\u5F85\u590D\u68C0" });
  return { ok: true, ticketId, photoId, round, message: `\u5DF2\u4E3A\u7F3A\u9677 ${defect["\u767B\u8BB0\u7F16\u53F7"]} \u590D\u5F00\u7B2C${round}\u8F6E\u590D\u68C0\u5355 ${ticketNo}\uFF0C\u5E76\u56DE\u5199\u63A5\u73ED\u6E05\u5355` };
}
async function ingestMobileInbox() {
  const items = readMobileInbox();
  const pending = items.filter((item) => item.state === "\u5F85\u63A5\u6536");
  const results = [];
  let ingested = 0;
  let skipped = 0;
  for (const item of pending) {
    let result;
    if (item.kind === "reopen" && item.defectId && item.photoKey) {
      const reopen = await reopenDefectFromPhoto({
        defectId: item.defectId,
        photoKey: item.photoKey,
        photoName: item.photoName,
        photoData: item.photoData,
        note: item.note,
        operator: item.operator
      });
      result = { ok: reopen.ok, ticketId: reopen.ticketId, message: reopen.message };
    } else if (item.kind === "observation" && item.ticketId) {
      result = await submitFieldObservation(item.ticketId, item.note, item.operator, { enqueue: false });
    } else {
      result = { ok: false, message: "\u6536\u4EF6\u7BB1\u6761\u76EE\u4FE1\u606F\u4E0D\u5B8C\u6574\uFF0C\u65E0\u6CD5\u63A5\u6536" };
    }
    item.state = result.ok ? "\u5DF2\u63A5\u6536" : "\u5DF2\u5FFD\u7565";
    item.resultTicketId = result.ticketId;
    item.message = result.message;
    results.push(result);
    if (result.ok) ingested += 1;
    else skipped += 1;
  }
  writeMobileInbox(items);
  return { ingested, skipped, results };
}
async function saveReinspectionOpinion(ticketId, opinion) {
  const { ticket, rows, index } = await findTicket(ticketId);
  const blocked = guardTicket(ticket, rows, ["\u5F85\u73B0\u573A\u786E\u8BA4", "\u5F85\u7ED3\u6848"], "\u4FDD\u5B58\u590D\u68C0\u610F\u89C1");
  if (blocked) return blocked;
  rows[index] = { ...ticket, ["\u590D\u68C0\u610F\u89C1"]: opinion };
  await saveRows("reinspection", rows);
  return { ok: true, message: "\u590D\u68C0\u610F\u89C1\u5DF2\u6682\u5B58\uFF0C\u53EF\u5207\u540E\u53F0\u540E\u56DE\u5230\u672C\u8F6E\u7EE7\u7EED\u7F16\u8F91" };
}
async function confirmOnSite(ticketId, input) {
  const inspector = input.inspector.trim();
  if (!inspector) return { ok: false, message: "\u73B0\u573A\u786E\u8BA4\u5FC5\u987B\u7531\u672C\u8F6E\u590D\u68C0\u5458\u7B7E\u5B57" };
  const { ticket, rows, index } = await findTicket(ticketId);
  const blocked = guardTicket(ticket, rows, ["\u5F85\u73B0\u573A\u786E\u8BA4"], "\u73B0\u573A\u786E\u8BA4");
  if (blocked) return blocked;
  const assessment = assessEvidence(ticket, rows);
  let citedTestNo = (input.citedTestNo ?? "").trim();
  if (citedTestNo) {
    const test2 = assessment.priorTests.find((item) => item.testNo === citedTestNo);
    if (!test2) return { ok: false, message: `\u8BD5\u9A8C\u7F16\u53F7 ${citedTestNo} \u4E0D\u5C5E\u4E8E\u672C\u7F3A\u9677\u7684\u65E7\u8F6E\u51ED\u636E\uFF0C\u4E0D\u80FD\u5F15\u7528` };
    if (!test2.reusable) return { ok: false, message: `\u51ED\u636E\u300C${citedTestNo}\u300D\u4E0D\u8DB3\u4EE5\u5224\u6E05\u539F\u6F0F\u70B9\uFF1A${test2.reason}` };
  }
  const downtimeCharge = citedTestNo ? 0 : 1;
  const downtimeWindow = (input.downtimeWindow ?? "").trim() || (downtimeCharge ? "\u672C\u8F6E\u505C\u673A\u7A97\u53E3\uFF08\u5F85\u6392\u7A0B\uFF09" : String(ticket["\u505C\u673A\u7A97\u53E3"] ?? ""));
  rows[index] = {
    ...ticket,
    status: "\u5F85\u7ED3\u6848",
    pending: true,
    ["\u73B0\u573A\u786E\u8BA4\u4EBA"]: inspector,
    ["\u73B0\u573A\u786E\u8BA4\u65F6\u95F4"]: nowText(),
    ["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"]: citedTestNo,
    ["\u505C\u673A\u7A97\u53E3"]: downtimeWindow,
    ["\u505C\u673A\u5360\u7528\u6B21\u6570"]: downtimeCharge
  };
  await saveRows("reinspection", rows);
  await enqueueOffline({ action: "action", moduleKey: "reinspection", payload: { rowId: ticketId, action: "\u73B0\u573A\u786E\u8BA4" } });
  return {
    ok: true,
    message: citedTestNo ? `\u672C\u8F6E\u7B7E\u5B57\u5B8C\u6210\uFF1B\u5F15\u7528\u65E7\u8F6E\u8BD5\u9A8C ${citedTestNo}\uFF0C\u5B9E\u9645\u505C\u673A\u53EA\u5728\u539F\u8BD5\u9A8C\u8F6E\u8BB0\u8D26\u4E00\u6B21\uFF0C\u672C\u8F6E\u4E0D\u518D\u5360\u505C\u673A` : "\u672C\u8F6E\u7B7E\u5B57\u5B8C\u6210\uFF1B\u5DF2\u8BB0\u8D26\u4E00\u6B21\u505C\u673A\u8BD5\u9A8C\uFF0C\u5F85\u590D\u68C0\u7ED3\u6848"
  };
}
async function attachLateEvidence(ticketId, input) {
  if (!input.testNo.trim()) return { ok: false, message: "\u7F3A\u5C11\u8BD5\u9A8C\u7F16\u53F7\uFF0C\u65E0\u6CD5\u767B\u8BB0\u8FDF\u5230\u51ED\u636E" };
  const { ticket, rows, index } = await findTicket(ticketId);
  const blocked = guardTicket(ticket, rows, ["\u5F85\u73B0\u573A\u786E\u8BA4", "\u5F85\u7ED3\u6848"], "\u767B\u8BB0\u8FDF\u5230\u51ED\u636E");
  if (blocked) return blocked;
  const line = formatLateEvidence({
    sourceRound: input.sourceRound ?? ticketRound(ticket) - 1,
    testNo: input.testNo.trim(),
    testType: input.testType.trim(),
    sufficient: input.sufficient,
    summary: input.summary.trim()
  });
  rows[index] = { ...ticket, ["\u8FDF\u5230\u51ED\u636E"]: appendLine(ticket["\u8FDF\u5230\u51ED\u636E"], line) };
  await saveRows("reinspection", rows);
  return { ok: true, message: "\u8FDF\u5230\u56DE\u6267\u5DF2\u767B\u8BB0\u4E3A\u51ED\u636E\uFF1B\u72B6\u6001\u4E0E\u7B7E\u5B57\u4FDD\u6301\u4E0D\u53D8\uFF0C\u4ECD\u9700\u672C\u8F6E\u5230\u573A\u786E\u8BA4" };
}
async function submitFieldObservation(ticketId, observation, observer, options = {}) {
  const text = observation.trim();
  if (!text) return { ok: false, message: "\u73B0\u573A\u89C2\u5BDF\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A" };
  const { ticket, rows, index } = await findTicket(ticketId);
  if (!ticket) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u5BF9\u5E94\u7684\u7F3A\u9677\u590D\u68C0\u5355" };
  if (isTicketClosed(ticket)) return { ok: false, message: "\u590D\u68C0\u5355\u5DF2\u7ED3\u6848\uFF0C\u73B0\u573A\u89C2\u5BDF\u8BF7\u5728\u7ED3\u6848\u524D\u4EA4\u56DE" };
  if (!isTicketCurrentRound(ticket, rows)) return { ok: false, message: "\u65E7\u8F6E\u590D\u68C0\u5355\u5DF2\u5F52\u6863\uFF0C\u73B0\u573A\u89C2\u5BDF\u53EA\u80FD\u4EA4\u56DE\u5F53\u524D\u8F6E\u590D\u68C0\u5355" };
  const stamp = `${nowText()} ${observer.trim() || "\u672C\u8F6E\u590D\u68C0\u5458"}\uFF1A${text}`;
  rows[index] = { ...ticket, ["\u73B0\u573A\u89C2\u5BDF"]: appendLine(ticket["\u73B0\u573A\u89C2\u5BDF"], stamp) };
  await saveRows("reinspection", rows);
  if (options.enqueue !== false) {
    await enqueueOffline({ action: "update", moduleKey: "reinspection", payload: { rowId: ticketId, field: "\u73B0\u573A\u89C2\u5BDF" } });
  }
  return { ok: true, message: "\u73B0\u573A\u89C2\u5BDF\u5DF2\u4EA4\u56DE\u672C\u8F6E\u590D\u68C0\u5355\uFF0C\u4E0D\u53D7\u8FDF\u5230\u8001\u62A5\u544A\u5F71\u54CD" };
}
async function closeReinspection(ticketId, conclusion) {
  const { ticket, rows, index } = await findTicket(ticketId);
  const blocked = guardTicket(ticket, rows, ["\u5F85\u7ED3\u6848"], "\u590D\u68C0\u7ED3\u6848");
  if (blocked) return blocked;
  if (!String(ticket["\u73B0\u573A\u786E\u8BA4\u4EBA"]).trim()) {
    return { ok: false, message: "\u672C\u8F6E\u5C1A\u65E0\u73B0\u573A\u786E\u8BA4\u7B7E\u5B57\uFF0C\u4E0A\u4E00\u8F6E\u7B7E\u5B57\u4E0D\u80FD\u4EE3\u66FF\u672C\u8F6E\u7ED3\u6848" };
  }
  const defectId = Number(ticket["\u5173\u8054\u7F3A\u9677"]);
  const round = ticketRound(ticket);
  rows[index] = {
    ...ticket,
    status: ACTION_RULES21["\u590D\u68C0\u7ED3\u6848"],
    pending: false,
    ["\u590D\u68C0\u7ED3\u8BBA"]: conclusion.trim() || "\u590D\u68C0\u5408\u683C\u7ED3\u6848"
  };
  await saveRows("reinspection", rows);
  await updateDefect(defectId, {
    ["\u590D\u53D1\u6807\u8BB0"]: findOpenTicket(rows, defectId) ? "\u590D\u53D1\u5F85\u590D\u68C0" : "\u590D\u68C0\u5DF2\u7ED3\u6848"
  });
  const handoverId = ticket["\u5173\u8054\u4EA4\u63A5"];
  await writebackHandover(
    `\u590D\u68C0\u5355 ${ticket["\u767B\u8BB0\u7F16\u53F7"]}\uFF08\u7B2C${round}\u8F6E\uFF09\u5DF2\u590D\u68C0\u7ED3\u6848\uFF1A${rows[index]["\u590D\u68C0\u7ED3\u8BBA"]}`,
    handoverId === "" ? "" : Number(handoverId)
  );
  await enqueueOffline({ action: "action", moduleKey: "reinspection", payload: { rowId: ticketId, action: "\u590D\u68C0\u7ED3\u6848" } });
  return { ok: true, message: `\u7B2C${round}\u8F6E\u590D\u68C0\u5355 ${ticket["\u767B\u8BB0\u7F16\u53F7"]} \u5DF2\u7ED3\u6848\uFF1B\u539F\u8F6E\u7B7E\u5B57\u4ECD\u4FDD\u7559\u5728\u5404\u8F6E\u4F9B\u6838\u5BF9` };
}
function getTicketEvidence(ticket, rows) {
  return assessEvidence(ticket, rows);
}
async function getDowntimeLedgerView() {
  return downtimeLedger(await listRows("reinspection"));
}
async function listReinspectionTickets(filters = {}) {
  const rows = await listRows("reinspection");
  const pairs = Object.entries(filters).filter(([, value]) => value.trim() !== "");
  return rows.filter((row) => pairs.every(([field, value]) => String(row[field] ?? "").includes(value.trim())));
}

// src/api/local-service.ts
var NEGATIVE_ACTIONS = ["\u64A4\u56DE", "\u64A4\u9500", "\u4F5C\u5E9F", "\u62D2\u7EDD", "\u9A73\u56DE", "\u505C\u7528", "\u5FFD\u7565", "\u4E0B\u7EBF", "\u56DE\u6EDA"];
function moduleMeta2(key) {
  const meta = MODULE_BY_KEY.get(key);
  if (!meta) throw new Error(`\u6CA1\u6709\u767B\u8BB0\u540D\u4E3A ${key} \u7684\u4E1A\u52A1\u6A21\u5757`);
  return meta;
}
async function createEntry(key, values) {
  const blocked = ensureNotGeneric(key);
  if (blocked) return blocked;
  const meta = moduleMeta2(key);
  const missing = domainFor(key).validate(values);
  if (missing.length) return { ok: false, message: `\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5\uFF1A${missing.join("\u3001")}` };
  const rows = await listRows(key);
  const id = Math.max(0, ...rows.map((r) => Number(r.id) || 0)) + 1;
  const entry = {
    id,
    ...Object.fromEntries(meta.fields.map((f) => [f, values[f]?.trim() ?? ""])),
    status: meta.statuses[0],
    pending: true,
    abnormal: false
  };
  await saveRows(key, [...rows, entry]);
  return { ok: true, message: `${meta.entity}\u5DF2\u767B\u8BB0` };
}
async function runAction(key, id, action) {
  const blocked = ensureNotGeneric(key);
  if (blocked) return blocked;
  const meta = moduleMeta2(key);
  const target = domainFor(key).actionTarget(action);
  if (!target) return { ok: false, message: `${meta.entity}\u6CA1\u6709\u767B\u8BB0\u300C${action}\u300D\u8FD9\u4E2A\u52A8\u4F5C` };
  const rows = await listRows(key);
  const index = rows.findIndex((r) => Number(r.id) === id);
  if (index < 0) return { ok: false, message: `\u6CA1\u6709\u627E\u5230\u7F16\u53F7\u4E3A ${id} \u7684${meta.entity}` };
  const hold = meta.hold;
  if (hold && action === hold.action) {
    const link = rows[index][hold.match_field];
    const srcRows = await listRows(hold.source);
    if (!link || srcRows.some((r) => r[hold.match_field] === link && r.status === hold.source_status)) {
      return { ok: false, message: hold.message };
    }
  }
  const lastStatus = meta.statuses[meta.statuses.length - 1];
  const updated = {
    ...rows[index],
    status: target,
    pending: target !== lastStatus && target !== "\u5DF2\u786E\u8BA4",
    abnormal: NEGATIVE_ACTIONS.some((v) => action.startsWith(v))
  };
  const next = [...rows];
  next[index] = updated;
  await saveRows(key, next);
  return { ok: true, message: `${meta.entity}\u5DF2${action}\uFF0C\u5F53\u524D\u72B6\u6001\u300C${target}\u300D` };
}

// test/reinspection.test.ts
async function resetStore() {
  const all = JSON.parse(JSON.stringify(SEED_ROWS));
  all.reinspection = all.reinspection.filter((row) => Number(row.id) === 1);
  for (const [key, rows] of Object.entries(all)) {
    await saveRows(key, rows);
  }
  writeMobileInbox([]);
}
function reopenInput(overrides = {}) {
  return {
    defectId: 3,
    photoKey: "PHOT-MOB-test0001",
    note: "\u6CD5\u5170\u5BC6\u5C01\u9762\u590D\u53D1\u6E17\u6F0F",
    operator: "\u5434\u65B0",
    ...overrides
  };
}
async function openRound2() {
  const result = await reopenDefectFromPhoto(reopenInput());
  assert.equal(result.ok, true, result.message);
  assert.equal(result.round, 2);
  return { ticketId: result.ticketId, round: result.round };
}
test("1. \u53EA\u6709\u5DF2\u7ED3\u6848\u7F3A\u9677\u80FD\u590D\u5F00\uFF1B\u672A\u7ED3\u6848\u7F3A\u9677\u590D\u5F00\u88AB\u62D2", async () => {
  await resetStore();
  const rejected = await reopenDefectFromPhoto(reopenInput({ defectId: 1, photoKey: "PHOT-MOB-x1" }));
  assert.equal(rejected.ok, false);
  assert.match(rejected.message, /只有已结案缺陷才能凭复发照片复开/);
  const ok = await reopenDefectFromPhoto(reopenInput());
  assert.equal(ok.ok, true);
  const defects = allRowsSync().defect;
  const defect3 = defects.find((row) => Number(row.id) === 3);
  assert.equal(defect3["\u5F53\u524D\u8F6E\u6B21"], 2);
  assert.equal(defect3["\u590D\u53D1\u6807\u8BB0"], "\u590D\u53D1\u5F85\u590D\u68C0");
});
test("2. \u540C\u4E00\u5F20\u590D\u53D1\u7167\u7247\u91CD\u590D\u63D0\u4EA4\u53EA\u4EA7\u751F\u4E00\u5F20\u590D\u68C0\u5355\uFF08\u5E42\u7B49\uFF09", async () => {
  await resetStore();
  const first = await reopenDefectFromPhoto(reopenInput());
  const again = await reopenDefectFromPhoto(reopenInput());
  assert.equal(first.ok, true);
  assert.equal(again.ok, false);
  assert.equal(again.ticketId, first.ticketId);
  const tickets = await listReinspectionTickets();
  assert.equal(tickets.filter((ticket) => ticket["\u590D\u53D1\u7167\u7247"] === "PHOT-MOB-test0001").length, 1);
});
test("3. \u4E0D\u540C\u7167\u7247\u5728\u672A\u7ED3\u6848\u65F6\u4E5F\u4E0D\u80FD\u5E76\u884C\u5F00\u7B2C\u4E8C\u5F20\uFF1B\u7ED3\u6848\u540E\u53EF\u5F00\u4E0B\u4E00\u8F6E", async () => {
  await resetStore();
  const first = await reopenDefectFromPhoto(reopenInput());
  const second = await reopenDefectFromPhoto(reopenInput({ photoKey: "PHOT-MOB-other002" }));
  assert.equal(second.ok, false);
  assert.match(second.message, /未结案/);
  await confirmOnSite(first.ticketId, { inspector: "\u5434\u65B0" });
  const closed = await closeReinspection(first.ticketId, "\u590D\u68C0\u5408\u683C");
  assert.equal(closed.ok, true);
  const next = await reopenDefectFromPhoto(reopenInput({ defectId: 3, photoKey: "PHOT-MOB-other002" }));
  assert.equal(next.ok, true);
  assert.equal(next.round, 3);
});
test("4. \u53E6\u4E00\u4E2A\u4E0D\u540C\u7F3A\u9677\u4E0D\u4F1A\u88AB\u540C\u4E00\u5F20\u7167\u7247\u4E00\u540C\u590D\u5F00", async () => {
  await resetStore();
  const forDefect3 = await reopenDefectFromPhoto(reopenInput({ defectId: 3, photoKey: "PHOT-MOB-shared" }));
  const forDefect4 = await reopenDefectFromPhoto(reopenInput({ defectId: 4, photoKey: "PHOT-MOB-shared" }));
  assert.equal(forDefect3.ok, true);
  assert.equal(forDefect4.ok, true);
  const tickets = await listReinspectionTickets();
  const d3 = tickets.filter((ticket) => Number(ticket["\u5173\u8054\u7F3A\u9677"]) === 3);
  const d4 = tickets.filter((ticket) => Number(ticket["\u5173\u8054\u7F3A\u9677"]) === 4);
  assert.equal(d3.length, 2);
  assert.equal(d4.length, 1);
  assert.equal(d4[0]["\u8F6E\u6B21"], 2);
});
test("5. \u590D\u5F00\u7ED3\u679C\u56DE\u5199\u63A5\u73ED\u6E05\u5355\uFF0C\u65E7\u8F6E\u4EA4\u63A5\u4E0D\u88AB\u6539\u5199", async () => {
  await resetStore();
  const before = allRowsSync().handover.find((row) => Number(row.id) === 3);
  const beforeText = String(before["\u672A\u5B8C\u6210\u9879"]);
  const result = await reopenDefectFromPhoto(reopenInput());
  assert.equal(result.ok, true);
  const handovers = allRowsSync().handover;
  assert.equal(String(handovers.find((row) => Number(row.id) === 3)["\u672A\u5B8C\u6210\u9879"]), beforeText);
  const current = handovers.find((row) => Number(row.id) === 4);
  assert.match(String(current["\u672A\u5B8C\u6210\u9879"]), /第2轮.*待现场确认/);
});
test("6. \u65E7\u8F6E\u7B7E\u5B57\u4E0D\u80FD\u66FF\u65B0\u8F6E\u7ED3\u6848\uFF1A\u65E0\u672C\u8F6E\u73B0\u573A\u786E\u8BA4\u76F4\u63A5\u7ED3\u6848\u88AB\u62D2", async () => {
  await resetStore();
  const { ticketId } = await openRound2();
  const rejectedEarly = await closeReinspection(ticketId, "\u5C1D\u8BD5\u7528\u4E0A\u4E00\u8F6E\u7B7E\u5B57\u7ED3\u6848");
  assert.equal(rejectedEarly.ok, false);
  const rows = allRowsSync().reinspection;
  const index = rows.findIndex((row) => Number(row.id) === ticketId);
  rows[index] = { ...rows[index], status: "\u5F85\u7ED3\u6848", ["\u73B0\u573A\u786E\u8BA4\u4EBA"]: "" };
  await saveRows("reinspection", rows);
  const rejected = await closeReinspection(ticketId, "\u5C1D\u8BD5\u7528\u4E0A\u4E00\u8F6E\u7B7E\u5B57\u7ED3\u6848");
  assert.equal(rejected.ok, false);
  assert.match(rejected.message, /本轮尚无现场确认签字/);
  const generic = await runAction("reinspection", ticketId, "\u590D\u68C0\u7ED3\u6848");
  assert.equal(generic.ok, false);
  const genericCreate = await createEntry("reinspection", { ["\u5173\u8054\u7F3A\u9677"]: "3", ["\u8F6E\u6B21"]: "2", ["\u590D\u53D1\u7167\u7247"]: "x" });
  assert.equal(genericCreate.ok, false);
});
test("7. \u65E7\u8F6E\u51ED\u636E\u4E0A\u7684\u52A8\u4F5C\u88AB\u8F6E\u6B21\u5B88\u536B\u62E6\u622A", async () => {
  await resetStore();
  await openRound2();
  const oldTicketId = 1;
  assert.equal((await closeReinspection(oldTicketId, "x")).ok, false);
  assert.equal((await confirmOnSite(oldTicketId, { inspector: "\u8C01" })).ok, false);
  assert.equal((await saveReinspectionOpinion(oldTicketId, "\u6539\u65E7\u5355")).ok, false);
  assert.equal((await attachLateEvidence(oldTicketId, { testNo: "PT-1", testType: "\u538B\u529B\u8BD5\u9A8C", sufficient: true, summary: "x" })).ok, false);
  assert.equal((await submitFieldObservation(oldTicketId, "\u89C2\u5BDF", "\u5434\u65B0")).ok, false);
});
test("8. \u65E7\u8F6E\u5145\u5206\u538B\u529B\u8BD5\u9A8C\u53EF\u88AB\u65B0\u8F6E\u5F15\u7528\uFF0C\u672C\u8F6E\u514D\u7B2C\u4E8C\u6B21\u505C\u673A\uFF1B\u53F0\u8D26\u5B9E\u9645\u53EA\u5360\u4E00\u6B21", async () => {
  await resetStore();
  const { ticketId } = await openRound2();
  const attached = await attachLateEvidence(ticketId, {
    testNo: "PT-R1-0301",
    testType: "\u538B\u529B\u8BD5\u9A8C",
    sourceRound: 1,
    sufficient: true,
    summary: "\u8FDF\u5230\u56DE\u6267\u6570\u636E\u5145\u5206"
  });
  assert.equal(attached.ok, true);
  const tickets = allRowsSync().reinspection;
  const round2 = tickets.find((row) => Number(row.id) === ticketId);
  const assessment = assessEvidence(round2, tickets);
  const usable = assessment.priorTests.find((item) => item.testNo === "PT-R1-0301" && item.reusable);
  assert.ok(usable);
  const confirmed = await confirmOnSite(ticketId, { inspector: "\u5434\u65B0", citedTestNo: "PT-R1-0301" });
  assert.equal(confirmed.ok, true, confirmed.message);
  const updated = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId);
  assert.equal(updated["\u505C\u673A\u5360\u7528\u6B21\u6570"], 0);
  assert.equal(updated["\u73B0\u573A\u786E\u8BA4\u4EBA"], "\u5434\u65B0");
  const ledger = await getDowntimeLedgerView();
  const entry = ledger.find((row) => row.testNo === "PT-R1-0301");
  assert.equal(entry.actualDowntime, 1);
  assert.deepEqual(entry.citedBy.map((cite) => cite.round), [2]);
});
test("9. \u4E0D\u5F15\u7528\u65E7\u8F6E\u8BD5\u9A8C\u65F6\uFF0C\u672C\u8F6E\u5FC5\u987B\u5230\u573A\u4E14\u8BB0\u8D26\u4E00\u6B21\u505C\u673A", async () => {
  await resetStore();
  const { ticketId } = await openRound2();
  const confirmed = await confirmOnSite(ticketId, { inspector: "\u5434\u65B0", downtimeWindow: "2026-12-08 \u591C\u73ED\u7A97\u53E3" });
  assert.equal(confirmed.ok, true);
  const updated = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId);
  assert.equal(updated["\u505C\u673A\u5360\u7528\u6B21\u6570"], 1);
  const evidence = getTicketEvidence(updated, allRowsSync().reinspection);
  assert.ok(evidence.mustAttend.some((item) => item.includes("\u538B\u529B\u8BD5\u9A8C")));
  assert.equal(evidence.downtimeNeeded, true);
});
test("10. \u8FDF\u5230\u7684\u4E0D\u5145\u5206\u51ED\u636E\u4E0D\u80FD\u5F15\u7528\uFF1B\u5145\u5206\u51ED\u636E\u53EF\u5F15\u7528", async () => {
  await resetStore();
  const { ticketId } = await openRound2();
  const attach = await attachLateEvidence(ticketId, {
    testNo: "PT-LATE-WEAK",
    testType: "\u538B\u529B\u8BD5\u9A8C",
    sourceRound: 1,
    sufficient: false,
    summary: "\u6570\u636E\u4E0D\u5B8C\u6574\uFF0C\u65E0\u6CD5\u5224\u6E05\u539F\u6F0F\u70B9"
  });
  assert.equal(attach.ok, true);
  const stillOpen = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId);
  assert.equal(stillOpen.status, "\u5F85\u73B0\u573A\u786E\u8BA4");
  const rejected = await confirmOnSite(ticketId, { inspector: "\u5434\u65B0", citedTestNo: "PT-LATE-WEAK" });
  assert.equal(rejected.ok, false);
  assert.match(rejected.message, /不足以判清/);
  const ok = await confirmOnSite(ticketId, { inspector: "\u5434\u65B0", citedTestNo: "PT-R1-0301" });
  assert.equal(ok.ok, true);
});
test("11. \u5DF2\u6D3E\u51FA\u590D\u68C0\u5458\u7684\u72EC\u7ACB\u73B0\u573A\u89C2\u5BDF\u53EF\u4EE5\u4EA4\u56DE\uFF0C\u7ED3\u6848\u540E\u4E0D\u518D\u63A5\u6536", async () => {
  await resetStore();
  const { ticketId } = await openRound2();
  const obs = await submitFieldObservation(ticketId, "\u76EE\u89C6\u4ECD\u89C1\u5FAE\u91CF\u6E17\u6F0F", "\u90D1\u68C0");
  assert.equal(obs.ok, true);
  await confirmOnSite(ticketId, { inspector: "\u5434\u65B0" });
  await closeReinspection(ticketId, "\u590D\u68C0\u5408\u683C");
  const afterClose = await submitFieldObservation(ticketId, "\u8FDF\u5230\u7684\u89C2\u5BDF", "\u90D1\u68C0");
  assert.equal(afterClose.ok, false);
  assert.match(afterClose.message, /已结案/);
});
test("12. \u590D\u68C0\u610F\u89C1\u6682\u5B58\u5E26\u8F6E\u6B21\u5F52\u5C5E\uFF1B\u5B8C\u6574\u6D41\u7A0B\u7ED3\u6848\u540E\u7F3A\u9677\u4E0E\u6E05\u5355\u540C\u6B65", async () => {
  await resetStore();
  const { ticketId } = await openRound2();
  const saved = await saveReinspectionOpinion(ticketId, "\u5207\u540E\u53F0\u524D\u5199\u5230\u4E00\u534A\u7684\u610F\u89C1\u2026");
  assert.equal(saved.ok, true);
  const stored = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId);
  assert.equal(stored["\u590D\u68C0\u610F\u89C1"], "\u5207\u540E\u53F0\u524D\u5199\u5230\u4E00\u534A\u7684\u610F\u89C1\u2026");
  await confirmOnSite(ticketId, { inspector: "\u5434\u65B0" });
  const closed = await closeReinspection(ticketId, "\u66F4\u6362\u57AB\u7247\u540E\u4FDD\u538B\u5408\u683C");
  assert.equal(closed.ok, true);
  const defect = allRowsSync().defect.find((row) => Number(row.id) === 3);
  assert.equal(defect["\u590D\u53D1\u6807\u8BB0"], "\u590D\u68C0\u5DF2\u7ED3\u6848");
  const handover = allRowsSync().handover.find((row) => Number(row.id) === 4);
  assert.match(String(handover["\u672A\u5B8C\u6210\u9879"]), /已复检结案/);
});
test("13. \u624B\u673A\u7AEF\u79BB\u7EBF\u590D\u5F00\u610F\u5411\u7531\u5DE5\u4F5C\u53F0\u63A5\u6536\uFF0C\u91CD\u590D\u7167\u7247\u5728\u63A5\u6536\u73AF\u8282\u540C\u6837\u53BB\u91CD", async () => {
  await resetStore();
  const items = [
    {
      id: "mob-1",
      kind: "reopen",
      defectId: 3,
      photoKey: "PHOT-MOB-inbox1",
      note: "\u79BB\u7EBF\u590D\u53D1",
      operator: "\u5434\u65B0",
      createdAt: Date.now(),
      state: "\u5F85\u63A5\u6536"
    },
    {
      id: "mob-2",
      kind: "reopen",
      defectId: 3,
      photoKey: "PHOT-MOB-inbox1",
      note: "\u540C\u56FE\u91CD\u53D1",
      operator: "\u5434\u65B0",
      createdAt: Date.now() + 1,
      state: "\u5F85\u63A5\u6536"
    }
  ];
  writeMobileInbox(items);
  const firstPass = await ingestMobileInbox();
  assert.equal(firstPass.ingested, 1);
  assert.equal(firstPass.skipped, 1);
  const newTicket = allRowsSync().reinspection.find((row) => row["\u590D\u53D1\u7167\u7247"] === "PHOT-MOB-inbox1");
  assert.ok(newTicket);
  writeMobileInbox([
    ...readMobileInbox(),
    {
      id: "mob-3",
      kind: "observation",
      ticketId: Number(newTicket.id),
      note: "\u73B0\u573A\u72EC\u7ACB\u89C2\u5BDF",
      operator: "\u90D1\u68C0",
      createdAt: Date.now() + 2,
      state: "\u5F85\u63A5\u6536"
    }
  ]);
  const secondPass = await ingestMobileInbox();
  assert.equal(secondPass.ingested, 1);
  const inbox = readMobileInbox();
  assert.equal(inbox.find((item) => item.id === "mob-1")?.state, "\u5DF2\u63A5\u6536");
  assert.equal(inbox.find((item) => item.id === "mob-2")?.state, "\u5DF2\u5FFD\u7565");
  const ticket = allRowsSync().reinspection.find((row) => Number(row.id) === Number(newTicket.id));
  assert.match(String(ticket["\u73B0\u573A\u89C2\u5BDF"]), /现场独立观察/);
});
test("14. \u505C\u673A\u53F0\u8D26\u7EAF\u89C4\u5219\uFF1A\u591A\u8F6E\u5F15\u7528\u540C\u4E00\u8BD5\u9A8C\u53EA\u4EA7\u751F\u4E00\u6761\u7269\u7406\u505C\u673A", async () => {
  const rows = [
    { id: 1, status: "\u590D\u68C0\u7ED3\u6848", pending: false, abnormal: false, ["\u5173\u8054\u7F3A\u9677"]: 9, ["\u8F6E\u6B21"]: 1, ["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"]: "PT-X", ["\u8BD5\u9A8C\u7C7B\u578B"]: "\u538B\u529B\u8BD5\u9A8C", ["\u505C\u673A\u7A97\u53E3"]: "W1", ["\u505C\u673A\u5360\u7528\u6B21\u6570"]: 1 },
    { id: 2, status: "\u590D\u68C0\u7ED3\u6848", pending: false, abnormal: false, ["\u5173\u8054\u7F3A\u9677"]: 9, ["\u8F6E\u6B21"]: 2, ["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"]: "PT-X", ["\u8BD5\u9A8C\u7C7B\u578B"]: "\u538B\u529B\u8BD5\u9A8C", ["\u505C\u673A\u7A97\u53E3"]: "", ["\u505C\u673A\u5360\u7528\u6B21\u6570"]: 0 },
    { id: 3, status: "\u590D\u68C0\u7ED3\u6848", pending: false, abnormal: false, ["\u5173\u8054\u7F3A\u9677"]: 9, ["\u8F6E\u6B21"]: 3, ["\u5F15\u7528\u8BD5\u9A8C\u7F16\u53F7"]: "PT-X", ["\u8BD5\u9A8C\u7C7B\u578B"]: "\u538B\u529B\u8BD5\u9A8C", ["\u505C\u673A\u7A97\u53E3"]: "", ["\u505C\u673A\u5360\u7528\u6B21\u6570"]: 0 }
  ];
  const ledger = downtimeLedger(rows);
  assert.equal(ledger.length, 1);
  assert.equal(ledger[0].actualDowntime, 1);
  assert.deepEqual(ledger[0].citedBy.map((cite) => cite.round), [2, 3]);
});
