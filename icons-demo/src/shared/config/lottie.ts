import { LottieItem, PackName } from '../../types';

export const lottie = (() => {
    const store: Record<string, Record<string, LottieItem>> = {};
    const modules = import.meta.glob('../../../../lottie/*/*.json', { eager: true, import: 'default' });

    Object.entries(modules).forEach(([key, data]) => {
        const segments = key.split('/');
        const middle = segments.pop()!.replace(/\.json$/, '');
        const packageName = segments.pop()! as PackName;
        const pack: Record<string, LottieItem> = (store[packageName] = store[packageName] || {});

        pack[middle] = { middle, data };
    });

    return store as Record<PackName, Record<string, LottieItem>>;
})();
