const buredPoint = {
  prd: {
    appKey: '353fd75476761beb54058efce0bb9be5',
    appSecret: 'd4e73ba0d2e60e396ffdd6c705ebc071',
    geoserverUrl: 'http://223.83.71.9:8079/',
    baseFileUrl: 'http://223.83.71.9:8079/',
    bmUrl: 'https://jygq.envcloud.com.cn:1443/gz-zs-geoserver/www/gz/jianzhu3/tileset.json',
  },
  dev: {
    appKey: '2d882d9df3a74425a551cec4b4513eb6',
    appSecret: '204fd293ed14991c9e8ff7a68b5c49aa',
    geoserverUrl: 'http://183.129.170.221:8074',
    // geoserverUrl: 'http://223.83.71.9:8079/',
    baseFileUrl: 'http://183.129.170.219:8079/',
    bmUrl: 'https://jygq.envcloud.com.cn:1443/geoserver/www/gz/jianzhu3/tileset.json',
  },
  test: {
    appKey: '2d882d9df3a74425a551cec4b4513eb6',
    appSecret: '204fd293ed14991c9e8ff7a68b5c49aa',
    // geoserverUrl: 'http://223.83.71.9:8079/',
    geoserverUrl: 'http://183.129.170.221:8074',
    baseFileUrl: 'http://183.129.170.219:8079/',
    bmUrl: 'https://jygq.envcloud.com.cn:1443/geoserver/www/gz/jianzhu3/tileset.json',
  },
};
export default {
  ...buredPoint[process.env.BUILD],
  tk: '1adbb6e47668cb33757cd799548bf1f4',
  wfsSourceUrl: '/geoserver/zhsw/ows',
  wmsSourceUrl: '/geoserver/zhsw/wms',
  jcssSourceUrl: '/geoserver/zhsw/wms',
  fileViewUrl: '/cloudFile/common/download',
  videoViewUrl: '/vortex/rest/cloud/np/file/downloadFile',
  imgViewUrl: '/cloudFile/common/downloadFile',
  filePdfViewUrl: '/cloudFile/common/downloadPdfFile',
  fileUrl: 'http://183.129.170.219:8103/preview/onlinePreview?url=',
  mapCenter: [119.002955, 25.456902],
  bzCenter: [118.09276752417057, 37.69808593724699],
  ptCenter: [119.002955, 25.456902],
  mapTk: '1adbb6e47668cb33757cd799548bf1f4',
  defaultZoom: 12,
  encryptKey: 'eHNoZDEyMzQ1Njc4OTBYUw==',
  baseUrl: '/cloud',
  publicUrlJCSS: '/cloud/zhsw-jcss', // 基础设施
  publicUrlJCYJ: '/cloud/zhsw-jcyj', // 监测预警
  publicUrlQXJC: '/cloud/zhsw-qxjc', // 气象监测
  publicUrlSCGL: '/cloud/zhsw-scgl',
  publicUrlDEVICE: '/cloud/zhsw-device', // 设备管理
  publicUrlREBORN: '/cloud/jcss-reborn',
  publicUrlPSFW: '/cloud/zhsw-psfw', // 排水服务
  publicUrlGCGL: '/cloud/zhsw-gcgl', // 工程管理
  publicUrlGSFW: '/cloud/zhsw-gsfw', // 供水服务
  publicUrlXCGL: '/cloud/zhsw-xcgl', // 巡查管理
  publicUrlSJGD: '/cloud/zhsw-sjgd', // 事件工单
  publicUrlZNFX: '/cloud/zhsw-znfx', // 智能分析
  publicUrlZHXT: '/cloud/zhxt', // 事件工单相关
  publicUrlECGS: '/cloud/ecgs', // 二次供水
  publicUrlGeo: '/geoserver',
  publicUrlPUTIAN: '/cloud/zhsw-putian', // 莆田定制
  imgUrl: 'http://192.168.16.43:9095',
  satellitePage:
    'https://xhqshfyxt.hzxh.gov.cn:8088/webgis/?r=2#/static/weather/weather?ptype=cloud&r=1', // 卫星云图
  typhoonPath: 'https://tf.istrongcloud.com/release/index-id.html', // 台风路径
  weatherPage:
    'https://xhqshfyxt.hzxh.gov.cn:8088/webgis/?r=2#/static/weather/weather?ptype=radar&r=1', // 气象雷达
  cockpitColor: '#EFF7FF',
  cockpitStyle: {
    textColor: '#FFFFFF',
    bgColor: '#1C5287',
    splitLineColor: '#308DE9',
  },
  reg: {
    lengthMax: maxLength => {
      return {
        max: maxLength,
        message: `不超过${maxLength}字符`,
      };
    },
    required: {
      required: true,
      message: '必填',
    },
    phone: {
      // pattern: /^1((3[\d])|(4[\d])|(5[0-3,5-9])|(6[5-7])|(7[0-8])|(8[0-3,5-9])|(9[1,5,8,9]))\d{8}$/,
      pattern: /^1\d{10}$/,
      message: '请填写正确的手机号码',
    },
    phone2: {
      pattern: /^((0\d{2,3}-\d{7,8})|([1-9]\d{4}\b)|(1\d{10}))$/,
      message: '请填写正确的手机或座机号码',
    },
    positiveNumber: {
      pattern: /^\d+(.\d{1,12})?$/,
      message: '请填写正数',
    },
    positiveInteger: {
      pattern: /^[1-9]\d*$/,
      message: '请填写正整数',
    },
    integer: {
      pattern: /^[0-9]\d*$/,
      message: '请填写非负整数',
    },
    interval100: {
      pattern: /^([0-9]{1}|[1-9][0-9]{0,1}|100)$/,
      message: '0-100',
    },
    interval0_999: {
      pattern: /^([0-9]{1}|[1-9][0-9]{0,2}|999)$/,
      message: '0-999的正整数',
    },
    interval0_9999: {
      pattern: /^([0-9]{1}|[1-9][0-9]{0,3}|9999)$/,
      message: '0-9999的正整数',
    },
    interval0_99999: {
      pattern: /^([0-9]{1}|[1-9][0-9]{0,4}|99999)$/,
      message: '0-99999的正整数',
    },
    interval1_999: {
      pattern: /^([1-9]{1}|[1-9][0-9]{0,2}|999)$/,
      message: '1-999的正整数',
    },
    interval1_100: {
      pattern: /^([1-9]{1}|[1-9][0-9]{0,1}|100)$/,
      message: '1-100的正整数',
    },
    interval1_10000: {
      pattern: /^([1-9]{1}|[1-9][0-9]{0,3}|10000)$/,
      message: '1-10000的正整数',
    },
    interval1_100000: {
      pattern: /^([1-9]{1}|[1-9][0-9]{0,4}|100000)$/,
      message: '1-100000的正整数',
    },
    interval0_10000andlong2: {
      pattern: /^([1-9]{1}|[0-9]{1}(\.[0-9]{1,2})|[1-9][0-9]{0,3}|[1-9][0-9]{0,3}(\.[0-9]{1,2})|10000)$/,
      message: '0-10000保留2位小数',
    },
    interval0_99999andlong2: {
      pattern: /^(0|\+?[1-9][0-9]{0,4})(\.\d{1,2})?$/,
      message: '0-99999保留2位小数',
    },
    price: {
      pattern: /(^[1-9]\d*(\.\d{1,2})?$)|(^0(\.\d{1,2})?$)/,
      message: '请填写正确的钱数',
    },
    long: {
      pattern: /^(-?\d+)(\.\d+)?$/,
      message: '请填写正确的数值',
    },
    space: {
      pattern: /^\S*$/,
      message: '请勿输入空格',
    },
    lengthMax100: {
      transform: value => value && String(value),
      max: 100,
      message: '超出最大字数限制',
    },
    lengthMax200: {
      transform: value => value && String(value),
      max: 200,
      message: '超出最大字数限制',
    },
    lengthMax300: {
      transform: value => value && String(value),
      max: 300,
      message: '超出最大字数限制',
    },
    lengthMax500: {
      transform: value => value && String(value),
      max: 500,
      message: '超出最大字数限制',
    },
    lengthMax50: {
      transform: value => value && String(value),
      max: 50,
      message: '超出最大字数限制',
    },
    lengthMax20: {
      transform: value => value && String(value),
      max: 20,
      message: '超出最大字数限制',
    },
    lengthMax15: {
      transform: value => value && String(value),
      max: 15,
      message: '超出最大字数（15）限制',
    },
    lengthMax10: {
      transform: value => value && String(value),
      max: 10,
      message: '超出最大字数（10）限制',
    },
    lengthMax8: {
      transform: value => value && String(value),
      max: 8,
      message: '超出最大字数（8）限制',
    },
    lengthMax30: {
      transform: value => value && String(value),
      max: 30,
      message: '超出最大字数限制',
    },
    lengthMax5: {
      transform: value => value && String(value),
      max: 5,
      message: '超出最大字数限制',
    },
    absLong: {
      pattern: /^(\d+)(\.\d+)?$/,
      message: '请填写大于等于的0的数字',
    },
    long1: {
      pattern: /^(\-)?\d+(\.\d{1,1})?$/,
      message: '保留一位小数',
    },
    long2: {
      pattern: /^(\-)?\d+(\.\d{1,2})?$/,
      message: '保留两位小数',
    },
    long3: {
      pattern: /^(\-)?\d+(\.\d{1,3})?$/,
      message: '保留三位小数',
    },
    long4: {
      pattern: /^(\-)?\d+(\.\d{1,4})?$/,
      message: '保留四位小数',
    },
    long6: {
      pattern: /^(\-)?\d+(\.\d{1,6})?$/,
      message: '保留六位小数',
    },
    date: {
      pattern: /^[1-9]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/,
      message: '日期格式应为：2018-01-01',
    },
    coordinates: {
      pattern: /^(\-|\+)?\d+(\.\d+)?(,(\-|\+)?\d+(\.\d+)?)$/,
      message: '格式错误,例:‘经度’,‘纬度’',
    },
    three: {
      pattern: /^(\-|\+)?\d+(\.\d+)?(,(\-|\+)?\d+(\.\d+)?)(,(\-|\+)?\d+(\.\d+)?)(,(\-|\+)?\d+(\.\d+)?)$/,
      message: '格式错误,例:‘x’,‘y’,‘z’,‘fov’',
    },
    isURL: {
      pattern: /^([hH][tT]{2}[pP]:\/\/|[hH][tT]{2}[pP][sS]:\/\/|www\.)(([A-Za-z0-9-~]+)\.)+([A-Za-z0-9-~\/])+$/,
      message: '网址格式不正确',
    },
    zipCode: {
      pattern: /^(0[1-7]|1[0-356]|2[0-7]|3[0-6]|4[0-7]|5[1-7]|6[1-7]|7[0-5]|8[013-6])\d{4}$/,
      message: '邮编格式不正确',
    },
    email: {
      pattern: /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/,
      message: '邮箱格式不正确',
    },
    idCard: {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
      message: '身份证格式不正确',
    },
    ip: {
      pattern: /\d+\.\d+\.\d+\.\d+/,
      message: 'ip地址格式不正确',
    },
    chinese: {
      pattern: /^[\u4e00-\u9fa5]*$/,
      message: '中文',
    },
    code: {
      pattern: /^[a-zA-Z0-9]*$/,
      message: '英文和数字',
    },
  },
};

export const COLOR_LIST = [
  '#01B0F1',
  '#FED24D',
  '#FFA101',
  '#01B3C5',
  '#8F82BC',
  '#975FE5',
  '#FD815B',
];
