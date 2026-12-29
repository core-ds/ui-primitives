import { FC, memo } from 'react';

import { TitleDesktop } from '@alfalab/core-components/typography/moderncssm';
import { InputDesktop } from '@alfalab/core-components/input/moderncssm/desktop';
import { SelectDesktop, SelectDesktopProps } from '@alfalab/core-components/select/desktop';
import { BaseOption } from '@alfalab/core-components/select/moderncssm/shared';
import { TagDesktop } from '@alfalab/core-components/tag/moderncssm/desktop';
import { MagnifierMIcon } from '@alfalab/icons-glyph/MagnifierMIcon';

import { ASSET_TO_PACKAGE_NAME } from '../../shared/constants';
import { getKeys, getPackageNameAsset } from '../../shared/utils';
import { Asset, PackName } from '../../types';

import styles from './index.module.css';
import {
    CheckboxGroupDesktop,
    CheckboxGroupDesktopProps,
} from '@alfalab/core-components/checkbox-group/moderncssm/desktop';

const ASSET_OPTIONS = getKeys(Asset).map((key) => ({
    key: Asset[key],
    content: getPackageNameAsset(Asset[key], true),
}));

export interface HeaderProps {
    value: string;
    onValueChange: (value: string) => void;
    asset: Asset;
    onAssetChange: SelectDesktopProps['onChange'];
    selectedPackages: PackName[];
    onPackageChange: (args: Parameters<NonNullable<CheckboxGroupDesktopProps['onChange']>>[1]) => void;
}

export const Header: FC<HeaderProps> = memo((props) => {
    const { value, asset, selectedPackages, onValueChange, onAssetChange, onPackageChange } = props;
    const packages = ASSET_TO_PACKAGE_NAME[asset];

    return (
        <div className={styles.header}>
            <TitleDesktop tag="h1" view="xlarge">
                Витрина ассетов
            </TitleDesktop>

            <div className={styles.searchWrapper}>
                <InputDesktop
                    value={value}
                    className={styles.searchInput}
                    placeholder="Поиск по названию"
                    block={true}
                    leftAddons={<MagnifierMIcon />}
                    clear={true}
                    onChange={(e) => onValueChange(e.target.value)}
                    onClear={() => onValueChange('')}
                />
                <div className={styles.assetSelectWrapper}>
                    <SelectDesktop
                        options={ASSET_OPTIONS}
                        selected={asset}
                        Option={BaseOption}
                        block={true}
                        placeholder="Bundle"
                        size={48}
                        onChange={onAssetChange}
                    />
                </div>
            </div>

            {packages.length > 1 && (
                <CheckboxGroupDesktop
                    onChange={(_, payload) => onPackageChange(payload)}
                    direction="horizontal"
                    type="tag"
                    className={styles.bundleGroupWrapper}
                >
                    {packages.map((assetItem) => (
                        <TagDesktop
                            key={assetItem.value}
                            name={assetItem.value}
                            checked={selectedPackages.includes(assetItem.value)}
                            shape="rectangular"
                            value={assetItem.value}
                            view="filled"
                            size={32}
                        >
                            {assetItem.label}
                        </TagDesktop>
                    ))}
                </CheckboxGroupDesktop>
            )}
        </div>
    );
});
