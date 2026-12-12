import { Asset, PackName } from '../../types';

type Assets = Record<Asset, { value: PackName; label: string }[]>;

export const ASSET_TO_PACKAGE_NAME: Assets = {
    icons: [
        { value: PackName.GLYPH, label: 'Glyph' },
        { value: PackName.GLYPH_26, label: 'Glyph-26' },
        { value: PackName.ROCKY, label: 'Rocky' },
        { value: PackName.IOS, label: 'iOS' },
        { value: PackName.ANDROID, label: 'Android' },
        { value: PackName.CORP, label: 'Corp' },
        { value: PackName.INVEST, label: 'Invest' },
        { value: PackName.SITE, label: 'Site' },
    ],
    logotype: [
        { value: PackName.LOGO, label: 'Logo' },
        { value: PackName.LOGO_AM, label: 'Logo-am' },
        { value: PackName.LOGOTYPE, label: 'Logotype' },
        { value: PackName.LOGO_CORP, label: 'Logo-corp' },
    ],
    flag: [{ value: PackName.FLAG, label: 'Flag' }],
    lottie: [{ value: PackName.GLYPH_26, label: 'Glyph-26' }],
};
