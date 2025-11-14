import React from 'react';
import styles from '@/styles/liveStreaming.module.scss'

const LiveStreaming = () => {
    return (
        <div className={styles.streamingWrapper}>
            <div className={styles.streamingContainer}>
                <div className={styles.bottomSide}></div>
                <div className={styles.pokerSideContainer}>
                    <div className={styles.imageContainer}>
                        <div className={styles.mainImage}>
                            <div className={styles.firstImage}></div>
                            <div className={styles.secondImage}></div>
                            <img className={styles.gif2} src="/images/gif2.gif" alt="video casino"/>
                            <div className={styles.svgContainer}>
                                <svg width="73" height="32" viewBox="0 0 73 32" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <rect width="73" height="32" rx="16" fill="white"/>
                                    <circle cx="16.9997" cy="16" r="4.16667" fill="#D31E01"/>
                                    <path
                                        d="M28.8849 21V10.8182H31.0376V19.2251H35.4027V21H28.8849ZM38.981 10.8182V21H36.8283V10.8182H38.981ZM42.5916 10.8182L45.0526 18.554H45.147L47.6129 10.8182H49.9993L46.4893 21H43.7152L40.2003 10.8182H42.5916ZM51.2248 21V10.8182H58.0856V12.593H53.3775V15.0192H57.7326V16.794H53.3775V19.2251H58.1055V21H51.2248Z"
                                        fill="#D31E01"/>
                                </svg>
                                <svg width="80" height="32" viewBox="0 0 80 32" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <foreignObject x="0" y="0" width="0" height="0">
                                        <div></div>
                                    </foreignObject>
                                    <g data-figma-bg-blur-radius="10">
                                        <rect width="80" height="32" rx="16" fill="black" fillOpacity="0.2"/>
                                        <path
                                            d="M32 18.1667C32 18.6667 31 19 29.8333 19.1667C29.0833 17.75 27.5833 16.6667 25.8333 15.9167C26 15.6667 26.1667 15.5 26.3333 15.25H27C29.5833 15.1667 32 16.75 32 18.1667ZM17.6667 15.1667H17C14.4167 15.1667 12 16.75 12 18.1667C12 18.6667 13 19 14.1667 19.1667C14.9167 17.75 16.4167 16.6667 18.1667 15.9167L17.6667 15.1667ZM22 16C23.8333 16 25.3333 14.5 25.3333 12.6667C25.3333 10.8334 23.8333 9.33337 22 9.33337C20.1667 9.33337 18.6667 10.8334 18.6667 12.6667C18.6667 14.5 20.1667 16 22 16ZM22 16.8334C18.5833 16.8334 15.3333 19 15.3333 21C15.3333 22.6667 22 22.6667 22 22.6667C22 22.6667 28.6667 22.6667 28.6667 21C28.6667 19 25.4167 16.8334 22 16.8334ZM26.75 14.3334H27C28.4167 14.3334 29.5 13.25 29.5 11.8334C29.5 10.4167 28.4167 9.33337 27 9.33337C26.5833 9.33337 26.25 9.41671 25.9167 9.58337C26.5833 10.4167 27 11.5 27 12.6667C27 13.25 26.9167 13.8334 26.75 14.3334ZM17 14.3334H17.25C17.0833 13.8334 17 13.25 17 12.6667C17 11.5 17.4167 10.4167 18.0833 9.58337C17.75 9.41671 17.4167 9.33337 17 9.33337C15.5833 9.33337 14.5 10.4167 14.5 11.8334C14.5 13.25 15.5833 14.3334 17 14.3334Z"
                                            fill="white"/>
                                        <path
                                            d="M42.5043 11.2727V20H40.6591V13.0241H40.608L38.6094 14.277V12.6406L40.7699 11.2727H42.5043ZM47.8342 20.1193C47.1779 20.1193 46.5941 20.0128 46.0827 19.7997C45.5742 19.5838 45.1751 19.2898 44.8853 18.9176C44.5955 18.5455 44.4506 18.1236 44.4506 17.652C44.4506 17.2884 44.533 16.9545 44.6978 16.6506C44.8654 16.3438 45.0927 16.0895 45.3796 15.8878C45.6665 15.6832 45.9876 15.5526 46.3427 15.4957V15.4361C45.8768 15.3423 45.4989 15.1165 45.2092 14.7585C44.9194 14.3977 44.7745 13.9787 44.7745 13.5014C44.7745 13.0497 44.9066 12.6477 45.1708 12.2955C45.435 11.9403 45.7972 11.6619 46.2575 11.4602C46.7205 11.2557 47.2461 11.1534 47.8342 11.1534C48.4222 11.1534 48.9464 11.2557 49.4066 11.4602C49.8697 11.6648 50.2333 11.9446 50.4975 12.2997C50.7617 12.652 50.8952 13.0526 50.8981 13.5014C50.8952 13.9815 50.7475 14.4006 50.4549 14.7585C50.1623 15.1165 49.7873 15.3423 49.3299 15.4361V15.4957C49.6793 15.5526 49.9961 15.6832 50.2802 15.8878C50.5671 16.0895 50.7944 16.3438 50.962 16.6506C51.1325 16.9545 51.2191 17.2884 51.2219 17.652C51.2191 18.1236 51.0728 18.5455 50.783 18.9176C50.4933 19.2898 50.0927 19.5838 49.5813 19.7997C49.0728 20.0128 48.4904 20.1193 47.8342 20.1193ZM47.8342 18.7642C48.1268 18.7642 48.3825 18.7116 48.6012 18.6065C48.82 18.4986 48.9904 18.3509 49.1126 18.1634C49.2376 17.973 49.3001 17.7543 49.3001 17.5071C49.3001 17.2543 49.2362 17.0312 49.1083 16.8381C48.9805 16.642 48.8072 16.4886 48.5884 16.3778C48.3697 16.2642 48.1183 16.2074 47.8342 16.2074C47.5529 16.2074 47.3015 16.2642 47.0799 16.3778C46.8583 16.4886 46.6836 16.642 46.5558 16.8381C46.4308 17.0312 46.3683 17.2543 46.3683 17.5071C46.3683 17.7543 46.4293 17.973 46.5515 18.1634C46.6737 18.3509 46.8455 18.4986 47.0671 18.6065C47.2887 18.7116 47.5444 18.7642 47.8342 18.7642ZM47.8342 14.8651C48.0785 14.8651 48.2958 14.8153 48.4862 14.7159C48.6765 14.6165 48.8256 14.4787 48.9336 14.3026C49.0415 14.1264 49.0955 13.9233 49.0955 13.6932C49.0955 13.4659 49.0415 13.267 48.9336 13.0966C48.8256 12.9233 48.6779 12.7884 48.4904 12.6918C48.3029 12.5923 48.0842 12.5426 47.8342 12.5426C47.587 12.5426 47.3683 12.5923 47.1779 12.6918C46.9876 12.7884 46.8384 12.9233 46.7305 13.0966C46.6254 13.267 46.5728 13.4659 46.5728 13.6932C46.5728 13.9233 46.6268 14.1264 46.7347 14.3026C46.8427 14.4787 46.9918 14.6165 47.1822 14.7159C47.3725 14.8153 47.5898 14.8651 47.8342 14.8651ZM55.6996 20.1193C55.0973 20.1193 54.5604 20.0085 54.0888 19.7869C53.62 19.5653 53.2479 19.2599 52.9723 18.8707C52.6967 18.4815 52.5533 18.0355 52.5419 17.5327H54.3317C54.3516 17.8707 54.4936 18.1449 54.7578 18.3551C55.022 18.5653 55.3359 18.6705 55.6996 18.6705C55.9893 18.6705 56.245 18.6065 56.4666 18.4787C56.6911 18.348 56.8658 18.1676 56.9908 17.9375C57.1186 17.7045 57.1825 17.4375 57.1825 17.1364C57.1825 16.8295 57.1172 16.5597 56.9865 16.3267C56.8587 16.0937 56.6811 15.9119 56.4538 15.7812C56.2266 15.6506 55.9666 15.5838 55.674 15.581C55.4183 15.581 55.1697 15.6335 54.9283 15.7386C54.6896 15.8437 54.5036 15.9872 54.37 16.169L52.7294 15.875L53.1428 11.2727H58.478V12.7812H54.6641L54.4382 14.9673H54.4893C54.6428 14.7514 54.8743 14.5724 55.1839 14.4304C55.4936 14.2884 55.8402 14.2173 56.2237 14.2173C56.7493 14.2173 57.218 14.3409 57.63 14.5881C58.0419 14.8352 58.3672 15.1747 58.6058 15.6065C58.8445 16.0355 58.9624 16.5298 58.9595 17.0895C58.9624 17.6776 58.826 18.2003 58.5504 18.6577C58.2777 19.1122 57.8956 19.4702 57.4041 19.7315C56.9155 19.9901 56.3473 20.1193 55.6996 20.1193ZM60.2976 20V11.2727H62.1428V15.1207H62.2578L65.3984 11.2727H67.6101L64.3714 15.1804L67.6484 20H65.4411L63.0504 16.4119L62.1428 17.5199V20H60.2976Z"
                                            fill="white"/>
                                    </g>
                                    <defs>
                                        <clipPath id="bgblur_0_495_5770_clip_path" transform="translate(0 0)">
                                            <rect width="80" height="32" rx="16"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>

                        </div>
                        <div className={styles.liveStreams}>
                            <span className="text_18">See all live streams</span>
                            <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.25 20.2916L13.75 12.7916L6.25 5.29163" stroke="#CCCCCC" stroke-width="1.66667"/>
                            </svg>
                        </div>
                    </div>
                    <div className={styles.liveStreamBottomText}>
                        <div className={styles.rightBottomText}>
                            <div className={styles.textWidthContainer}>
                                <span className="text_30 ">Fermentum altima is diam suspendisse. </span>
                            </div>

                            <span className="text_18">Vestibulum faucibus nibh viverra etiam elend teso sem mollis non dona metus amet duisy</span>
                        </div>
                        <div className={styles.leftBottomContainer}>
                            <div className={styles.leftBottomText}>
                                <svg width="48" height="48" viewBox="0 0 48 48" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_495_5800)">
                                        <path d="M0 36H18V42H0V36Z" fill="#D580FF"/>
                                        <path d="M0 12H18V36H0V12Z" fill="#FF99FF"/>
                                        <path d="M7.5 36H10.5V39H7.5V36Z" fill="#9966FF"/>
                                        <path d="M12 6H48V33H12V6Z" fill="#D580FF"/>
                                        <path d="M12 12H18V33H12V12Z" fill="#9966FF"/>
                                        <path d="M27 33H33V39H27V33Z" fill="#FF99FF"/>
                                        <path d="M21 39H39V42H21V39Z" fill="#D580FF"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_495_5800">
                                            <rect width="48" height="48" fill="white"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                            <div className={styles.textMaxWidthContainer}>
                                <span className="text_16">Also available on all devices</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.rightSideContainer}>
                    <div className={styles.liveStreamHeaderContainer}>
                        <span className="text_92">Live</span>
                        <div className={styles.liveStreamImageContainer}>
                            <img className={styles.gif2} src="/images/red-gif.gif" alt=""/>
                        </div>
                        <span className="text_92">Streaming</span>
                    </div>
                    <div className={styles.liveStreamHeaderTextContainer}>
                        <span className="text_30 gradient_1">Vivamus egestas est vitae cursus dictum sapien nisi consectetur dolor  in dictum massa elit nec lectus elatono entiendo.</span>
                        <span className="text_18">Vestibulum faucibus nibh viverra etiam eleifend. Tellus sem mollis non metus amet duis mattis consequat. Lorem potenti non et eget cursus interdum tristique dictumst massa. Lorem ipsum dolor sit amet consectetur. Vulputate ut eget non nisl. Sem sed </span>
                        <span className="text_18">Facilisi nisi gravida nec blandit orci. Rutrum ultricies porttitor mollis amet varius tincidunt cras phasellus. Interdum eu nisl est in odio eu. Sollicitudin dolor vel semper amet eu neun.</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default LiveStreaming;