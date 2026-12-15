import { useIntl } from 'umi';

export function useTranslation() {
    const intl = useIntl();
    const t = (id, values) => {
        return intl.formatMessage({ id }, values);
    };
    return { t };
}

export function translationConst(lists) {
    // 递归options
    function loopOptions(options) {
        return options?.map((opt) => {
            if (typeof opt === 'object') {
                return {
                    ...opt,
                    ...opt.label ? {
                        label: translationText(opt.label),
                    } : {},
                    ...opt.title ? {
                        title: translationText(opt.title),
                    } : {},
                    ...opt.name ? {
                        name: translationText(opt.name),
                    } : {},
                    ...opt.unit ? {
                        unit: translationText(opt.unit),
                    } : {},
                    ...opt.text ? {
                        text: translationText(opt.text),
                    } : {},
                    ...Array.isArray(opt.options) ? {
                        options: loopOptions(opt.options)
                    } : {},
                    ...Array.isArray(opt.items) ? {
                        items: loopOptions(opt.items)
                    } : {},
                }
            }
            return opt;
        }) || []
    }
    return loopOptions(lists)
}

export function translationText(text) {
    if (typeof text !== 'string') {
        return text
    }
    const { t } = useTranslation();
    const re = /t\('([a-zA-Z0-9\-_]+)'\)/;

    if (re.test(text)) {
        const key = RegExp.$1;          // 取出捕获组
        const labelKey = text.replace(re, key);
        return t(labelKey)
    }
    return text

}

export function getT(intl) {
    const t = (id, values) => {
        return intl.formatMessage({ id }, values);
    };
    return { t };
}