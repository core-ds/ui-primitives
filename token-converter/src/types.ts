export type Platform = 'web' | 'ios' | 'android';

export type TypographyMeta = {
    font_size: number;
    line_height: number;
    line_spacing?: number | undefined;
    font_family: string;
    font_weight: string | number;
    text_all_caps: boolean;
    letter_spacing?: number | undefined;
    text_transform?: string | undefined;
    monospace?: boolean | undefined;
};

export type ColorToken = {
    type: 'color';
    name: string;
};

export type TypographyToken = {
    type: 'typography';
    name: string;
    nameComponentTypography: string;
    nameComponentText: string;
    nameMixin: string;
    meta: TypographyMeta;
};

export type Token = ColorToken | TypographyToken;
