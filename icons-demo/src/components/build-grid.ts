import { FC, SVGProps } from 'react';

import { Asset, IconCardData, PackName, LottieItem, Intersect, AnyIcon } from '../types';
import { getDeprecatedAssets } from '../shared/helpers';
import { MetaInfo } from '../shared/config/types';
import { getKeys } from '../shared/utils';
import { ICON_META_FILES, ICONS } from '../shared/config';
import { COLUMNS_AMOUNT } from '../const/columns';
import { lottie } from '../shared/config/lottie';
import { FLAG, LOGOTYPE } from '../shared/config/icon-packs';
import { PackageName } from './package-name';

const ALL_DEPRECATED_ASSETS = getDeprecatedAssets();

type IconGridItem = {
    middle: MetaInfo['middle'];
    packageName: PackName;
    Icon: FC<SVGProps<SVGSVGElement>>;
    dropDownData: IconCardData;
    key: string;
};

type GridRow =
    | {
          type: 'title';
          key: string;
          packageName: PackName;
      }
    | {
          type: 'icon';
          key: string;
          items: IconGridItem[];
      }
    | {
          type: 'empty';
          key: string;
      }
    | {
          type: 'lottie';
          key: string;
          items: LottieItem[];
      };

const chunkItems = <T>(items: T[], size: number) =>
    items.reduce<T[][]>((rows, item, index) => {
        const rowIndex = Math.floor(index / size);

        if (!rows[rowIndex]) {
            rows[rowIndex] = [];
        }

        rows[rowIndex].push(item);

        return rows;
    }, []);

export const buildGrid = ({
    asset,
    selectedPackages,
    query,
}: {
    asset: Asset;
    selectedPackages: PackName[];
    query: string;
}): GridRow[] => {
    let grid: GridRow[];

    if (asset === Asset.LOTTIE) {
        grid = getKeys(lottie).flatMap((packageName) => {
            if (selectedPackages.length > 0 && !selectedPackages.includes(packageName)) {
                return [];
            }

            const pack = lottie[packageName];
            const results = Object.values(pack).filter(({ middle }) => {
                return !query || middle.includes(query);
            });

            if (!results.length) {
                return [];
            }

            return [
                ...(selectedPackages.length === 0 || selectedPackages.length > 1
                    ? [
                          {
                              type: 'title',
                              key: `title-${packageName}`,
                              packageName,
                          } satisfies GridRow,
                      ]
                    : []),
                ...chunkItems(results, COLUMNS_AMOUNT).map(
                    (items, index) =>
                        ({
                            type: 'lottie',
                            key: `${packageName}-row-${index}`,
                            items,
                        }) satisfies GridRow
                ),
            ];
        });
    } else {
        const dataSource = (() => {
            switch (asset) {
                case Asset.ICONS:
                    return ICONS;
                case Asset.LOGOTYPE:
                    return LOGOTYPE;
                case Asset.FLAG:
                    return FLAG;
            }
        })();

        grid = Object.entries(dataSource).flatMap((entry) => {
            const [packageName, pack] = entry as [keyof Intersect<typeof dataSource>, AnyIcon];

            if (selectedPackages.length > 0 && !selectedPackages.includes(packageName)) {
                return [];
            }

            const icons = getKeys(pack)
                .filter((reactIconName) => {
                    const iconName = reactIconName.toLowerCase();
                    const { description, middle } = ICON_META_FILES[packageName][reactIconName];

                    return !query || iconName.includes(query) || middle.includes(query) || description.includes(query);
                })
                .map<IconGridItem>((reactIconName) => {
                    const { description, middle, ...rest } = ICON_META_FILES[packageName][reactIconName];

                    return {
                        middle,
                        packageName,
                        Icon: pack[reactIconName],
                        dropDownData: {
                            packageName,
                            middle,
                            ...rest,
                        },
                        key: `${packageName}-${middle}`,
                    };
                })
                .sort((a, b) => {
                    if (ALL_DEPRECATED_ASSETS[a.middle]) {
                        return 1;
                    }

                    if (ALL_DEPRECATED_ASSETS[b.middle]) {
                        return -1;
                    }

                    return 0;
                });

            if (!icons.length) {
                return [];
            }

            return [
                ...(selectedPackages.length === 0 || selectedPackages.length > 1
                    ? [
                          {
                              type: 'title',
                              key: `title-${packageName}`,
                              packageName,
                          } satisfies GridRow,
                      ]
                    : []),
                ...chunkItems(icons, COLUMNS_AMOUNT).map(
                    (items, index) =>
                        ({
                            type: 'icon',
                            key: `${packageName}-row-${index}`,
                            items,
                        }) satisfies GridRow
                ),
            ];
        });
    }

    return query && grid.length === 0 ? [{ type: 'empty', key: 'empty-result' }] : grid;
};
