import React, { FC, memo } from 'react';
import cn from 'classnames';

import { IconCardData, PackName, RenderIconParams } from '../../types';
import { MetaInfo } from '../../shared/config/types';
import { ALL_DEPRECATED_ICONS } from '../../shared/helpers';

import { Card } from '../card';
import { getOptionsList } from '../option-list/OptionList';

import styles from './index.module.css';
import defaultStyles from './default.module.css';
import invertedStyles from './inverted.module.css';

const colorsStyles = {
    default: defaultStyles,
    inverted: invertedStyles,
};

interface Props extends Pick<MetaInfo, 'middle'>, Pick<RenderIconParams, 'Icon'> {
    dropDownData: IconCardData;
    onOptionClick: (key: string, value: string) => void;
}

export const IconCard: FC<Props> = memo(({ middle, Icon, dropDownData, onOptionClick }) => {
    const colors = middle.endsWith('_white') ? 'inverted' : 'default';
    const colorStyles = colorsStyles[colors];
    const deprecated = ALL_DEPRECATED_ICONS.hasOwnProperty(middle);

    return (
        <Card
            title={middle}
            deprecated={deprecated}
            colors={colors}
            onSelect={onOptionClick}
            options={getOptionsList(dropDownData)}
        >
            {(contentClassName) => <Icon className={cn(contentClassName, { [colorStyles.deprecated]: deprecated })} />}
        </Card>
    );
});
