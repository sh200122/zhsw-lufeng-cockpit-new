import { getUrlParam, getVtxToken } from '@vtx/utils';
import * as echarts from 'echarts';
import _ from 'lodash';
import dayjs from 'dayjs';

// 获取行政区划树关联关系
export function treeSetFullName(data) {
    return data.map(item => {
        if (item.attributes?.level === 2) {
            item.fullName = item.name;
            item.fullKey = `${item.key}_2`;
        }
        if (item.children?.length) {
            const arr = item.children.map(v => ({
                ...v,
                fullName: `${item.fullName},${v.name}`,
                fullKey: `${item.fullKey},${v.key}_${v.attributes.level}`,
            }));
            return {
                ...item,
                children: treeSetFullName(arr),
            };
        } else {
            return {
                ...item,
                children: undefined,
            };
        }
    });
}

// 获取根节点所有层级行政区划名称
export function getParentNames(data) {
    const obj = {};
    (function deal(data) {
        for (let i = 0; i < data.length; i++) {
            obj[data[i].fullKey] = data[i].fullName;
            if (data[i].children?.length) {
                deal(data[i].children);
            }
        }
    })(data);
    return obj;
}

// 获取各级行政区划名称
export const getDivisionName = (data, divisionId) => {
    const keyMap = {},
        valueMap = {};
    for (const key in data) {
        const keys = key.split(',');
        const values = data[key].split(',');
        const lastKey = keys.at(-1);
        const [divisionKey] = lastKey.split('_');
        if (divisionKey === divisionId) {
            keys.forEach((item, index) => {
                const [divisionKey, level] = item.split('_');
                keyMap[level] = divisionKey;
                valueMap[level] = values[index];
            });
        }
    }
    return {
        keyMap,
        valueMap,
    };
};

// 经纬度字符串转为数组
export function lngLatsStrToArr(data) {
    let arrObj = [];
    if (data !== '') {
        let args1 = data.split(';');
        for (let i = 0; i < args1.length; i++) {
            let args2 = args1[i].split(',');
            arrObj.push([args2[0], args2[1]]);
        }
    }
    return arrObj;
}

// 经纬度字符串转为数组
export function lngLatsStrToArrByPolygon(data) {
    let arrObj = [];
    if (data !== '') {
        let args1 = data.split('$');
        for (let i = 0; i < args1.length; i++) {
            let arr = [];
            if (args1[i]) {
                let args2 = args1[i].split(';');
                for (let j = 0; j < args2.length; j++) {
                    if (args2[j]) {
                        let args3 = args2[j].split(',');
                        arr.push([args3[0], args3[1]]);
                    }
                }
            }
            arr.length && arrObj.push(arr);
        }
    }
    return arrObj;
}

/**
 * 解析树数据
 * @param {[object]} param [解析对象]
 * @param {[function]} callBack [回调函数 返回一个对象，对象内包含额外属性]
 * @return {[array]} tree [树数据]
 */
export function parseTreeStructure(param, callBack, type) {
    let newParam = param;
    if (typeof param === 'string') {
        newParam = JSON.parse(newParam);
    }
    if (
        !(Object.prototype.toString.call(newParam) === '[object Object]') ||
        !('items' in newParam) ||
        !Array.isArray(newParam.items)
    ) {
        return [];
    }
    let tree = newParam.items;

    tree = (function treeProcessor(data) {
        return data.map(item => {
            let nodeItem = {
                key: type === 'role' ? item.attributes.code : item.id,
                id: type === 'staff' ? item.attributes.staffId : item.attributes.id || item.id,
                name: item.nodeType == 'user' ? item.attributes.staffName : item.name,
                nodeType: item.nodeType,
            };

            if (typeof callBack === 'function') {
                nodeItem = { ...nodeItem, ...callBack(item) };
            }
            if (item.children.length !== 0) {
                nodeItem = {
                    ...nodeItem,
                    children: treeProcessor(item.children),
                };
            }
            return nodeItem;
        });
    })(tree);

    return tree;
}

/**
 * 解析树形数据
 * @param {Array} treeData 树结构数据
 * @param {Object} options 选项
 * @param {String} [options.children] 指定子节点字段，默认读取 children
 * @param {Function} [options.renderNode] 自定义节点数据，返回一个新的节点数据
 * @param {Function} [options.filterNode] 过滤节点数据，返回true or false
 */
export function parseTreeData(treeData, options = {}) {
    const { children = 'children', renderNode, filterNode } = options;
    function dig(list) {
        const array = [];
        for (let i = 0, len = list.length; i < len; i += 1) {
            const item = list[i];
            // 若存在 renderNode，则使用自定义节点函数返回的节点数据
            const node = renderNode ? renderNode(item) : item;
            let nodeClone = { ...node };
            // 如果节点内存在子节点[children]，最终使用统一子节点字段children处理
            if (children in node) {
                // 如果子级数据字段名不为'children'，则删除节点数据内的子级数据字段
                if (children !== 'children') {
                    delete nodeClone[children];
                }
                const child = node[children];
                nodeClone = {
                    ...nodeClone,
                    children: isNotEmpty(child) ? dig(child) : undefined,
                };
            }
            if (filterNode) {
                // 若存在 filterNode 并filterNode(node) 返回 true，表示当前节点显示，false为不显示
                // 两种情况下当前节点显示。第一种，filterNode(node)返回true；第二种，子节点存在数据
                if (filterNode(node) || isNotEmpty(nodeClone.children)) {
                    array.push(nodeClone);
                }
            } else {
                array.push(nodeClone);
            }
        }
        return array;
    }
    return dig(treeData);
}

/**
 * 基础设施字段名称改成定制名称
 * @param showName
 * @returns {string|*}
 */
export function changeShowName(showName) {
    let code = getUrlParam('code');
    switch (showName) {
        case '设施类型':
            return code === 'pump' ? '供水方式' : '监测点类型';
        case '名称':
            return code === 'pump' ? '泵房名称' : '名称';
        case '编码':
            return code === 'pump' ? '泵房编码' : '编码';
        case '详细信息':
            return code === 'pump' ? '配套系统情况' : '详细信息';
        case '其他信息':
            return code === 'pump' ? '供水信息' : '其他信息';
        default:
            return showName;
    }
}

export const sortClass = (sortData, key) => {
    const groupBy = (array, f) => {
        let groups = {};
        array.forEach(o => {
            let group = JSON.stringify(f(o));
            groups[group] = groups[group] || [];
            groups[group].push(o);
        });
        return Object.keys(groups).map(group => {
            return groups[group];
        });
    };
    const sorted = groupBy(sortData, item => {
        return item[key]; // 返回需要分组的对象
    });
    return sorted;
};

export const iconsList = {
    add: './resources/images/add.png',
    edit: './resources/images/edit.png',
    delete: './resources/images/delete.png',
};
export const colorsList = {
    早高峰: '#FF4949',
    晚高峰: '#FF8724',
    早低峰: '#3590FF',
    晚低峰: '#FF4949',
    用水量: '#63DBAB',
    夜间最小流量: '#5B8FF9',
    日均小时流量: '#63DBAB',
    夜间最小流量占比: '#FF4F4F',
    夜间最小流量占比阈值: '#FFA21E',

    供水量: '#5B8FF9',
    漏损水量: '#63DBAB',
    漏损率: '#FF4F4F',
    漏损率达标值: '#FFA21E',
    漏失水量: '#63DBAB',
    漏失率: '#FF4F4F',
    漏失率达标值: '#FFA21E',
    产销差: '#FFA21E',
    产销差率: '#FF4F4F',
    售水量: '#F6C02D',

    突变流量: '#73A0FA',
    平均夜间流量: '#FF5555',
};
export const colorsBorderList = {
    早高峰: 'rgba(255, 73, 73, 0.3)',
    晚高峰: 'rgba(53, 144, 255, 0.3)',
    早低峰: 'rgba(255, 135, 36,0.3)',
    晚低峰: 'rgba(255, 73, 73,0.3)',
};
export const action = '/cloudFile/common/uploadFile';
export const thumbnailUrl = `/vortex/rest/cloud/np/file/downloadFileThumbnail?token=${getVtxToken(
    'token',
)}&outputQuality=0.5&scale=0.2&id=`;
export const downloadUrl = `/cloudFile/common/downloadFile?token=${getVtxToken('token')}&id=`;

export const handleModuleData = dataList => {
    let xAxis = [],
        series = [];
    dataList.map(item => {
        item.values.forEach(value => {
            xAxis.push(value.x);
        });
    });
    let allXAxis = [...new Set(xAxis)];

    series = dataList.map((item, index) => {
        item.newName = item.name + (item.unit ? '(' + item.unit + ')' : '');
        item.showType = item.showType || 'bar';
        item.yData = allXAxis.map(x =>
            item.values.find(value => x === value.x)?.y
                ? item.values.find(value => x === value.x)?.y
                : 0,
        );
        // item.yData = item.values.map(value => value.y));

        return item;
    });

    return {
        xAxis: [...new Set(xAxis)],
        series,
    };
};

export const getLineOrBarOption = (data, magicType = false) => {
    console.log('🚀🚀🚀 ~ getLineOrBarOption ~ data:', data);
    const colors = [
        {
            lineColor: 'rgba(19,194,194,1)',
            areaColor0: 'rgba(19,194,194,0)',
            areaColor1: 'rgba(19,194,194,0.2)',
        },
        {
            lineColor: 'rgba(138,138,255,1)',
            areaColor0: 'rgba(138,138,255,0)',
            areaColor1: 'rgba(138,138,255,0.2)',
        },
        {
            lineColor: 'rgba(255,216,69,1)',
            areaColor0: 'rgba(255,216,69,0)',
            areaColor1: 'rgba(255,216,69,0.2)',
        },
        {
            lineColor: 'rgba(253,100,97,1)',
            areaColor0: 'rgba(253,100,97,0)',
            areaColor1: 'rgba(253,100,97,0.2)',
        },
        {
            lineColor: 'rgba(71,166,255,1)',
            areaColor0: 'rgba(71,166,255,0)',
            areaColor1: 'rgba(71,166,255,0.2)',
        },
    ];

    return {
        color: colors.map(color => color.lineColor),
        grid: {
            top: 70,
            left: 70,
            right: 50,
            bottom: 50,
        },
        toolbox: {
            show: true,
            right: 10,
            feature: {
                // saveAsImage: {
                //     show: true,
                // },
                magicType: {
                    show: magicType,
                    type: ['line', 'bar'],
                    title: {
                        line: '折线图',
                        bar: '柱状图',
                    },
                },
            },
        },
        title: {
            text: '',
            textStyle: {
                fontWeight: '400',
                fontSize: '16',
            },
            left: 10,
            top: 10,
        },
        legend: {
            itemWidth: 17,
            itemHeight: 10,
            textStyle: {
                color: '#000000A5',
            },
            top: 5,
            type: 'scroll',
        },
        tooltip: {
            trigger: 'axis',
            confine: true,
        },
        xAxis: [
            {
                type: 'category',
                // boundaryGap: false,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: 'color:"#000000A5"',
                    },
                },
                axisLabel: {
                    textStyle: {
                        color: '#000000A5',
                        fontSize: 12,
                    },
                },
                axisTick: {
                    show: false,
                },
                data: data.xAxis || [],
            },
        ],
        yAxis:
            data.yAxis && data.yAxis.length
                ? data.yAxis.map(yA => ({
                    name: yA.unit || '',
                    minInterval: 1,
                    nameTextStyle: {
                        color: '#000000A5',
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#E8E8E8',
                            type: 'dashed',
                        },
                    },
                    axisLine: {
                        show: false,
                    },
                    axisLabel: {
                        color: '#000000A5',
                    },
                    axisTick: {
                        show: false,
                    },
                }))
                : [
                    {
                        name: data.unit || '',
                        minInterval: 1,
                        nameTextStyle: {
                            color: '#000000A5',
                        },
                        splitLine: {
                            lineStyle: {
                                color: '#E8E8E8',
                                type: 'dashed',
                            },
                        },
                        axisLine: {
                            show: false,
                        },
                        axisLabel: {
                            color: '#000000A5',
                        },
                        axisTick: {
                            show: false,
                        },
                    },
                ],
        series: (data.series || []).map((item, index) => ({
            type: item.showType || 'line',
            name: item.newName || item.name || '',
            data: item.yData || [],
            yAxisIndex: item.yAxisIndex >= 0 ? item.yAxisIndex : data.yAxis ? index : 0,
            animationEasing: 'linear',
            animationDuration: 2000,
            smooth: true,
            symbol: 'none',
            symbolSize: 1,
            barWidth: 10,
            itemStyle: {
                normal: {
                    lineStyle: {
                        color: colors[index % 5].lineColor,
                        width: 2,
                    },
                },
            },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                    {
                        offset: 0,
                        color: colors[index % 5].areaColor0,
                    },
                    {
                        offset: 1,
                        color: colors[index % 5].areaColor1,
                    },
                ]),
            },
        })),
    };
};

export const millisecondToTime = msd => {
    var time = parseFloat(msd) / 1000;
    if (null != time && '' != time) {
        if (time > 60 && time < 60 * 60) {
            var a =
                parseInt(time / 60.0) < 10 ? '0' + parseInt(time / 60.0) : parseInt(time / 60.0);
            var ms = parseInt((parseFloat(time / 60.0) - parseInt(time / 60.0)) * 60);
            var b = ms < 10 ? '0' + ms : ms;
            time = '00:' + a + ':' + b;
        } else if (time >= 60 * 60 && time < 60 * 60 * 24) {
            var H =
                parseInt(time / 3600.0) < 10
                    ? '0' + parseInt(time / 3600.0)
                    : parseInt(time / 3600.0);
            var ms = parseInt((parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60);
            var M = ms < 10 ? '0' + ms : ms;
            var ss = parseInt(
                (parseFloat((parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60) -
                    parseInt((parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60)) *
                60,
            );
            var S = ss < 10 ? '0' + ss : ss;
            time = H + ':' + M + ':' + S;
        } else {
            var d = parseInt(time) < 10 ? '0' + parseInt(time) : parseInt(time);
            time = '00:00:' + d;
        }
    }
    return time;
};

export const formatSeconds = value => {
    if (value === 0 || value < 1000) return '0s';
    var timestamp = parseInt(value) / 1000; // 毫秒转秒
    // 小时取余数
    const remainder = timestamp % 3600;
    // 时、分、秒
    let hour, minute, second;
    if (remainder === 0) {
        // 整除 小时
        hour = parseInt(timestamp / 3600);
    } else {
        hour = parseInt(timestamp / 3600);
        let remainderMinute = remainder % 60;
        if (remainderMinute === 0) {
            // 整除 分钟
            minute = parseInt(remainder / 60);
        } else {
            minute = parseInt(remainder / 60);
            second = parseInt(remainderMinute);
        }
    }
    let text = '';
    if (hour > 0) {
        text += hour + 'h';
    }
    if (minute > 0) {
        text += minute + 'min';
    }
    if (second > 0) {
        text += minute + 's';
    }
    return text;
};

/**
 * 判断是否是数字类型
 * @param text
 * @returns {boolean}
 */
export const isNumber = text => {
    return !Number.isNaN(Number(text));
};

export const baseMapStyles = {
    bmap: { imageryProvider: 'BaiduImageryProvider', style: 'vec' }, //百度
    tmap: { imageryProvider: 'TdtImageryProvider', style: 'vec' }, //天地矢量图
    // tmap2: { imageryProvider: 'TdtImageryProvider', style: 'img' },//天地图影像图
    amap: { imageryProvider: 'AmapImageryProvider', style: 'vec' }, //高德矢量图
};

export const handleDateType = dateType => {
    switch (dateType) {
        case 'day':
            return 'hour';
        case 'week':
        case 'month':
            return 'day';
        case 'year':
            return 'month';
        default:
            return 'hour';
            break;
    }
};

export default class Util {
    // 保留几位小数
    static computedNumber = (number = 0, length = 2, unit = '') => {
        const isDecimal = data => {
            return new RegExp(/^[0-9]+?\.[0-9]+?$/).test(data);
        };
        if (isNaN(number)) {
            return 0;
        }
        const absN = Math.abs(number);
        const percentN = absN * 100;
        const res = isDecimal(percentN);
        const data = isDecimal(absN);
        if (unit === '%') {
            if (res) {
                return Number(`${percentN.toFixed(length)}`);
            } else {
                return Number(`${percentN}`);
            }
        } else {
            return data ? Number(absN.toFixed(length)) : Number(absN);
        }
    };

    // 递归格式化工具
    static EcursiveFormat = (json, fn, leverName = 'children') => {
        return json.map(v => {
            const children = v[leverName];
            const item = fn(v);
            if (children) {
                item.children = Util.EcursiveFormat(children, fn);
            }
            return item;
        });
    };

    static isUndefined(value) {
        return typeof value === 'undefined';
    }

    static isDefined(value) {
        return typeof value !== 'undefined';
    }

    static isObject(value) {
        // http://jsperf.com/isobject4
        return value !== null && typeof value === 'object';
    }

    static isString(value) {
        return typeof value === 'string';
    }

    static isNumber(value) {
        return typeof value === 'number';
    }

    static isDate(value) {
        return toString.call(value) === '[object Date]';
    }

    static isFunction(fn) {
        return Object.prototype.toString.call(fn) === '[object Function]';
    }

    static isRegExp(value) {
        return toString.call(value) === '[object RegExp]';
    }

    static isBoolean(value) {
        return typeof value === 'boolean';
    }

    static isElement(node) {
        return !!(
            node &&
            (node.nodeName || // we are a direct element
                (node.prop && node.attr && node.find))
        ); // we have an on and find method part of jQuery API
    }

    static isArray = Array.isArray;

    /**
     * 数字转字符串
     */
    static numToString(num) {
        if (Util.isNumber(num)) {
            return String(num);
        } else {
            return num;
        }
    }

    /**
     * 获取年份
     */
    static getAllYear(num) {
        let year = new Date().getFullYear();
        let arr = [];
        for (let i = 0; i < num; i++) {
            arr.push({
                value: year - i,
                text: year - i,
            });
        }
        return arr;
    }

    /**
     * moment时间转成0点
     */
    static momentFirstTime(date) {
        date.set({
            month: 0,
            date: 1,
            hour: 0,
            minute: 0,
            second: 0,
            millisecond: 0,
        });
        return date;
    }

    /**
     * 时间转时间戳
     */
    static getTime(date) {
        let time = new Date(date.toString()).getTime();
        return time;
    }
    /**
     * @color hex
     * @return rgb
     */
    static transformRgb(color, n = 1) {
        // 16进制颜色值的正则
        let reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
        // 把颜色值变成小写
        let newColor = color.toLowerCase();
        if (reg.test(newColor)) {
            // 如果只有三位的值，需变成六位，如：#fff => #ffffff
            if (newColor.length === 4) {
                let colorNew = '#';
                for (let i = 1; i < 4; i += 1) {
                    colorNew += newColor.slice(i, i + 1).concat(newColor.slice(i, i + 1));
                }
                newColor = colorNew;
            }
            // 处理六位的颜色值，转为RGB
            let colorChange = [];
            for (let i = 1; i < 7; i += 2) {
                colorChange.push(parseInt(`0x${newColor.slice(i, i + 2)}`));
            }
            const _rgb = `rgba(${colorChange.join(',')},${n})`;
            return _rgb;
        } else {
            return newColor;
        }
    }

    /**
     * 获取数组嵌套层数
     */
    static getArrayLayer(arr) {
        return arr.reduce((maxLayer, item) => {
            return Array.isArray(item)
                ? Math.max(maxLayer, this.getArrayLayer(item) + 1)
                : maxLayer;
        }, 1);
    }
}

// 数组根据某个值分组
export const aryGroupBy = (array, key) => {
    return array.reduce((result, currentItem) => {
        // 使用 key 函数提取分组键，如果是字符串属性可以直接使用
        const groupKey = typeof key === 'function' ? key(currentItem) : currentItem[key];

        // 初始化分组数组（如果尚未创建）
        if (!result[groupKey]) {
            result[groupKey] = [];
        }

        // 将当前项添加到分组数组
        result[groupKey].push(currentItem);

        return result;
    }, {});
};

//form表单下载
export const postForm = (url, params) => {
    // 创建form元素
    // eslint-disable-next-line no-var
    var temp_form = document.createElement('form');
    // 设置form属性
    temp_form.action = url;
    temp_form.target = '_self';
    temp_form.method = 'post';
    temp_form.style.display = 'none';
    // 处理需要传递的参数
    for (const x in params) {
        let opt = document.createElement('textarea');
        opt.name = x;
        opt.value = params[x] || '';
        temp_form.appendChild(opt);
    }
    document.body.appendChild(temp_form);
    // 提交表单
    temp_form.submit();
};
export function getOperatingSystem() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (userAgent.indexOf('Windows') != -1) {
        return 'Windows';
    }
    if (userAgent.indexOf('Mac') != -1) {
        return 'Mac';
    }

    return 'unknown';
}



export const getStackOption = ({
    factorValues,
    dates = [],
    markLine = [],
    deviceName,
    showDay = true,
}) => {
    const allLetters = [
        '\u202a',
        '\u202b',
        '\u202c',
        '\u202d',
        '\u202e',
        '\u202f',
        '\u2061',
        '\u2062',
        '\u2063',
        '\u2064',
        '\u2065',
        '\u2066',
        '\u2067',
        '\u2068',
        '\u2069',
        '\u206A',
        '\u206B',
        '\u206C',
        '\u206D',
        '\u206E',
        '\u206F',
    ];

    const dateList = Object.keys(
        _.groupBy(factorValues, item => {
            return item.date.substring(0, 10);
        }),
    );

    const colors = ['#73a0fa', '#73deb3'];
    const state = _.map(_.uniqBy(factorValues, 'value'));
    const stateColor = {};
    state.forEach((v, index) => {
        stateColor[v.value] = colors[index % 2];
    });
    const option = {
        color: colors,
        grid: {
            top: '15%',
            left: 60,
            right: 25,
            bottom: 60,
        },
        tooltip: {
            trigger: 'axis',
            formatter: function (params) {
                return `${params[0].name}:${params[0].value[1]}~${params[0].value[2]}`;
            },
            position: function (point, params, dom, rect, size) {
                // 固定在顶部
                const leftSize = point[0] - size.contentSize[0];
                return [
                    point[0] + size.contentSize[0] > size.viewSize[0]
                        ? leftSize < 0
                            ? '10%'
                            : leftSize
                        : point[0],
                    '0%',
                ];
            },
        },
        legend: {
            itemWidth: 17,
            itemHeight: 10,
            textStyle: {
                color: '#000000A5',
            },
            left: 'center',
            selectedMode: false,
            data: (state || []).map(item => ({
                name: item.value,
                itemStyle: {
                    color: stateColor[item.value],
                },
            })),
        },
        dataZoom: {
            height: 10,
        },
        xAxis: [
            {
                type: 'category',
                boundaryGap: false,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: 'color:"#000000A5"',
                    },
                },
                minInterval: 1,
                axisLabel: {
                    textStyle: {
                        color: '#000000A5',
                        fontSize: 12,
                    },
                },
                axisTick: {
                    show: false,
                },
                data: dates.map((d, i) => {
                    const dayIndex = dateList.findIndex(day => day === d.substring(0, 10));
                    return showDay ? d : `${allLetters[dayIndex]}${d.substring(11)}`;
                }),
            },
        ],
        yAxis: {
            name: deviceName,
            nameLocation: 'middle',
            nameTextStyle: {
                padding: [0, 0, 16, 0],
            },
            axisLine: {
                // 坐标轴 轴线
                show: true, // 是否显示
                // symbol: ['none', 'arrow'],  // 是否显示轴线箭头
                symbolSize: [6, 6], // 箭头大小
                symbolOffset: [0, 7], // 箭头位置
                lineStyle: {
                    color: '#ccc',
                    width: 1,
                    type: 'solid',
                },
            },
            nameGap: 5,
            axisTick: {
                //y轴刻度线
                show: false,
            },
            type: 'category',
            data: [],
        },
        series: [
            ...(state || []).map(v => ({
                name: v.value,
                type: 'bar',
                data: [],
                markLine: {
                    symbol: ['none', 'none'], // 去掉箭头
                    data: (markLine || [])
                        .filter((s, i) => i !== 0)
                        .map((m, i) => {
                            const dayIndex = dateList.findIndex(
                                day => day === m.data.substring(0, 10),
                            );
                            const date = showDay ? m.data : m.data.substring(11);
                            return {
                                name: dayjs(m.data).format('YYYY-MM-DD'),
                                xAxis: `${allLetters[dayIndex]}${date}`,
                                lineStyle: {
                                    color: '#4159A7',
                                },
                                label: {
                                    position: 'end',
                                    formatter: '{b}',
                                },
                            };
                        }),
                },
            })),
            {
                type: 'custom',
                renderItem: function (params, api) {
                    let categoryIndex = api.value(0);
                    let start = api.coord([api.value(1), categoryIndex]);
                    let end = api.coord([api.value(2), categoryIndex]);
                    let height = 18;

                    return {
                        type: 'rect',
                        shape: echarts.graphic.clipRectByRect(
                            {
                                x: start[0],
                                y: start[1] - height / 2,
                                width: end[0] - start[0],
                                height: height,
                            },
                            {
                                x: params.coordSys.x,
                                y: params.coordSys.y,
                                width: params.coordSys.width,
                                height: params.coordSys.height,
                            },
                        ),
                        style: api.style(),
                    };
                },
                encode: {
                    x: [1, 2],
                    y: 0,
                },
                data: (factorValues || []).map((item, index, arr) => {
                    const day = item.date.substring(0, 10);
                    let nextDay = '';
                    if (arr[index + 1]?.date) {
                        nextDay = arr[index + 1].date.substring(0, 10);
                    }
                    const currentIndex = dateList.findIndex(d => d === day);
                    const nextIndex = dateList.findIndex(d => d === nextDay);
                    return {
                        itemStyle: {
                            normal: {
                                color: stateColor[item.value],
                            },
                        },
                        color: stateColor[item.value],
                        name: item.value,
                        label: item.value,
                        value: [
                            0,
                            showDay
                                ? item.date
                                : `${allLetters[currentIndex]}${item.date.substring(11)}`,
                            nextDay
                                ? showDay
                                    ? arr[index + 1].date
                                    : `${allLetters[nextIndex]}${arr[index + 1].date.substring(11)}`
                                : '',
                        ],
                    };
                }),
            },
        ],
    };
    return option;
};
export const getStackManyOption = ({ factorValues, dateList }) => {
    const colors = ['#73a0fa', '#73deb3'];
    const state = _.uniqBy(_.flatten(factorValues), 'value');
    const stateColor = {};
    state.forEach((v, index) => {
        stateColor[v.value] = colors[index % 2];
    });
    const xData = _.map(_.uniqBy(_.flatten(factorValues), 'date'), 'date').sort();
    return {
        color: colors,
        grid: {
            top: '15%',
            left: 60,
            right: 25,
            bottom: 60,
        },
        tooltip: {
            formatter: function (params) {
                return `${params.name}:${params.value[1]}~${params.value[2]}`;
            },
            position: function (point, params, dom, rect, size) {
                // 固定在顶部
                const leftSize = point[0] - size.contentSize[0];
                return [
                    point[0] + size.contentSize[0] > size.viewSize[0]
                        ? leftSize < 0
                            ? '10%'
                            : leftSize
                        : point[0],
                    '0%',
                ];
            },
        },
        legend: {
            itemWidth: 17,
            itemHeight: 10,
            textStyle: {
                color: '#000000A5',
            },
            left: 'center',
            selectedMode: false,
            data: (state || []).map(item => ({
                name: item.value,
                itemStyle: {
                    color: stateColor[item.value],
                },
            })),
        },
        dataZoom: {
            height: 10,
        },
        xAxis: [
            {
                type: 'category',
                boundaryGap: false,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: 'color:"#000000A5"',
                    },
                },
                minInterval: 1,
                axisLabel: {
                    textStyle: {
                        color: '#000000A5',
                        fontSize: 12,
                    },
                },
                axisTick: {
                    show: false,
                },
                data: xData,
            },
        ],
        yAxis: {
            name: '',
            axisLine: {
                // 坐标轴 轴线
                show: true, // 是否显示
                // symbol: ['none', 'arrow'],  // 是否显示轴线箭头
                symbolSize: [6, 6], // 箭头大小
                symbolOffset: [0, 7], // 箭头位置
                lineStyle: {
                    color: '#ccc',
                    width: 1,
                    type: 'solid',
                },
            },
            nameGap: 5,
            axisTick: {
                //y轴刻度线
                show: false,
            },
            type: 'category',
            data: dateList,
        },
        series: [
            ...(state || []).map(v => ({
                name: v.value,
                type: 'bar',
                data: [],
            })),
            {
                type: 'custom',
                renderItem: function (params, api) {
                    let categoryIndex = api.value(0);
                    let start = api.coord([api.value(1), categoryIndex]);
                    let end = api.coord([api.value(2), categoryIndex]);
                    let height = 18;
                    return {
                        type: 'rect',
                        shape: echarts.graphic.clipRectByRect(
                            {
                                x: start[0],
                                y: start[1] - height / 2,
                                width: end[0] - start[0],
                                height: height,
                            },
                            {
                                x: params.coordSys.x,
                                y: params.coordSys.y,
                                width: params.coordSys.width,
                                height: params.coordSys.height,
                            },
                        ),
                        style: api.style(),
                    };
                },
                encode: {
                    x: [1, 2],
                    y: 0,
                },
                data: dateList.flatMap((date, i) => {
                    return (factorValues[i] || []).map((item, index, arr) => ({
                        itemStyle: {
                            normal: {
                                color: stateColor[item.value],
                            },
                        },
                        color: stateColor[item.value],
                        name: item.value,
                        label: item.value,
                        value: [i, item.date, arr[index + 1]?.date || item.date],
                    }));
                }),
            },
        ],
    };
};

// 控制日期选择长度
export const disabledDate = current => {
    return current > dayjs().subtract(1, 'month');
};

//树
export function selectTreeDataProcessor(
    data,
    nodeTypeKey = undefined,
    nodeTypeName = undefined,
    reversal = false,
) {
    return data?.map(item => {
        const attr = {
            ...item,
            value: item.key || item.id,
            id: item.key || item.id,
            label: item.name,
            title: item.name,
            disabled: nodeTypeName
                ? reversal
                    ? item[nodeTypeKey] !== nodeTypeName
                    : item[nodeTypeKey] === nodeTypeName
                : false,
            children: null,
        };
        if (item.children && item.children.length > 0) {
            attr.children = selectTreeDataProcessor(item.children, nodeTypeKey, nodeTypeName, reversal);
        }
        return attr;
    });
}

export function selectTreeDataDistrictTreeProcessor(
    data,
    nodeTypeKey = undefined,
    nodeTypeName = undefined,
    reversal = false,
) {
    return data?.map(item => {
        const attr = {
            ...item,
            value: item.facilityId || item.id,
            id: item.facilityId || item.id,
            otherId: item.id,
            label: item?.attributes?.staffName || item.name,
            title: item?.attributes?.staffName || item.name,
            disabled: nodeTypeName
                ? reversal
                    ? item[nodeTypeKey] !== nodeTypeName
                    : item[nodeTypeKey] === nodeTypeName
                : false,
            children: null,
        };
        if (item.children && item.children.length > 0) {
            attr.children = selectTreeDataDistrictTreeProcessor(
                item.children,
                nodeTypeKey,
                nodeTypeName,
                reversal,
            );
        }
        return attr;
    });
}

export const getTreeById = (treeData, id) => {
    if (!id) return treeData;
    let treeNode = [];
    function loop(list, str) {
        list.forEach(item => {
            if (item.id === str) {
                treeNode.push(item);
            }
            if (item.children && item.children.length) {
                loop(item.children, str);
            }
        });
    }
    loop(treeData, id);
    return treeNode;
};

export const getTreeInfoById = (treeData, id) => {
    if (!id) return treeData;
    let treeInfo = [];
    function loop(list, str) {
        list.forEach(item => {
            if (item.id === str) {
                treeInfo = item;
            }
            if (item.children && item.children.length) {
                loop(item.children, str);
            }
        });
    }
    loop(treeData, id);
    return treeInfo;
};

export const getAllSonById = (treeData, id) => {
    if (!id) return [];
    let sonList = [];
    let sonTree = getTreeById(treeData, id);
    console.log(sonTree);
    function loop(list, str) {
        list.forEach(item => {
            sonList.push(item);
            if (item.children && item.children.length) {
                loop(item.children, str);
            }
        });
    }
    loop(sonTree, id);
    // sonList.unshift(sonTree?.[0])
    return sonList;
};

export const getTreeBy = (treeData, val, key) => {
    if (!val || !key) return treeData;
    let treeNode = [];
    function loop(list, valsStr, keyStr) {
        list.forEach(item => {
            if (item[keyStr] === valsStr) {
                treeNode.push(item);
            }
            if (item.children && item.children.length) {
                loop(item.children, valsStr, keyStr);
            }
        });
    }
    loop(treeData, val, key);
    return treeNode;
};

// 前端自定义搜索（树）
export function searchTree(treeList, callback) {
    const _search = (children, callback) => {
        if (Array.isArray(children)) {
            const list = [];
            for (let i = 0; i < children.length; i += 1) {
                const node = children[i];
                node.children = _search(node.children, callback);
                if (callback(node) || node.children) {
                    list.push(node);
                }
            }
            return list.length > 0 ? list : null;
        }
        return null;
    };
    if (!Array.isArray(treeList)) return null;
    if (typeof callback !== 'function') return treeList;
    let root = [{ children: treeList }];
    root = _search(root, callback);
    return root;
}
export function getObjType(obj) {
    return Object.prototype.toString.call(obj);
}
export function isArray(obj) {
    return getObjType(obj) === '[object Array]';
}
export function isString(obj) {
    return getObjType(obj) === '[object String]';
}
export function getParamterByName(name, url) {
    const urls = isString(url) ? url : window.location.href;
    let regex = new RegExp('[?&]' + name + '(=([^&#?]*)|#|&|$)');
    const result = regex.exec(urls);
    if (!isArray(result)) return null;
    if (!isString(result[2])) return null;
    return result[2];
}

// 获取树层数
export const getNodeLevel = arr => {
    if (!Array.isArray(arr)) {
        return 0;
    }
    let maxDepth = 0;
    for (const item of arr) {
        const depth = getNodeLevel(item.children);
        maxDepth = Math.max(maxDepth, depth);
    }
    return maxDepth + 1;
};

// 获取树最后一级
export const getTreeLastChildren = arr => {
    if (!Array.isArray(arr)) {
        return [];
    }
    let list = arr?.filter(it => !it.children || !it.children?.length);
    for (let item of arr) {
        let arr = getTreeLastChildren(item.children);
        list = _.concat(list, arr);
    }
    return list;
};

export const changeCoordinateSystem = (coordinate, from, to) => {
    if (!coordinate || !Array.isArray(coordinate) || !coordinate?.length) {
        return [];
    }
    let arr = coordinate?.map(it => Number(it));
    const runtimeGcoord = typeof window !== 'undefined' ? window.gcoord : undefined;
    let result = runtimeGcoord?.transform?.(arr, runtimeGcoord?.[from], runtimeGcoord?.[to]);
    return result;
};

// 操作日志固定传参
export const getOperationLog = (actionName) => {
    let menuId = sessionStorage.getItem('vtxmenuselectedKeys') || ''
    if (!menuId) return ''
    let action = {
        menuId,
        operation: actionName
    }
    return encodeURIComponent(JSON.stringify(action))
}

// 数据超过位数加单位
export const getValByDivide = (val, compulsory = false, divideNum = 10000, decimalNum = 2) => {
    let divideUnit = '';
    if (divideNum == 10000) {
        divideUnit = '万';
    }
    console.log(val)
    if (_.isNaN(Number(val))) return { num: val, str: val, unit: '' };
    if (_.divide(val, divideNum) < 1 && !compulsory)
        return { num: val, str: `${val?.toLocaleString()}`, unit: '' };
    let num = Number(_.divide(val, divideNum).toFixed(decimalNum));
    return { num: num, str: `${num?.toLocaleString()}`, unit: divideUnit };
};
