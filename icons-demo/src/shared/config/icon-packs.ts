import { AnyIcon, IconComponentType, PackName } from '../../types';
import { importAllIcons } from '../utils';

const IconsGlyph: AnyIcon = {};
const IconsGlyph26: AnyIcon = {};
const IconsRocky: AnyIcon = {};
const IconsIos: AnyIcon = {};
const IconsAndroid: AnyIcon = {};
const IconsCorp: AnyIcon = {};
const IconsLogotype: AnyIcon = {};
const IconsFlag: AnyIcon = {};
const IconsInvest: AnyIcon = {};
const IconsSite: AnyIcon = {};
const IconsLogo: AnyIcon = {};
const IconsLogoAm: AnyIcon = {};
const IconsLogoCorp: AnyIcon = {};

importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-glyph/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsGlyph
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-glyph-26/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsGlyph26
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-rocky/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsRocky
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-ios/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsIos
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-android/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsAndroid
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-corp/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsCorp
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-logotype/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsLogotype
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-flag/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsFlag
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-invest/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsInvest
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-site/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsSite
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-logo/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsLogo
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-logo-am/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsLogoAm
);
importAllIcons(
    import.meta.glob<IconComponentType>('../../../node_modules/@alfalab/icons-logo-corp/*.js', {
        eager: true,
        import: 'default',
    }),
    IconsLogoCorp
);

export const ICONS = {
    [PackName.GLYPH]: IconsGlyph,
    [PackName.GLYPH_26]: IconsGlyph26,
    [PackName.ROCKY]: IconsRocky,
    [PackName.IOS]: IconsIos,
    [PackName.ANDROID]: IconsAndroid,
    [PackName.CORP]: IconsCorp,
    [PackName.INVEST]: IconsInvest,
    [PackName.SITE]: IconsSite,
};

export const LOGOTYPE = {
    [PackName.LOGO]: IconsLogo,
    [PackName.LOGO_AM]: IconsLogoAm,
    [PackName.LOGO_CORP]: IconsLogoCorp,
    [PackName.LOGOTYPE]: IconsLogotype,
};

export const FLAG = {
    [PackName.FLAG]: IconsFlag,
};
