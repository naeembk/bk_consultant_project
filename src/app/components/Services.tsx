'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    GraduationCap,
    Search,
    FileText,
    TrendingUp,
    PenTool,
    FileSpreadsheet,
    Heart,
    FolderOpen,
    Plane,
    BookOpen,
    Mic,
    Home
} from 'lucide-react';
import styles from './Services.module.css';

interface ServiceItem {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

interface ServiceCategory {
    id: string;
    name: string;
    services: ServiceItem[];
}

const Services: React.FC = () => {
    const [activeTab, setActiveTab] = useState('university-guidance');
    const [isVisible, setIsVisible] = useState(false);

    // Memoize service categories for better performance
    const serviceCategories: ServiceCategory[] = useMemo(() => [
        {
            id: 'university-guidance',
            name: 'University Guidance',
            services: [
                {
                    id: 'university-selection',
                    title: 'University Selection',
                    description: 'Strategic guidance in choosing universities that match your academic profile, budget, and career goals. We help you find the perfect balance between prestige and practical considerations.',
                    icon: <GraduationCap size={32} />
                },
                {
                    id: 'program-research',
                    title: 'Program Research',
                    description: 'In-depth analysis of academic programs, specializations, and course structures across different universities to help you make informed decisions about your academic path.',
                    icon: <Search size={32} />
                },
                {
                    id: 'admission-requirements',
                    title: 'Admission Requirements',
                    description: 'Comprehensive guidance on academic prerequisites, standardized tests, language requirements, and application deadlines for your target universities.',
                    icon: <FileText size={32} />
                },
                {
                    id: 'application-strategy',
                    title: 'Application Strategy',
                    description: 'Strategic planning for your university applications, including timeline management, application optimization, and strategies to maximize your acceptance chances.',
                    icon: <TrendingUp size={32} />
                }
            ]
        },
        {
            id: 'application-support',
            name: 'Application Support',
            services: [
                {
                    id: 'essay-writing',
                    title: 'Essay & Personal Statement',
                    description: 'Professional assistance in crafting compelling personal statements, motivation letters, and essays that showcase your unique story and aspirations effectively.',
                    icon: <PenTool size={32} />
                },
                {
                    id: 'cv-resume',
                    title: 'CV & Resume Building',
                    description: 'Expert guidance in creating professional CVs and resumes that highlight your academic achievements, skills, and experiences in the most compelling way.',
                    icon: <FileSpreadsheet size={32} />
                },
                {
                    id: 'recommendation-letters',
                    title: 'Recommendation Letters',
                    description: 'Strategic guidance on securing strong recommendation letters from professors and mentors that strengthen your application profile significantly.',
                    icon: <Heart size={32} />
                },
                {
                    id: 'portfolio-review',
                    title: 'Portfolio Review',
                    description: 'Comprehensive review and enhancement of your academic portfolio, projects, and achievements to make them stand out for competitive programs.',
                    icon: <FolderOpen size={32} />
                }
            ]
        },
        {
            id: 'visa-immigration',
            name: 'Visa & Immigration',
            services: [
                {
                    id: 'visa-application',
                    title: 'Visa Application Support',
                    description: 'Complete guidance through the visa application process, including document preparation, interview preparation, and application submission.',
                    icon: <Plane size={32} />
                },
                {
                    id: 'document-preparation',
                    title: 'Document Preparation',
                    description: 'Assistance in gathering and organizing all required documents for visa applications, ensuring compliance with embassy requirements.',
                    icon: <BookOpen size={32} />
                },
                {
                    id: 'interview-preparation',
                    title: 'Interview Preparation',
                    description: 'Comprehensive interview coaching and mock sessions to prepare you for visa interviews and increase your approval chances significantly.',
                    icon: <Mic size={32} />
                },
                {
                    id: 'post-arrival',
                    title: 'Post-Arrival Support',
                    description: 'Ongoing support after your arrival, including accommodation assistance, local orientation, and integration guidance for a smooth transition.',
                    icon: <Home size={32} />
                }
            ]
        }
    ], []);

    // Simple intersection observer for visibility
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1, rootMargin: '50px' }
        );

        const section = document.querySelector(`.${styles.servicesSection}`);
        if (section) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    // Memoize active category
    const activeCategory = useMemo(() =>
        serviceCategories.find(cat => cat.id === activeTab),
        [serviceCategories, activeTab]
    );

    // Simple tab change handler
    const handleTabChange = useCallback((tabId: string) => {
        setActiveTab(tabId);
    }, []);

    // Framer Motion variants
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

    const cardVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6
            }
        }
    };

    const tabVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <motion.section
            id="services"
            className={styles.servicesSection}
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
                        <span className={styles.highlight}>Services</span> We Can Help You With!
                    </h2>
                    <p className={styles.description}>
                        At BK Consultant, we're your trusted partner in international education. With years of experience
                        in student consulting, we specialize in guiding students through the complex process of studying
                        abroad in the USA and Europe. From university selection to visa applications, we're here every step of the way.
                    </p>
                </motion.div>

                {/* Tab Navigation */}
                <motion.div
                    className={styles.tabContainer}
                    variants={itemVariants}
                >
                    <div className={styles.tabNavigation}>
                        {serviceCategories.map((category, index) => (
                            <motion.button
                                key={category.id}
                                className={`${styles.tabButton} ${activeTab === category.id ? styles.active : ''}`}
                                onClick={() => handleTabChange(category.id)}
                                variants={tabVariants}
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className={styles.tabText}>{category.name}</span>
                                <div className={styles.tabIndicator}></div>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    className={styles.servicesGrid}
                    variants={containerVariants}
                >
                    <AnimatePresence mode="wait">
                        {activeCategory?.services.map((service, index) => (
                            <motion.div
                                key={`${activeTab}-${service.id}`}
                                className={styles.serviceCard}
                                variants={cardVariants}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    transition: { duration: 0.3 }
                                }}
                                custom={index}
                            >
                                <div className={styles.serviceIcon}>
                                    <div className={styles.iconWrapper}>
                                        {service.icon}
                                    </div>
                                    <div className={styles.iconGlow}></div>
                                </div>
                                <div className={styles.serviceContent}>
                                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                                    <p className={styles.serviceDescription}>{service.description}</p>
                                </div>
                                <div className={styles.cardOverlay}></div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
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
                        <span className={styles.buttonText}>GET FREE CONSULTATION</span>
                    </motion.a>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Services; 