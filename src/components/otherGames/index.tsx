import React from 'react';
import styles from '@/styles/otherGames.module.scss'

const OtherGames = () => {
    return (
        <div className={styles.otherGamesWrapper}>
            <div className={styles.backgroundImage}></div>
            <div className={styles.otherGamesContainer}>
                <div className={styles.positionedContainer}></div>
                <div className={styles.headerContainer}>
                    <div className={styles.otherGamesHeaderContainer}>
                        <span className="text_92 color_black">Other Games</span>
                        <div className={styles.arrowContainer}>
                            <svg width="56" height="56" viewBox="0 0 56 56" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <rect width="56" height="56" rx="28" fill="white"/>
                                <rect x="0.5" y="0.5" width="55" height="55" rx="27.5" stroke="#999999"
                                      stroke-opacity="0.2"/>
                                <path d="M28 20L20 28L28 36" stroke="black"/>
                                <path d="M20 28L36 28" stroke="black"/>
                            </svg>
                            <svg width="56" height="56" viewBox="0 0 56 56" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <rect width="56" height="56" rx="28" fill="white"/>
                                <rect x="0.5" y="0.5" width="55" height="55" rx="27.5" stroke="#999999"
                                      stroke-opacity="0.2"/>
                                <path d="M28 36L36 28L28 20" stroke="black"/>
                                <path d="M36 28L20 28" stroke="black"/>
                            </svg>
                        </div>
                    </div>

                    <div className={styles.rouletteContainer}>
                        <div className={styles.blockContainer}>
                            <div className={styles.imageContainer}>
                                <img src="/images/first-block.png" alt=" baccarat image"/>
                            </div>
                            <div className={styles.boxContainer}>
                                <span className="text_22 color_grey">Baccarat</span>
                                <svg width="20" height="23" viewBox="0 0 20 23" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.25 20.2916L13.75 12.7916L6.25 5.29163" stroke="#CCCCCC"
                                          stroke-width="1.66667"/>
                                </svg>
                            </div>
                        </div>
                        <div className={styles.blockContainer}>
                            <div className={styles.imageContainer}>
                                <img src="/images/second-block.png" alt=" baccarat image"/>
                            </div>
                            <div className={styles.boxContainer}>
                                <span className="text_22 color_grey">Auto Roulette</span>
                                <svg width="20" height="23" viewBox="0 0 20 23" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.25 20.2916L13.75 12.7916L6.25 5.29163" stroke="#CCCCCC"
                                          stroke-width="1.66667"/>
                                </svg>
                            </div>
                        </div>
                        <div className={styles.blockContainer}>
                            <div className={styles.imageContainer}>
                                <img src="/images/third-block.png" alt=" baccarat image"/>
                            </div>
                            <div className={styles.boxContainer}>
                                <span className="text_22 color_grey">European Roulette</span>
                                <svg width="20" height="23" viewBox="0 0 20 23" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.25 20.2916L13.75 12.7916L6.25 5.29163" stroke="#CCCCCC"
                                          stroke-width="1.66667"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div className={styles.bottomSideContainer}>
                        <div className={styles.textContainer}>
                            <span className="text_30 color_grey">Let's turn on the</span>
                            <span className="text_216 color_grey_gradient">Live</span>
                            <span className="text_18 color_grey">Lorem ipsum dolor sitd amet consectetur. Nisl quis
                                natoque tristique sed semper ut enim</span>
                        </div>
                        <button className="btnLarge">Contact us</button>
                    </div>

                </div>
            </div>
        </div>

    );
};

export default OtherGames;