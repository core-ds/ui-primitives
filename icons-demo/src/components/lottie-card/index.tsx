import React from 'react';
import { Lottie } from '@alfalab/core-components/lottie';
import { FC } from 'react';
import { LottieItem } from '../../types';

import { Card, CardProps } from '../card';
import { getLottieOptionsList } from '../option-list/OptionList';

export const LottieCard: FC<{ item: LottieItem } & Pick<CardProps, 'onSelect'>> = ({ item, onSelect }) => {
    return (
        <Card title={item.middle} onSelect={onSelect} options={getLottieOptionsList(item)}>
            {(contentClassName) => <Lottie className={contentClassName} data={item.data} />}
        </Card>
    );
};
