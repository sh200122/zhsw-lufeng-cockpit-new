import React, { useState, useEffect } from 'react';
import weatherIcon from './assets/icon.json';
import classNames from 'classnames';
import './index.less';

const prefix = 'co-weather';
export default function() {
    const [weather, setWeather] = useState({
        condTxt: '晴',
        tmp: 30
    });

    useEffect(() => {
        // getWeather();
    }, []);

    // const getWeather = () => {
    //     const url = `/cloud/management/api/v101/weather/getTenantWeather`;
    //     return getDataAndSetState({ url, method: 'sjztPost' }, setWeather, {
    //         init: [],
    //     });
    // };

    let wIcon = '';
    if (weather.condTxt) {
        wIcon = weatherIcon[weather.condTxt];
    }
    let imgSrc = '';
    if (weather.condTxt && wIcon) {
        if (wIcon.image1) {
            imgSrc = require(`./assets/${wIcon.image1}`);
        } else {
            let img = weatherIcon['无天气类型'].image1;
            imgSrc = require(`./assets/${img}`);
        }
    } else {
        let img = weatherIcon['无天气类型'].image1;
        imgSrc = require(`./assets/${img}`);
    }

    return (
        <div className={classNames(prefix)}>
            <img src={imgSrc} alt="" />
            <div className={classNames(`${prefix}-text`)}>{weather.condTxt}</div>
            <div className={classNames(`${prefix}-temperature`)}>{weather.tmp}℃</div>
        </div>
    );
}
