import React, { FC } from 'react';
import { Typography } from '@alfalab/core-components/typography';
import { CopyLineMIcon } from '@alfalab/icons-glyph/CopyLineMIcon';

import styles from './option-content-copy.module.css';

type Props = {
    text: string;
};

export const OptionContentCopy: FC<Props> = ({ text }) => (
    <div className={styles.content}>
        <Typography.Text view="component-primary" color="primary">
            {text}
        </Typography.Text>

        <CopyLineMIcon className={styles.icon} />
    </div>
);
