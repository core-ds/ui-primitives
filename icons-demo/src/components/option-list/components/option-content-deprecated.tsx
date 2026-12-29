import { FC } from 'react';
import cn from 'classnames';
import { Text } from '@alfalab/core-components/typography/moderncssm';
import { ArrowRightCurvedMIcon } from '@alfalab/icons-glyph/ArrowRightCurvedMIcon';

import styles from './option-content.module.css';

type Props = {
    text: string;
    replace: boolean;
};

export const OptionContentDeprecated: FC<Props> = ({ text, replace }) => (
    <div
        className={cn(styles.content, {
            [styles['no-replace']]: !replace,
        })}
    >
        <Text view={replace ? 'component-primary' : 'primary-small'} color={replace ? 'primary' : 'tertiary'}>
            {text}
        </Text>
        {replace && <ArrowRightCurvedMIcon className={cn(styles.icon, styles.tertiary)} />}
    </div>
);
