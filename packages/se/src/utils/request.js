import axios from 'axios';
// 安装axios的同时会同步安装qs包 https://www.npmjs.com/package/qs
import qs from 'qs';
import isObject from 'lodash/isObject';
import pickBy from 'lodash/pickBy';
import { message } from 'antd';
import { trim, getVtxToken, getSignature } from '@vtx/utils';
const tenantId = getVtxToken('tenantId');
// 默认30秒超时
const SECOND = 30;
const MILL_SECOND = 1000;

/**
 * 基于 axios 封装的请求封装
 * axios文档 http://www.axios-js.com/zh-cn/docs/
 * 支持 Get 和 Post 请求
 */
class Http {
    constructor(options) {
        // 创建axios实例
        this.instance = this._createAxios(options);
    }

    // 初始化
    _createAxios(options) {
        const token = getVtxToken('token');
        // 创建实例
        let instance = axios.create({
            // `timeout` 指定请求超时的毫秒数(0 表示无超时时间)
            // 如果请求话费了超过 `timeout` 的时间，请求将被中断
            timeout: MILL_SECOND * SECOND,
            headers: {
                Authorization: token ? `Bearer ${token}` : '',
                'Cache-Control': 'no-cache',
            },
            ...options,
        });
        instance.interceptors.response.use(this._responseHandler, this._errorHandler);
        return instance;
    }

    /**
     * get 请求
     * @param {*} url
     * @param {*} options {body}
     */
    get(url, options = {}) {
        const { body = {}, filterEmpty = true, headers: extraHeaders = {} } = options;

        // 过滤掉值为 '' || undefined || null 的对象属性
        const postData = isObject(body)
            ? pickBy(trim(body), function (value) {
                    if(filterEmpty){
                        return value !== '' && value !== undefined && value !== null;
                    }else{
                        return true
                    }
              })
            : {};
        const headers = {
            ...getSignature(
                postData,
                undefined,
                url.indexOf('?') > -1 ? url.split('?')[1] : undefined,
            ),
            ...extraHeaders,
        };
        return this.instance.get(url, {
            params: {
                ...postData,
            },
            headers,
        });
    }

    /**
     * post 请求
     * @param {*} url
     * @param {*} options
     */
    post(url, options = {}) {
        const { body = {}, extraHeader = {}, filterEmpty = true, headers: customHeaders = {} } = options;
        const ExceptNullBody = pickBy(trim(body), function (value) {
            if(filterEmpty){
                return value !== '' && value !== undefined && value !== null;
            }else{
                return true
            }
        });
        let data = isObject(body) ? qs.stringify(ExceptNullBody) : trim(JSON.parse(body));
        const headers = {
            ...getSignature(
                isObject(body) ? ExceptNullBody : {},
                undefined,
                isObject(body) ? undefined : body,
            ),
            ...customHeaders,
        };
        if (extraHeader && extraHeader.msg) {
            headers.operation = JSON.stringify({
                menuId: sessionStorage.getItem('vtxmenuselectedKeys'),
                operation: encodeURIComponent(extraHeader.msg),
            });
        }
        return this.instance.post(url, data, {
            headers,
        });
    }

    /**
     * post JSON 请求
     * @param {*} url
     * @param {*} options
     */
    postJson(url, options = {}) {
        const { body = {}, extraHeader = {}, headers: customHeaders = {} } = options;
        const payload = isObject(body) ? trim(body) : body;
        const jsonBody = isObject(payload) ? JSON.stringify(payload) : String(payload);
        const headers = {
            'Content-Type': 'application/json;charset=UTF-8',
            ...getSignature({}, undefined, jsonBody),
            ...customHeaders,
        };
        if (extraHeader?.msg) {
            headers.operation = JSON.stringify({
                menuId: sessionStorage.getItem('vtxmenuselectedKeys'),
                operation: encodeURIComponent(extraHeader.msg),
            });
        }
        return this.instance.post(url, isObject(payload) ? payload : JSON.parse(jsonBody), {
            headers,
        });
    }

    /**
     * post 请求数据中台
     * @param {*} url
     * @param {*} options
     */
    postDataCenter(options = {}) {
        const { body = {}, extraHeader = {} } = options;
        let headers = {
            tenantId: tenantId,
            'Content-Type': 'application/json;charset=UTF-8',
        };
        if (extraHeader) {
            headers['operation'] = extraHeader.msg;
        }
        return this.instance.post(
            `/cloud/sjzt-reborn/api/v101/dataSet/execute/${body.code}`,
            {
                ...body,
                parameters: body?.parameters
                    ? {
                          ...body.parameters,
                          tenantId,
                      }
                    : {},
            },
            {
                headers: headers,
            },
        );
    }

    /**
     * 响应数据的处理
     * @param {*} response
     */
    _responseHandler(response) {
        const { status, data, statusText } = response;
        if (status >= 200 && status < 300) {
            if (data.result === 0) {
                return data;
            } else {
                message.error(data.msg || '请求信息错误');
                return;
            }
        }
        const error = new Error(statusText);
        error.response = response;
        throw error;
    }

    /**
     * 请求错误处理
     * @param {*} error
     */
    _errorHandler(error) {
        if (error.response) {
            let msg;
            switch (error.response.status) {
                case 404:
                    msg = '接口请求不存在！错误码【404】。';
                    break;
                case 500:
                    msg = '服务端应用接口异常！错误码【500】。';
                    break;
                default:
                    msg = '请求错误，请检查或刷新重试！';
                    break;
            }
            message.error(msg);
        } else {
            message.error('服务不可用');
        }
    }

    // 获取实例
    getInstance() {
        return this.instance;
    }
}

const http = new Http();
export default http;

export function fetchCenterData(params = {}) {
    return new Promise((resolve, reject) => {
        http.postDataCenter({ body: params }).then((res) => {
            if (res?.result == 0) {
                resolve(res);
            }
        });
    });
}
