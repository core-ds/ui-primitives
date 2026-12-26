import React, { ComponentProps, ComponentType, SVGProps } from 'react';

import { MetaInfo } from './shared/config/types';

export enum Asset {
    ICONS = 'icons',
    LOGOTYPE = 'logotype',
    FLAG = 'flag',
    LOTTIE = 'lottie',
}

export enum PackName {
    GLYPH = 'glyph',
    GLYPH_26 = 'glyph-26',
    ROCKY = 'rocky',
    IOS = 'ios',
    ANDROID = 'android',
    CORP = 'corp',
    INVEST = 'invest',
    SITE = 'site',
    FLAG = 'flag',
    LOGO = 'logo',
    LOGOTYPE = 'logotype',
    LOGO_AM = 'logo-am',
    LOGO_CORP = 'logo-corp',
}

export type IconCardData = Omit<MetaInfo, 'description'> & {
    packageName: PackName;
};

export const CodeType: string[] = ['webComponent', 'webImport'] as const;

export type IconComponentType = ComponentType<ComponentProps<'svg'>>;

export type AnyIcon = Record<string, IconComponentType>;

export type RenderIconParams = IconCardData & {
    Icon: IconComponentType;
};

export enum DeprecatedType {
    DEPRECATED = 'deprecated',
    NO_REPLACE = 'no_replace',
}

export interface LottieItem {
    middle: string;
    data: unknown;
}

export type DeprecatedAsset = Partial<Record<string, { replacement: string; date: string }>>;

export type Intersect<T> = (T extends any ? (x: T) => any : never) extends (x: infer R) => any ? R : never;
