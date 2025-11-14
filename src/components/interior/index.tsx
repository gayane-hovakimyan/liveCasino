import React from 'react';
import styles from '@/styles/interior.module.scss'

const Interior = () => {
    return (
        <div className={styles.interiorWrapper}>
            <div className={styles.interiorContainer}>
                <div className={styles.absoluteImageContainer}>
                    <div className={styles.headerContainer}>
                        <div className={styles.imageContainer}>
                            <img className={styles.interiorImage} src="/images/interior2.png" alt=" interior image"/>
                        </div>
                        <div className={styles.interiorHeaderContainer}>
                            <span className="text_92">Interior</span>
                        </div>

                    </div>
                    <div className={styles.middleContextContainer}>
                        <div className={styles.textContainer}>
                            <svg width="64" height="4" viewBox="0 0 64 4" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <rect opacity="0.4" width="64" height="4" fill="url(#paint0_linear_518_5820)"/>
                                <defs>
                                    <linearGradient id="paint0_linear_518_5820" x1="0" y1="4" x2="64" y2="4"
                                                    gradientUnits="userSpaceOnUse">
                                        <stop stop-color="white" stop-opacity="0"/>
                                        <stop offset="1" stop-color="white"/>
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span
                                className="text_30 liner_gradient2">Vivamus egestas <br/>est vitae cursus <br/>
                                dictum sapien nisi <br/> consectetur </span>
                        </div>
                        <div className={styles.interior}>
                            <img className={styles.interiorImage2} src="/images/interior1.png"
                                  alt="interior second image"/>
                        </div>
                    </div>
                </div>
                <div className={styles.bottomSideContainer}>
                    <div className={styles.leftSideContainer}>
                        <div className={styles.interiorImage3}>
                            <img src="/images/interior3.png" alt=" interior thisrd image"/>
                        </div>
                        <div className={styles.textContainer3}>
                            <span className="text_40">Nulla adipiscing feugiat elit amet nunc. <span className="text_40 color_grey">Adipiscing egestas enim consectetur justo nisl duis.</span></span>
                        </div>
                    </div>


                    <div className={styles.rightSideBottom}>
                        <div className={styles.textContainer4}>
                            <span className="text_18">Lorem ipsum dolor sit amet  consectetur. Nisl quis eget natoque tristique sed semper ut enim  cras leo non ipsum mattis.</span>
                        </div>
                        <div className={styles.imageContainer4}>
                            <img src="/images/interior4.png" alt="interior fourth image"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Interior;