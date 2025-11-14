import React from 'react';
import styles from '@/styles/navbar.module.scss'

const Navbar = () => {
    return (
        <div className={styles.navbarWrapper}>
            <div className={styles.navbar}>
                <div className={styles.logoContainer}>
                    <span className='text_26'>Logo</span>
                </div>
                <div className={styles.sectionContainer}>
                    <span className='text_14'>Company</span>
                    <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="1.5" cy="1.5" r="1.5" fill="white" fillOpacity="0.2"/>
                    </svg>
                    <span className='text_14'>Our Offering</span>
                    <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="1.5" cy="1.5" r="1.5" fill="white" fill-opacity="0.2"/>
                    </svg>
                    <span className='text_14'>Events </span>
                    <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="1.5" cy="1.5" r="1.5" fill="white" fill-opacity="0.2"/>
                    </svg>
                    <span className='text_14'>News</span>
                    <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="1.5" cy="1.5" r="1.5" fill="white" fill-opacity="0.2"/>
                    </svg>
                    <span className='text_14'>Career</span>
                    <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="1.5" cy="1.5" r="1.5" fill="white" fill-opacity="0.2"/>
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#D3D3D3"
                         className="bi bi-search" viewBox="0 0 16 16">
                        <path
                            d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                    </svg>
                </div>
                <div className={styles.rightSideContainer}>
                    <div className={styles.languageContainer}>
                        <span className='text_14'>Eng</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 4.83333L8 10.8333L14 4.83333" stroke="#D3D3D3"/>
                        </svg>
                    </div>
                    <button className='btnPrime'>Contact Us</button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;