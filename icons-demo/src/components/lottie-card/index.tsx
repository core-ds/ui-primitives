import React, { MouseEventHandler, useState } from 'react';
import { Lottie } from '@alfalab/core-components/lottie';
import { FC } from 'react';
import { LottieItem } from '../../types';
import cn from 'classnames';

import { Card, CardProps } from '../card';
import { getLottieOptionsList } from '../option-list/OptionList';
import styles from './index.module.css';
import defaultStyles from './default.module.css';
import invertedStyles from './inverted.module.css';
import { DEPRECATED_LOTTIE } from '../../shared/helpers';

const colorsStyles = {
    default: defaultStyles,
    inverted: invertedStyles,
};

const PauseIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10ZM6.5 6H8.5V14H6.5V6ZM11.5 6H13.5V14H11.5V6Z"
            fill-rule="evenodd"
            clip-rule="evenodd"
            fill="currentColor"
            fill-opacity="0.38"
        />
    </svg>
);

const PlayIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM14.0551 10.6335L8.57907 13.8512C7.98586 14.1999 7.5 13.9144 7.5 13.2178V6.78231C7.5 6.08508 7.98586 5.80025 8.57907 6.14887L14.0551 9.36724C14.6483 9.7146 14.6483 10.2849 14.0551 10.6335Z"
            fill-rule="evenodd"
            clip-rule="evenodd"
            fill="currentColor"
            fill-opacity="0.38"
        />
    </svg>
);

export const LottieCard: FC<{ item: LottieItem } & Pick<CardProps, 'onSelect'>> = ({ item, onSelect }) => {
    const [play, setPlay] = useState(false);
    const colors = item.middle.endsWith('_white') ? 'inverted' : 'default';
    const colorStyles = colorsStyles[colors];
    const togglePlay: MouseEventHandler<HTMLButtonElement> = (event) => {
        event.stopPropagation();

        setPlay((prevPlay) => !prevPlay);
    };

    return (
        <Card
            colors={colors}
            title={item.middle}
            onSelect={onSelect}
            options={getLottieOptionsList(item)}
            addon={
                <button className={cn(styles['play-pause-btn'], colorStyles['play-pause-btn'])} onClick={togglePlay}>
                    {play ? <PauseIcon /> : <PlayIcon />}
                </button>
            }
            deprecated={DEPRECATED_LOTTIE.hasOwnProperty(item.middle)}
        >
            {(contentClassName) => (
                <Lottie
                    play={play}
                    className={contentClassName}
                    data={item.data}
                    onIterationChange={() => {
                        setPlay(false);
                    }}
                />
            )}
        </Card>
    );
};
