import { Text } from '@alfalab/core-components/typography/moderncssm';

import styles from './index.module.css';

export const EmptyResult = () => {
    return (
        <Text tag="div" view="primary-small" color="secondary" className={styles.text}>
            Ничего не нашлось, попробуйте изменить запрос
        </Text>
    );
};
