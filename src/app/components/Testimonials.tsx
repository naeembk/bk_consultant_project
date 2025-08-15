'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    GraduationCap,
    Star,
    MapPin,
    Award,
    Building2,
    Users
} from 'lucide-react';
import styles from './Testimonials.module.css';

interface Testimonial {
    id: string;
    name: string;
    country: string;
    university: string;
    program: string;
    quote: string;
    rating: number;
    image?: string;
    universityTier: 'top' | 'mid' | 'specialized';
    scholarship?: string;
}

const Testimonials: React.FC = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    const testimonials: Testimonial[] = [
        {
            id: '1',
            name: 'Ahmed Hassan',
            country: 'Pakistan',
            university: 'Harvard University',
            program: 'Computer Science',
            quote: 'BK Consultant made my dream of studying at Harvard a reality. Their guidance through the application process was invaluable, and I couldn\'t have done it without their support.',
            rating: 5,
            universityTier: 'top',
            scholarship: 'Full Scholarship'
        },
        {
            id: '2',
            name: 'Priya Patel',
            country: 'India',
            university: 'Oxford University',
            program: 'Engineering',
            quote: 'The team at BK Consultant provided exceptional support throughout my Oxford application. From essay writing to visa preparation, they were there every step of the way.',
            rating: 5,
            universityTier: 'top',
            scholarship: 'Partial Scholarship'
        },
        {
            id: '3',
            name: 'Maria Rodriguez',
            country: 'Brazil',
            university: 'Stanford University',
            program: 'Data Science',
            quote: 'Thanks to BK Consultant\'s strategic guidance, I received multiple university acceptances. Their expertise in international education is unmatched.',
            rating: 5,
            universityTier: 'top',
            scholarship: 'Merit Scholarship'
        },
        {
            id: '4',
            name: 'Fatima Al-Zahra',
            country: 'Egypt',
            university: 'ETH Zurich',
            program: 'Physics PhD',
            quote: 'BK Consultant helped me navigate the complex European visa process with ease. Their ongoing support made my transition to Switzerland smooth and stress-free.',
            rating: 5,
            universityTier: 'top',
            scholarship: 'Research Grant'
        },
        {
            id: '5',
            name: 'Chen Wei',
            country: 'China',
            university: 'MIT',
            program: 'Engineering',
            quote: 'The personalized approach at BK Consultant made all the difference. They understood my goals and helped me create a compelling application that stood out.',
            rating: 5,
            universityTier: 'top',
            scholarship: 'Partial Scholarship'
        },
        // Mid-tier university testimonials
        {
            id: '6',
            name: 'Oluwaseun Adebayo',
            country: 'Nigeria',
            university: 'Boston University',
            program: 'Business Administration',
            quote: 'BK Consultant helped me find the perfect balance between prestige and affordability. Boston University was the right choice for my career goals and budget.',
            rating: 5,
            universityTier: 'mid',
            scholarship: 'Merit Scholarship'
        },
        {
            id: '7',
            name: 'Kwame Mensah',
            country: 'Ghana',
            university: 'University of Manchester',
            program: 'Chemistry',
            quote: 'The team at BK Consultant provided excellent guidance for mid-tier universities. They helped me understand that success isn\'t just about university rankings.',
            rating: 5,
            universityTier: 'mid',
            scholarship: 'Departmental Scholarship'
        },
        {
            id: '8',
            name: 'Isabella Santos',
            country: 'Colombia',
            university: 'Georgia Tech',
            program: 'Mechanical Engineering',
            quote: 'BK Consultant showed me that mid-tier universities can offer excellent opportunities. Georgia Tech has exceeded all my expectations.',
            rating: 5,
            universityTier: 'mid',
            scholarship: 'Engineering Scholarship'
        },
        // Specialized institution testimonials
        {
            id: '9',
            name: 'Ji-eun Kim',
            country: 'South Korea',
            university: 'Parsons School of Design',
            program: 'Fashion Design',
            quote: 'BK Consultant understood the unique requirements of art school applications. They helped me develop a creative portfolio that showcased my talent.',
            rating: 5,
            universityTier: 'specialized',
            scholarship: 'Creative Talent Award'
        },
        {
            id: '10',
            name: 'Somchai Thongchai',
            country: 'Thailand',
            university: 'Culinary Institute of America',
            program: 'Culinary Arts',
            quote: 'For specialized programs like culinary arts, BK Consultant provided invaluable guidance. They understood the unique application process and visa requirements.',
            rating: 5,
            universityTier: 'specialized',
            scholarship: 'Culinary Excellence Award'
        },
        {
            id: '11',
            name: 'Yuki Tanaka',
            country: 'Japan',
            university: 'Berklee College of Music',
            program: 'Music Production',
            quote: 'BK Consultant helped me navigate the specialized world of music school applications. Their expertise in creative portfolios was invaluable.',
            rating: 5,
            universityTier: 'specialized',
            scholarship: 'Musical Talent Scholarship'
        },
        {
            id: '12',
            name: 'Carlos Silva',
            country: 'Brazil',
            university: 'NYU Tisch School of the Arts',
            program: 'Film Studies',
            quote: 'The team at BK Consultant understood the unique challenges of film school applications. They helped me create a compelling creative portfolio.',
            rating: 5,
            universityTier: 'specialized',
            scholarship: 'Cinematic Arts Award'
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1, rootMargin: '50px' }
        );

        const section = document.querySelector(`.${styles.testimonialsSection}`);
        if (section) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    const handleDotClick = (index: number) => {
        setCurrentTestimonial(index);
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6
            }
        }
    };

    const testimonialVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6
            }
        }
    };

    const getTierIcon = (tier: string) => {
        switch (tier) {
            case 'top':
                return <Award size={16} />;
            case 'mid':
                return <Building2 size={16} />;
            case 'specialized':
                return <GraduationCap size={16} />;
            default:
                return <Star size={16} />;
        }
    };

    const getTierLabel = (tier: string) => {
        switch (tier) {
            case 'top':
                return 'Top-Ranked';
            case 'mid':
                return 'Mid-Tier';
            case 'specialized':
                return 'Specialized';
            default:
                return 'University';
        }
    };

    return (
        <motion.section
            id="testimonials"
            className={styles.testimonialsSection}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={containerVariants}
        >
            <div className={styles.container}>
                {/* Header */}
                <motion.div
                    className={styles.header}
                    variants={itemVariants}
                >
                    <h2 className={styles.title}>
                        What Our <span className={styles.highlight}>Students</span> Say
                    </h2>
                    <p className={styles.description}>
                        Hear from students who have successfully achieved their dreams of studying abroad
                        with our expert guidance and support across all university tiers and specializations.
                    </p>
                </motion.div>

                {/* Testimonials Carousel */}
                <motion.div
                    className={styles.testimonialsContainer}
                    variants={itemVariants}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentTestimonial}
                            className={`${styles.testimonialCard} ${styles[`tier-${testimonials[currentTestimonial].universityTier}`]}`}
                            variants={testimonialVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                        >
                            <div className={styles.testimonialContent}>
                                <div className={styles.quoteIcon}>❝</div>
                                <blockquote className={styles.quote}>
                                    {testimonials[currentTestimonial].quote}
                                </blockquote>

                                <div className={styles.studentInfo}>
                                    <div className={styles.studentDetails}>
                                        <h4 className={styles.studentName}>
                                            {testimonials[currentTestimonial].name}
                                        </h4>
                                        <p className={styles.studentCountry}>
                                            <MapPin size={14} />
                                            {testimonials[currentTestimonial].country}
                                        </p>
                                        <p className={styles.studentUniversity}>
                                            {testimonials[currentTestimonial].university}
                                        </p>
                                        <p className={styles.studentProgram}>
                                            {testimonials[currentTestimonial].program}
                                        </p>
                                        <div className={styles.universityTierInfo}>
                                            <span className={styles.tierIcon}>
                                                {getTierIcon(testimonials[currentTestimonial].universityTier)}
                                            </span>
                                            <span className={styles.tierLabel}>
                                                {getTierLabel(testimonials[currentTestimonial].universityTier)}
                                            </span>
                                        </div>
                                        {testimonials[currentTestimonial].scholarship && (
                                            <p className={styles.scholarship}>
                                                <Star size={14} />
                                                {testimonials[currentTestimonial].scholarship}
                                            </p>
                                        )}
                                    </div>

                                    <div className={styles.rating}>
                                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                            <span key={i} className={styles.star}>⭐</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Dots */}
                    <div className={styles.navigationDots}>
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.dot} ${index === currentTestimonial ? styles.active : ''}`}
                                onClick={() => handleDotClick(index)}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    className={styles.ctaContainer}
                    variants={itemVariants}
                >
                    <motion.a
                        href="#contact"
                        className="btn btn-primary btn-lg btn-animated"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className={styles.buttonText}>JOIN OUR SUCCESS STORIES</span>
                    </motion.a>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Testimonials;
