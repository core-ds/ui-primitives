import deprecatedIcons from '../config/deprecated-icons.json';
import deprecatedLogos from '../config/deprecated-logos.json';
import deprecatedFlags from '../config/deprecated-flags.json';
import { DeprecatedAsset } from '../../types';

export const ALL_DEPRECATED_ICONS: DeprecatedAsset = {
    ...(deprecatedIcons satisfies DeprecatedAsset),
    ...(deprecatedLogos satisfies DeprecatedAsset),
    ...(deprecatedFlags satisfies DeprecatedAsset),
};
