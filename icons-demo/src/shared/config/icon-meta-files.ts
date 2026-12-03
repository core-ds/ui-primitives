import glyph from './meta_glyph.json';
import glyph26 from './meta_glyph-26.json';
import rocky from './meta_rocky.json';
import ios from './meta_ios.json';
import android from './meta_android.json';
import corp from './meta_corp.json';
import invest from './meta_invest.json';
import site from './meta_site.json';
import flag from './meta_flag.json';
import logo from './meta_logo.json';
import logotype from './meta_logotype.json';
import logo_am from './meta_logo-am.json';
import logo_corp from './meta_logo-corp.json';

import { PackName } from '../../types';
import { MetaInfo } from './types';

export const ICON_META_FILES: Readonly<Record<string, Record<string, MetaInfo>>> = {
    [PackName.GLYPH]: glyph,
    [PackName.GLYPH_26]: glyph26,
    [PackName.ROCKY]: rocky,
    [PackName.IOS]: ios,
    [PackName.ANDROID]: android,
    [PackName.CORP]: corp,
    [PackName.INVEST]: invest,
    [PackName.SITE]: site,
    [PackName.FLAG]: flag,
    [PackName.LOGO]: logo,
    [PackName.LOGOTYPE]: logotype,
    [PackName.LOGO_AM]: logo_am,
    [PackName.LOGO_CORP]: logo_corp,
};
