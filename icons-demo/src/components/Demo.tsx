import { FC, useCallback, useMemo, useRef, useState } from 'react';
import cn from 'classnames';
import { useVirtualizer } from '@tanstack/react-virtual';
import copy from 'copy-to-clipboard';

import { SelectDesktopProps } from '@alfalab/core-components/select/moderncssm/desktop';
import { ToastDesktop } from '@alfalab/core-components/toast/moderncssm/desktop';

import { Asset, CodeType, DeprecatedType, PackName } from '../types';
import { BackToTopButton } from './scroll-top-button/BackToTopButton';

import { COLUMNS_AMOUNT } from '../const/columns';
import { IconCard } from './icon-card';
import { buildGrid } from './build-grid';
import { PackageName } from './package-name';
import { EmptyResult } from './empty-result';
import { Header } from './header';
import { LottieCard } from './lottie-card';

import styles from './demo.module.css';

const estimateDesktopSize = () => 192;

const Demo: FC = () => {
    const [value, setValue] = useState('');
    const [selectedPackages, setSelectedPackages] = useState<PackName[]>([]);
    const [asset, setAsset] = useState<Asset>(Asset.ICONS);
    const [toastParams, setToastParams] = useState({ open: false, text: '' });
    const scrollerRef = useRef<HTMLDivElement>(null);

    const query = value.toLowerCase();

    const handleOptionItemClick = useCallback((type: string, value: string) => {
        if (type === DeprecatedType.DEPRECATED && value) {
            setValue(value);

            const replacePackage = value.split('_')[0] as PackName;

            setSelectedPackages((prev) => (prev.includes(replacePackage) ? prev : [...prev, replacePackage]));

            return;
        }

        copy(value);

        setToastParams({
            open: true,
            text: CodeType.includes(type) ? 'Код скопирован' : 'Имя скопировано',
        });
    }, []);

    const handlePackageChange = useCallback((payload: { checked: boolean; name?: string }) => {
        if (!payload.name) return;

        const packageName = payload.name as PackName;

        setSelectedPackages((prev) =>
            payload.checked
                ? prev.includes(packageName)
                    ? prev
                    : [...prev, packageName]
                : prev.filter((item) => item !== packageName)
        );
    }, []);

    const handleAssetChange = useCallback<NonNullable<SelectDesktopProps['onChange']>>((payload) => {
        const nextAsset = payload.selected?.key as Asset;

        setSelectedPackages([]);
        setAsset(nextAsset);
    }, []);

    const grid = useMemo(() => buildGrid({ asset, selectedPackages, query }), [selectedPackages, query]);

    const virtualizer = useVirtualizer({
        count: grid.length,
        getScrollElement: () => scrollerRef.current,
        overscan: 5,
        estimateSize: estimateDesktopSize,
    });

    const items = virtualizer.getVirtualItems();

    return (
        <div className={styles.root}>
            <div ref={scrollerRef} className={styles['list-scroller']}>
                <Header
                    value={value}
                    asset={asset}
                    selectedPackages={selectedPackages}
                    onValueChange={setValue}
                    onAssetChange={handleAssetChange}
                    onPackageChange={handlePackageChange}
                />

                <div className={styles['list-scroller-inner']} style={{ height: virtualizer.getTotalSize() }}>
                    <div
                        className={styles['icons-list']}
                        style={{ transform: `translateY(${items[0]?.start ?? 0}px)` }}
                    >
                        {items.map((virtualRow) => {
                            const row = grid[virtualRow.index];
                            const isTitleRow = row.type === 'title';
                            const isIconsRow = row.type === 'icon';
                            const isEmptyRow = row.type === 'empty';
                            const isLottieRow = row.type === 'lottie';

                            return (
                                <div
                                    key={row.key}
                                    className={cn({
                                        [styles['list-package-name']]: isTitleRow,
                                        [styles['list-row']]: isIconsRow || isLottieRow,
                                        [styles[`list-row-${COLUMNS_AMOUNT}`]]: isIconsRow || isLottieRow,
                                    })}
                                    data-index={virtualRow.index}
                                    ref={virtualizer.measureElement}
                                >
                                    {isTitleRow && <PackageName packageName={row.packageName} />}
                                    {isEmptyRow && <EmptyResult />}
                                    {isIconsRow &&
                                        row.items.map(({ middle, Icon, dropDownData }) => (
                                            <IconCard
                                                key={middle}
                                                middle={middle}
                                                Icon={Icon}
                                                dropDownData={dropDownData}
                                                onOptionClick={handleOptionItemClick}
                                            />
                                        ))}
                                    {isLottieRow &&
                                        row.items.map((item) => (
                                            <LottieCard
                                                key={item.middle}
                                                item={item}
                                                onSelect={handleOptionItemClick}
                                            />
                                        ))}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <ToastDesktop
                title={toastParams.text}
                open={toastParams.open}
                onClose={() => setToastParams((prev) => ({ ...prev, open: false }))}
                style={{ left: '50%', transform: 'translateX(-53%)' }}
            />

            <BackToTopButton
                visible={items.length > 0 && items[0].index !== 0}
                onClick={() => scrollerRef.current?.scrollTo({ behavior: 'smooth', top: 0 })}
            />
        </div>
    );
};

export default Demo;
