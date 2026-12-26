import { FC } from 'react';
import { Text } from '@alfalab/core-components/typography/moderncssm';
import { CopyLineMIcon } from '@alfalab/icons-glyph/CopyLineMIcon';

import styles from './option-content.module.css';

type Props = {
    text: string;
};

export const OptionContentCopy: FC<Props> = ({ text }) => (
    <div className={styles.content}>
        <Text view="component-primary" color="primary">
            {text}
        </Text>

        <CopyLineMIcon className={styles.icon} />
    </div>
);
