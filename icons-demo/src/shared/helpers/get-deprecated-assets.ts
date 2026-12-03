import deprecatedIcons from '../config/deprecated-icons.json';
import deprecatedLogos from '../config/deprecated-logos.json';
import deprecatedFlags from '../config/deprecated-flags.json';
import { DeprecatedAsset } from '../../types';

export const getDeprecatedAssets = (): DeprecatedAsset => {
    return {
        ...(deprecatedIcons satisfies DeprecatedAsset),
        ...(deprecatedLogos satisfies DeprecatedAsset),
        ...(deprecatedFlags satisfies DeprecatedAsset),
    };
};
