import i18next from 'i18next';

const t = (...args) => {
    const key = args[0];
    const options = args[1];

    let text = i18next.t(key, options) as unknown as string;
    if (typeof text === 'string' && text.length === 0) {
        text = i18next.t(key, { ...options, lng: 'en' }) as unknown as string;
    }

    return text;
};

interface TranslateOptions {
    lng?: string;
    defaultValue?: string;
}

const _ = (value: string = '', options: TranslateOptions = {}): string => {
    options.defaultValue = value;

    let text = i18next.t(value, options);
    if (typeof text !== 'string' || text.length === 0) {
        text = i18next.t(value, { ...options, lng: 'en' });
    }

    return text;
};

const clearCookies = () => {
    window.document.cookie
        .split(';')
        .forEach((cookie) => {
            document.cookie = `${cookie.replace(/(.+=)([\s\S]*)/ig, '$1').trim()};expires=Thu, 01 Jan 1970 00:00:00 GMT`;
        });
};

export default {
    t,
    _,
    clearCookies
};
