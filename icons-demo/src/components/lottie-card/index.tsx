import React, { useState } from 'react';
import { Lottie } from '@alfalab/core-components/lottie';
import { FC } from 'react';
import { LottieItem } from '../../types';

import { Card, CardProps } from '../card';
import { getLottieOptionsList } from '../option-list/OptionList';

export const LottieCard: FC<{ item: LottieItem } & Pick<CardProps, 'onSelect'>> = ({ item, onSelect }) => {
    const [play, setPlay] = useState(false);

    return (
        <Card
            title={item.middle}
            onSelect={onSelect}
            options={getLottieOptionsList(item)}
            onMouseEnter={() => setPlay(true)}
            onMouseLeave={() => setPlay(false)}
        >
            {(contentClassName) => <Lottie play={play} className={contentClassName} data={item.data} />}
        </Card>
    );
};
