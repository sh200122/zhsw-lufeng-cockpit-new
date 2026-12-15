import React from 'react';
import classNames from 'classnames';
import { Image } from  '@vtx/ui';
import locationIcon from '../assets/location.png';
import './index.less';

const prefix = 'co-location';
export default function(props) {
    const { text } = props;
    return (
        <div className={classNames(prefix)}>
            <Image src={locationIcon} className={classNames(`${prefix}-icon`)} />
            <div className={classNames(`${prefix}-text`)}>{text || '禄丰市'}</div>
        </div>
    );
}
