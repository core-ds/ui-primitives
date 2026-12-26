import { ReactNode, useRef, useState, FC, ComponentProps } from 'react';
import { Text } from '@alfalab/core-components/typography/moderncssm';
import { BaseOption, OptionsList, OptionsListProps } from '@alfalab/core-components/select/moderncssm/shared';
import cn from 'classnames';
import { Popover } from '@alfalab/core-components/popover/moderncssm';
import { useClickOutside } from '@alfalab/hooks';
import { noop } from '@alfalab/core-components/shared/moderncssm';

import styles from './index.module.css';
import defaultStyles from './default.module.css';
import invertedStyles from './inverted.module.css';

const colorsStyles = {
    default: defaultStyles,
    inverted: invertedStyles,
};

export interface CardProps
    extends Pick<OptionsListProps, 'options'>, Pick<ComponentProps<'div'>, 'onMouseEnter' | 'onMouseLeave'> {
    children?: (contentClassName: string | undefined) => ReactNode;
    title?: ReactNode;
    deprecated?: boolean;
    colors?: 'default' | 'inverted';
    onSelect?: (key: string, calue: string) => void;
    addon?: ReactNode;
}

export const Card: FC<CardProps> = ({
    children,
    title,
    deprecated,
    colors = 'default',
    options,
    onSelect,
    addon,
    ...domProps
}) => {
    const popoverRef = useRef<HTMLDivElement>(null);
    const popoverAnchorRef = useRef<HTMLDivElement>(null);
    const [popoverOpen, setPopoverOpen] = useState(false);
    const colorStyles = colorsStyles[colors];
    const openPopover = () => {
        setPopoverOpen(true);
    };
    const closePopover = () => {
        setPopoverOpen(false);
    };

    // @ts-expect-error
    useClickOutside(popoverRef, closePopover);

    return (
        <>
            <div
                {...domProps}
                ref={popoverAnchorRef}
                className={cn(styles.card, colorStyles.card)}
                onClick={openPopover}
            >
                <div className={styles.addon}>
                    {deprecated && (
                        <Text
                            tag="div"
                            view="primary-small"
                            color={`tertiary${colors === 'inverted' ? '-inverted' : ''}`}
                            className={cn(styles.deprecated, colorStyles.deprecated)}
                        >
                            deprecated
                        </Text>
                    )}
                    {addon}
                </div>
                {children?.(styles.content)}
                <Text
                    view="primary-small"
                    className={styles.title}
                    color={`secondary${colors === 'inverted' ? '-inverted' : ''}`}
                >
                    {title}
                </Text>
            </div>
            <Popover
                open={popoverOpen}
                useAnchorWidth={true}
                anchorElement={popoverAnchorRef.current || null}
                popperClassName={styles.popperClassName}
                position="bottom"
                offset={[0, 4]}
                preventFlip={false}
                ref={popoverRef}
            >
                <OptionsList
                    options={options}
                    Option={BaseOption}
                    setSelectedItems={noop}
                    toggleMenu={noop}
                    optionsListWidth="field"
                    getOptionProps={(option, index) => {
                        const { key, value } = option;

                        return {
                            Checkmark: null,
                            index,
                            option,
                            className: 'option',
                            optionsListWidth: 'field',
                            innerProps: {
                                id: key,
                                onClick: () => {
                                    onSelect?.(key, value);
                                    closePopover();
                                },
                            },
                        };
                    }}
                />
            </Popover>
        </>
    );
};
