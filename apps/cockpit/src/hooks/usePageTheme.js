import { useEffect } from 'react';
import { getUrlParam } from '@vtx/utils';

export function isDarkTheme() {
    const theme = getUrlParam('theme');
    const dark = getUrlParam('dark');
    return theme === 'dark' || dark === '1' || dark === 'true';
}

export default function usePageTheme() {
    useEffect(() => {
        if (isDarkTheme()) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
        return () => {
            document.body.classList.remove('dark');
        };
    }, []);
}
