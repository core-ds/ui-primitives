import React from 'react';
import { Lottie } from '@alfalab/core-components/lottie';
import { Text } from '@alfalab/core-components/typography';
import { FC } from 'react';
import { LottieItem } from '../../types';

import styles from './index.module.css';

export const LottieCard: FC<{ item: LottieItem }> = ({ item }) => {
    return (
        <div className={styles.card}>
            <Lottie className={styles.lottie} data={item.data} />
            <Text view="primary-small" className={styles.name} color="secondary">
                {item.middle}
            </Text>
        </div>
    );
};
