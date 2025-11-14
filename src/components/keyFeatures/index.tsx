import React from 'react';
import styles from '@/styles/keyFeatures.module.scss'

const KeyFeatures = () => {
    return (
        <div className={styles.keyFeaturesWrapper}>
            <div className={styles.keyFeaturesContainer}>
                <div className={styles.lineContainer}>
                    <img src="/images/Line.png" alt=" line image"/>
                </div>
                <div className={styles.keyFeaturesTitleContainer}>
                    <div className={styles.keyFeaturesTitle}>
                        <span className="text_92 color_black">Key Features</span>
                    </div>
                    <div className={styles.contextContainer}>
                        <span className="text_18">Lorem ipsum dolor sit amet consectetur. Amet in auctor in ipsum ipsum. Posuere viverra justo nunc mauris fermentum enim diam. Nulla imperdiet tristique enim id pellentesque sit in faucibus. Tincidunt non sit donec elit consectetur dignissim nibh sit.</span>
                    </div>
                </div>
                <div className={styles.mainContainer}>
                    <div className={styles.firstLineContainer}>
                        <div className={styles.firstBoxContainer}>
                            <div className={styles.textContainer}>
                                <span className="text_26  color_black">Superior video quality and broadcasting</span>
                            </div>
                            <div className={styles.imageContainer}>
                                <div className={styles.imageCartContainer1}>
                                    <img className={styles.image} src="/images/Frame%2023.png" alt=""/>
                                </div>
                                <div className={styles.imageCartContainer2}>
                                    <img className={styles.image} src="/images/image%2024.png" alt=""/>
                                </div>
                            </div>
                        </div>
                        <div className={styles.secondBoxContainer}>
                            <div className={styles.textContainer2}>
                                <span
                                    className="text_26  color_black">User-friendly interface based on UX research</span>
                            </div>
                            <div className={styles.svgContainer2}>
                                <svg width="64" height="96" viewBox="0 0 64 96" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_518_4099)">
                                        <path
                                            d="M43.3201 55.9201L53.2402 65.8401L44.7202 74.3601L34.8 64.4402L24.9201 80.0002L5.12012 26.2402L20.76 32.0002L20.8801 34.0002L26.8801 34.2402L44.3201 40.6801L46.2002 44.1601L47.6001 41.8801L58.8801 46.0402L43.3201 55.9201Z"
                                            fill="#D580FF"/>
                                        <path d="M34.8799 16H38.8799V24H34.8799V16Z" fill="#FF99FF"/>
                                        <path d="M34.8799 44H38.8799V52H34.8799V44Z" fill="#9966FF"/>
                                        <path
                                            d="M48.1895 19.8525L51.0175 22.6805L45.3615 28.3365L42.5335 25.5085L48.1895 19.8525Z"
                                            fill="#FF99FF"/>
                                        <path
                                            d="M22.7324 45.3135L28.3884 39.6575L31.2164 42.4855L25.5604 48.1415L22.7324 45.3135Z"
                                            fill="#9966FF"/>
                                        <path d="M54.8799 32V36H46.8799V32H54.8799Z" fill="#FF99FF"/>
                                        <path d="M26.8799 32V34.24L20.8799 34L20.7598 32H26.8799Z" fill="#FF99FF"/>
                                        <path
                                            d="M47.6003 41.8796L46.2004 44.1596L44.3203 40.6796L45.3603 39.6396L47.6003 41.8796Z"
                                            fill="#FF99FF"/>
                                        <path
                                            d="M22.7344 22.6885L25.5624 19.8605L31.2184 25.5165L28.3904 28.3445L22.7344 22.6885Z"
                                            fill="#FF99FF"/>
                                        <path d="M26.8799 34.24V36H18.8799V32H20.7598L26.8799 34.24Z" fill="#9966FF"/>
                                        <path
                                            d="M51.0395 45.3197L48.1998 48.1597L42.5195 42.4798L44.3197 40.6797L47.5997 41.8797L51.0395 45.3197Z"
                                            fill="#9966FF"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_518_4099">
                                            <rect width="64" height="64" fill="white" transform="translate(0 16)"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={styles.secondBoxContainer}>
                            <div className={styles.textContainer3}>
                                <span
                                    className="text_26 color_black">A highly localised multilingual user interface</span>
                            </div>
                            <div className={styles.svgContainer3}>
                                <svg width="64" height="96" viewBox="0 0 64 96" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M36 22V46L28 50H4C1.8 50 0 48.2 0 46V22C0 19.8 1.8 18 4 18H32C34.2 18 36 19.8 36 22Z"
                                        fill="#C8FA64"/>
                                    <path
                                        d="M64 50V74C64 76.2 62.2 78 60 78H32C29.8 78 28 76.2 28 74V50L36 46H60C62.2 46 64 47.8 64 50Z"
                                        fill="#4DE600"/>
                                    <path
                                        d="M24 30H28V26H20V22H16V26H8V30H12V32C12 35.24 13.1201 38.28 15.04 40.6399C13.56 41.52 11.8401 42 10 42H8V46H10C12.96 46 15.76 45.0799 18 43.44C20.24 45.0799 23.04 46 26 46H28V42H26C24.1599 42 22.44 41.52 20.96 40.6399C22.8799 38.28 24 35.24 24 32V30ZM20 32C20 34.24 19.24 36.3599 18 38C16.76 36.3599 16 34.24 16 32V30H20V32Z"
                                        fill="#4DE600"/>
                                    <path
                                        d="M46 50C41.5817 50 38 53.5815 38 58V74H42V66H50V74H54V58C54 53.5815 50.4183 50 46 50ZM42 62V58C42 55.7908 43.7908 54 46 54C48.2092 54 50 55.7908 50 58V62H42Z"
                                        fill="#C8FA64"/>
                                    <path d="M48 34V42H44V38H40V34H48Z" fill="#C8FA64"/>
                                    <path d="M16 62V54H20V58H24V62H16Z" fill="#4DE600"/>
                                    <path d="M36 46C36 48.2 34.2 50 32 50H28C28 47.8 29.8 46 32 46H36Z" fill="#00CC00"/>
                                </svg>

                            </div>
                        </div>
                    </div>
                    <div className={styles.secondLineContainer}>
                        <div className={styles.fourthBoxContainer}>
                            <div className={styles.svgContainer4}>
                                <svg width="64" height="80" viewBox="0 0 64 80" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 27.9897H48V59.9897H0V27.9897Z" fill="#4DB5FF"/>
                                    <path d="M12 35.9897H36V51.9897H12V35.9897Z" fill="#80EAFF"/>
                                    <path d="M20 39.9897L28 43.9897L20 47.9897V39.9897Z" fill="#4DB5FF"/>
                                    <path d="M64 31.9897V55.9897L48 49.5899L46 43.9897L48 38.3897L64 31.9897Z"
                                          fill="#80EAFF"/>
                                    <path d="M48 38.3896V49.5898L44 47.9897V39.9897L48 38.3896Z" fill="#3377FF"/>
                                    <path
                                        d="M40.2797 11.1898L37.2797 13.9098C37.1199 13.6698 36.9196 13.4698 36.7197 13.2699C29.7197 6.22989 18.2797 6.22989 11.2797 13.2699C11.0797 13.4699 10.8796 13.6698 10.7197 13.9098L7.71973 11.1898C7.95973 10.9498 8.19973 10.6698 8.43973 10.4298C17.0399 1.86977 30.9597 1.86977 39.5599 10.4298C39.7997 10.6698 40.0397 10.9498 40.2797 11.1898Z"
                                        fill="#80EAFF"/>
                                    <path
                                        d="M34.3198 16.5897L31.3997 19.2696C31.3198 19.1495 31.1997 19.0296 31.0798 18.9095C27.1597 15.0296 20.8398 15.0296 16.9197 18.9095C16.7998 19.0296 16.6797 19.1495 16.5998 19.2696L13.6797 16.5897C13.7998 16.4296 13.9597 16.2696 14.1198 16.1097C19.5598 10.6294 28.4397 10.6294 33.8796 16.1097C34.0397 16.2697 34.1997 16.4296 34.3198 16.5897Z"
                                        fill="#80EAFF"/>
                                    <path
                                        d="M23.9997 23.9896C24.5837 23.9896 25.0973 24.2491 25.4631 24.6483L28.4396 21.9496C28.3597 21.8695 28.3197 21.8297 28.2396 21.7496C25.9194 19.3895 22.0797 19.3895 19.7596 21.7496C19.6794 21.8297 19.6394 21.8695 19.5596 21.9496L22.5361 24.6483C22.9021 24.2492 23.4157 23.9896 23.9997 23.9896Z"
                                        fill="#80EAFF"/>
                                </svg>
                            </div>
                            <div className={styles.textContainer4}>
                                <span className="text_26 color_black">Gameplay with multiple 4K quality cameras</span>
                                <span className="text_16 color_grey">Lorem ipsum dolor sit amet consectetur  eget natoque tristique sed semper</span>
                            </div>
                        </div>

                        <div className={styles.fifthBoxContainer}>
                            <div className={styles.textContainer5}>
                                <span className="text_30 color_black">Highly trained, experienced and professional dealers</span>
                                <span className="text_16 color_grey">Lorem ipsum dolor sit amet consectetur. Nisl quis eget natoque tristique sed semper ut enim  cras leo</span>
                            </div>
                            <div className={styles.imageContainer5}>
                                <img className={styles.pokerGirlImage} src="/images/poker_girl.png" alt=" girl image"/>
                            </div>
                        </div>
                    </div>
                    <div className={styles.thirdLineContainer}>
                        <div className={styles.sixthBoxContainer}>
                            <div className={styles.svgContainer6}>
                                <svg width="80" height="96" viewBox="0 0 80 96" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_518_4364)">
                                        <path
                                            d="M32 68C20.3547 64.1182 12.5 53.2204 12.5 40.9452V22.5L32 16L51.5 22.5V40.9452C51.5 53.2204 43.6453 64.1182 32 68Z"
                                            fill="#4DE600"/>
                                        <path d="M12 60H52V72H12V60Z" fill="#C8FA64"/>
                                        <path
                                            d="M19.7998 60C23.0239 63.5769 27.2116 66.4037 32.0001 68C36.7887 66.4037 40.9762 63.5769 44.2003 60H19.7998Z"
                                            fill="#00CC00"/>
                                        <path
                                            d="M29.8573 42.8283L24.2004 37.1715L21.3721 39.9999L27.0289 45.6568L29.8573 48.4851L32.6857 45.6568L43.9994 34.343L41.1711 31.5146L29.8573 42.8283Z"
                                            fill="#C8FA64"/>
                                        <path d="M63.9997 68H40.0312V80H63.9997L59.9997 74L63.9997 68Z" fill="#4DE600"/>
                                        <path d="M23.9685 80V68H0L4 74L0 80H23.9685Z" fill="#4DE600"/>
                                        <path d="M12 68H23.9685V72H12V68Z" fill="#00CC00"/>
                                        <path d="M40.0312 68H51.9997V72H40.0312V68Z" fill="#00CC00"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_518_4364">
                                            <rect width="64" height="64" fill="white" transform="translate(0 16)"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                            <div className={styles.textContainer6}>
                                <span className="text_26 color_black">Expert responsive Risk Management</span>
                                <span className="text_16 color_grey">Lorem ipsum dolor sit amet consectetur. Nisl quis eget natoque tristique sed semper ut enim  cras leo non ipsum mattis.</span>
                            </div>
                        </div>

                        <div className={styles.seventhBoxContainer}>
                            <span className="text_26 color_black">Clients from all over <br/>the world</span>
                            <span className="text_16 color_grey">Lorem ipsum dolor sit amet consectetur. Nisl quis eget natoque tristique sed semper ut </span>
                        </div>
                        <div className={styles.eightBoxContainer}>
                            <div className={styles.imageConatiner8}>
                                <svg width="80" height="96" viewBox="0 0 80 96" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_518_4501)">
                                        <path d="M5 52H15V80H5V52Z" fill="#FF95FF"/>
                                        <path d="M0 32H24V56H0V32Z" fill="#D580FF"/>
                                        <path d="M5 52H15V56H5V52Z" fill="#9966FF"/>
                                        <path
                                            d="M56 56H52V32H56C60.4183 32 64 35.5817 64 40V48C64 52.4183 60.4183 56 56 56Z"
                                            fill="#FF95FF"/>
                                        <path d="M20 32L48 20V68L20 56V32Z" fill="#FF95FF"/>
                                        <path d="M20 32H24V56H20V32Z" fill="#9966FF"/>
                                        <path d="M48 16H56V72H48V16Z" fill="#D580FF"/>
                                        <path d="M52 32H56V56H52V32Z" fill="#9966FF"/>
                                        <path d="M4 32H8V40H4V32Z" fill="#FF95FF"/>
                                        <path d="M12 32H16V40H12V32Z" fill="#FF95FF"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_518_4501">
                                            <rect width="64" height="64" fill="white" transform="translate(0 16)"/>
                                        </clipPath>
                                    </defs>
                                </svg>


                            </div>
                            <div className={styles.textContainer8}>
                                <span className="text_26 color_black">A cutting-edge range of marketing tools</span>
                                <span className="text_16 color_grey">Lorem ipsum dolor sit amet consectetur. Nisl quis eget natoque tristique sed semper ut enim  cras leo non ipsum mattis.</span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
        ;
};

export default KeyFeatures;