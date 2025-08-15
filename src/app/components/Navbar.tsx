'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    // Handle scroll effect with throttling
    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    setIsScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle active section detection with improved logic
    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const sections = ['home', 'services', 'about', 'contact'];
                    const scrollPosition = window.scrollY + 200; // Increased offset for better detection

                    let currentSection = 'home';

                    for (let i = sections.length - 1; i >= 0; i--) {
                        const section = sections[i];
                        const element = document.getElementById(section);
                        if (element) {
                            const { offsetTop } = element;
                            if (scrollPosition >= offsetTop) {
                                currentSection = section;
                                break;
                            }
                        }
                    }

                    setActiveSection(currentSection);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { id: 'home', label: 'Home', href: '#home' },
        { id: 'services', label: 'Services', href: '#services' },
        { id: 'about', label: 'About', href: '#about' },
        { id: 'contact', label: 'Contact', href: '#contact' }
    ];

    const handleMobileMenuToggle = useCallback(() => {
        setIsMobileMenuOpen(prev => !prev);
        // Prevent body scroll when mobile menu is open
        if (!isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const handleNavClick = useCallback((sectionId: string) => {
        setActiveSection(sectionId);
        setIsMobileMenuOpen(false);
        document.body.style.overflow = 'unset';

        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80; // Account for fixed navbar height
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    }, []);

    // Close mobile menu on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
                document.body.style.overflow = 'unset';
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isMobileMenuOpen]);

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                {/* Logo */}
                <div className={styles.logo}>
                    <Link href="#home" onClick={() => handleNavClick('home')} aria-label="Go to home section">
                        <span className={styles.logoText}>BK</span>
                        <span className={styles.logoSubtext}>Consultant</span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className={styles.desktopNav}>
                    <ul className={styles.navList} role="menubar">
                        {navItems.map((item) => (
                            <li key={item.id} className={styles.navItem} role="none">
                                <button
                                    className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
                                    onClick={() => handleNavClick(item.id)}
                                    role="menuitem"
                                    aria-current={activeSection === item.id ? 'page' : undefined}
                                >
                                    {item.label}
                                    <div className={styles.navIndicator}></div>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CTA Button */}
                <div className={styles.ctaContainer}>
                    <Link
                        href="#contact"
                        className={`${styles.ctaButton} btn btn-primary btn-sm btn-animated`}
                        onClick={() => handleNavClick('contact')}
                    >
                        <span>Free Consultation</span>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={`${styles.mobileMenuButton} ${isMobileMenuOpen ? styles.active : ''}`}
                    onClick={handleMobileMenuToggle}
                    aria-label="Toggle mobile menu"
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                >
                    <span className={styles.hamburgerLine}></span>
                    <span className={styles.hamburgerLine}></span>
                    <span className={styles.hamburgerLine}></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.open : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
            >
                <div className={styles.mobileMenuContent}>
                    <ul className={styles.mobileNavList} role="menubar">
                        {navItems.map((item) => (
                            <li key={item.id} className={styles.mobileNavItem} role="none">
                                <button
                                    className={`${styles.mobileNavLink} ${activeSection === item.id ? styles.active : ''}`}
                                    onClick={() => handleNavClick(item.id)}
                                    role="menuitem"
                                    aria-current={activeSection === item.id ? 'page' : undefined}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className={styles.mobileCta}>
                        <Link
                            href="#contact"
                            className={`${styles.mobileCtaButton} btn btn-primary btn-animated`}
                            onClick={() => handleNavClick('contact')}
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>

            {/* Backdrop for mobile menu */}
            {isMobileMenuOpen && (
                <div
                    className={styles.backdrop}
                    onClick={handleMobileMenuToggle}
                    aria-hidden="true"
                ></div>
            )}
        </nav>
    );
};

export default Navbar; 