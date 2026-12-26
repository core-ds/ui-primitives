import { Asset, PackName, Intersect } from '../../types';

export const importAllIcons = (icons: Record<string, unknown>, Module: Record<string, unknown>) => {
    debugger;
    Object.entries(icons).forEach(([key, icon]) => {
        const segments = key.split('/');
        const moduleName = segments.pop()!.replace(/\.js$/, '').replace(/^\.\//, '');

        Module[moduleName] = icon;
    });
};

export const getKeys = Object.keys as <T extends object>(obj: T) => Array<keyof Intersect<T>>;

export const formatPackageName = (packageName: PackName) => {
    if (packageName === PackName.IOS) {
        return 'iOS';
    }
    const name = packageName.toLowerCase();

    return name.charAt(0).toUpperCase() + name.slice(1);
};

export const getPackageNameAsset = (asset: Asset, ru?: boolean): string => {
    switch (asset) {
        case Asset.LOGOTYPE:
            return ru ? 'Логотипы' : 'logo';
        case Asset.FLAG:
            return ru ? 'Флажки' : 'flag';
        case Asset.ICONS:
            return ru ? 'Иконки' : 'glyph';
        case Asset.LOTTIE:
            return ru ? 'Лотти' : 'lottie';
    }
};
