import { LottieItem, PackName } from '../../types';

export const lottie = (() => {
    const store: Record<string, Record<string, LottieItem>> = {};
    const context = require.context('../../../../lottie', true, /^\.\/[^/]+\/.+\.json$/);

    context.keys().forEach((key) => {
        const data = context(key);
        const segments = key.split('/');
        const middle = segments.pop()!.replace(/\.json$/, '');
        const packageName = segments.pop()! as PackName;
        const pack: Record<string, LottieItem> = (store[packageName] = store[packageName] || {});

        pack[middle] = { middle, data };
    });

    return store as Record<PackName, Record<string, LottieItem>>;
})();
