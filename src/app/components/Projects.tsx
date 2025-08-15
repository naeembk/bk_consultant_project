'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    GraduationCap,
    MapPin,
    Award,
    Users,
    Globe,
    Building2,
    Star,
    TrendingUp
} from 'lucide-react';
import styles from './Projects.module.css';

interface ProjectItem {
    id: string;
    title: string;
    description: string[];
    category: string;
    image?: string | null;
    tech: string[];
    liveLink?: string | null;
    githubLink?: string | null;
    demoVideo?: string | null;
    universityTier: 'top' | 'mid' | 'specialized';
}

interface ProjectCategory {
    id: string;
    name: string;
    icon: React.ReactNode;
}

interface VideoModal {
    open: boolean;
    videoUrl: string;
}

const Projects: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>('all');
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [videoModal, setVideoModal] = useState<VideoModal>({ open: false, videoUrl: '' });

    // Updated success stories list with diverse university tiers
    const projectsData: ProjectItem[] = [
        {
            id: 'harvard-success',
            title: 'Harvard University Success',
            description: [
                'Student from Pakistan successfully admitted to Harvard University for Computer Science.',
                'Achieved full scholarship through strategic application planning and essay optimization.',
                'Completed visa process in record time with comprehensive preparation.',
            ],
            category: 'usa',
            image: null,
            tech: ['Computer Science', 'Full Scholarship', 'Harvard University'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'oxford-admission',
            title: 'Oxford University Admission',
            description: [
                'Engineering student from India admitted to Oxford University for Master\'s program.',
                'Successfully navigated complex UK visa requirements and documentation.',
                'Received guidance on accommodation and local integration support.',
            ],
            category: 'europe',
            image: null,
            tech: ['Engineering', 'Oxford University', 'UK Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'stanford-ms',
            title: 'Stanford MS in Data Science',
            description: [
                'Graduate student from Bangladesh admitted to Stanford for Data Science program.',
                'Strategic application planning resulted in multiple university acceptances.',
                'Comprehensive interview preparation led to successful visa approval.',
            ],
            category: 'usa',
            image: null,
            tech: ['Data Science', 'Stanford University', 'Multiple Acceptances'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'eth-zurich',
            title: 'ETH Zurich Success Story',
            description: [
                'Physics student from Egypt admitted to ETH Zurich for PhD program.',
                'Successfully completed complex European Union visa application process.',
                'Received ongoing support for research permit and local integration.',
            ],
            category: 'europe',
            image: null,
            tech: ['Physics PhD', 'ETH Zurich', 'EU Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'mit-admission',
            title: 'MIT Engineering Success',
            description: [
                'Engineering student from Turkey admitted to MIT for Master\'s program.',
                'Achieved partial scholarship through strategic application optimization.',
                'Completed F-1 visa process with comprehensive interview preparation.',
            ],
            category: 'usa',
            image: null,
            tech: ['Engineering', 'MIT', 'F-1 Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'cambridge-phd',
            title: 'Cambridge PhD Success',
            description: [
                'Research student from Malaysia admitted to Cambridge for PhD in Economics.',
                'Successfully navigated UK Tier 4 student visa requirements.',
                'Received comprehensive guidance on research proposal and funding.',
            ],
            category: 'europe',
            image: null,
            tech: ['Economics PhD', 'Cambridge University', 'Tier 4 Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'berkeley-admission',
            title: 'UC Berkeley Success',
            description: [
                'Computer Science student from India admitted to UC Berkeley.',
                'Strategic application planning resulted in multiple UC system acceptances.',
                'Successfully completed California student visa and housing process.',
            ],
            category: 'usa',
            image: null,
            tech: ['Computer Science', 'UC Berkeley', 'California Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        {
            id: 'delft-university',
            title: 'TU Delft Engineering',
            description: [
                'Engineering student from Brazil admitted to TU Delft in Netherlands.',
                'Successfully completed Dutch student visa and residence permit process.',
                'Received guidance on European credit system and academic requirements.',
            ],
            category: 'europe',
            image: null,
            tech: ['Engineering', 'TU Delft', 'Dutch Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'top'
        },
        // Mid-tier universities
        {
            id: 'boston-university',
            title: 'Boston University Success',
            description: [
                'Business student from Nigeria admitted to Boston University for MBA program.',
                'Achieved merit-based scholarship through strong application strategy.',
                'Successfully completed F-1 visa process with interview preparation.',
            ],
            category: 'usa',
            image: null,
            tech: ['Business Administration', 'Boston University', 'Merit Scholarship'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'mid'
        },
        {
            id: 'manchester-university',
            title: 'University of Manchester',
            description: [
                'Chemistry student from Ghana admitted to University of Manchester for Master\'s.',
                'Navigated UK visa requirements with comprehensive guidance.',
                'Received support for accommodation and local integration.',
            ],
            category: 'europe',
            image: null,
            tech: ['Chemistry', 'University of Manchester', 'UK Tier 4 Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'mid'
        },
        {
            id: 'georgia-tech',
            title: 'Georgia Tech Engineering',
            description: [
                'Mechanical Engineering student from Colombia admitted to Georgia Tech.',
                'Strategic application planning led to multiple acceptances.',
                'Completed visa process with comprehensive preparation.',
            ],
            category: 'usa',
            image: null,
            tech: ['Mechanical Engineering', 'Georgia Tech', 'F-1 Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'mid'
        },
        {
            id: 'edinburgh-university',
            title: 'University of Edinburgh',
            description: [
                'Psychology student from Kenya admitted to University of Edinburgh.',
                'Successfully completed UK student visa application process.',
                'Received guidance on research proposal and funding opportunities.',
            ],
            category: 'europe',
            image: null,
            tech: ['Psychology', 'University of Edinburgh', 'UK Student Visa'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'mid'
        },
        // Specialized institutions
        {
            id: 'parsons-design',
            title: 'Parsons School of Design',
            description: [
                'Fashion Design student from South Korea admitted to Parsons School of Design.',
                'Portfolio optimization and creative application strategy.',
                'Successfully completed F-1 visa process for art school.',
            ],
            category: 'usa',
            image: null,
            tech: ['Fashion Design', 'Parsons School', 'Creative Portfolio'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'specialized'
        },
        {
            id: 'culinary-institute',
            title: 'Culinary Institute of America',
            description: [
                'Culinary Arts student from Thailand admitted to CIA for specialized training.',
                'Unique application strategy for culinary education programs.',
                'Completed specialized visa process for culinary students.',
            ],
            category: 'usa',
            image: null,
            tech: ['Culinary Arts', 'CIA', 'Specialized Training'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'specialized'
        },
        {
            id: 'conservatory-music',
            title: 'Berklee College of Music',
            description: [
                'Music Production student from Japan admitted to Berklee College of Music.',
                'Audition preparation and musical portfolio development.',
                'Successfully navigated specialized visa requirements for music students.',
            ],
            category: 'usa',
            image: null,
            tech: ['Music Production', 'Berklee College', 'Musical Portfolio'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'specialized'
        },
        {
            id: 'film-school',
            title: 'NYU Tisch School of the Arts',
            description: [
                'Film student from Brazil admitted to NYU Tisch School of the Arts.',
                'Creative portfolio development and film school application strategy.',
                'Completed specialized visa process for film and arts students.',
            ],
            category: 'usa',
            image: null,
            tech: ['Film Studies', 'NYU Tisch', 'Creative Portfolio'],
            demoVideo: null,
            githubLink: null,
            liveLink: null,
            universityTier: 'specialized'
        }
    ];

    const projectCategories: ProjectCategory[] = [
        { id: 'all', name: 'All Success Stories', icon: <Star size={20} /> },
        { id: 'usa', name: 'USA Success Stories', icon: <MapPin size={20} /> },
        { id: 'europe', name: 'Europe Success Stories', icon: <Globe size={20} /> },
        { id: 'top', name: 'Top-Ranked Universities', icon: <Award size={20} /> },
        { id: 'mid', name: 'Mid-Tier Universities', icon: <Building2 size={20} /> },
        { id: 'specialized', name: 'Specialized Institutions', icon: <GraduationCap size={20} /> },
    ];

    // Intersection Observer to trigger animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => entry.isIntersecting && setIsVisible(true),
            { threshold: 0.1, rootMargin: '50px' }
        );
        const sec = document.querySelector(`.${styles.projectsSection}`);
        if (sec) observer.observe(sec);
        return () => observer.disconnect();
    }, []);

    // Filter by tab with improved logic
    const filteredProjects = useMemo(
        () => {
            if (activeTab === 'all') return projectsData;
            if (['usa', 'europe'].includes(activeTab)) {
                return projectsData.filter((p) => p.category === activeTab);
            }
            if (['top', 'mid', 'specialized'].includes(activeTab)) {
                return projectsData.filter((p) => p.universityTier === activeTab);
            }
            return projectsData;
        },
        [activeTab, projectsData]
    );

    const handleTabChange = useCallback((tabId: string) => {
        setActiveTab(tabId);
    }, []);

    const handleVideoOpen = useCallback((url: string) => {
        setVideoModal({ open: true, videoUrl: url });
    }, []);
    const handleVideoClose = useCallback(() => {
        setVideoModal({ open: false, videoUrl: '' });
    }, []);

    // Framer Motion variants
    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.1 } },
    };
    const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
    const cardVariants = { hidden: { opacity: 0, y: 40, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } } };
    const tabVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

    return (
        <motion.section
            id="projects"
            className={styles.projectsSection}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            variants={containerVariants}
        >
            <div className={styles.container}>
                <motion.div className={styles.header} variants={itemVariants}>
                    <h2 className={styles.title}>
                        <span className={styles.highlight}>Student</span> Success Stories
                    </h2>
                    <p className={styles.description}>
                        Real stories from students who achieved their dreams of studying abroad with our guidance.
                        These success stories demonstrate our commitment to helping students navigate the complex
                        journey of international education in the USA and Europe across all university tiers.
                    </p>
                </motion.div>

                <motion.div className={styles.tabContainer} variants={itemVariants}>
                    <div className={styles.tabNavigation}>
                        {projectCategories.map((cat) => (
                            <motion.button
                                key={cat.id}
                                className={`${styles.tabButton} ${activeTab === cat.id ? styles.active : ''}`}
                                onClick={() => handleTabChange(cat.id)}
                                variants={tabVariants}
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className={styles.tabIcon}>{cat.icon}</span>
                                <span className={styles.tabText}>{cat.name}</span>
                                <div className={styles.tabIndicator} />
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                <motion.div className={styles.projectsGrid} variants={containerVariants}>
                    <AnimatePresence mode="wait">
                        {filteredProjects.map((project, idx) => (
                            <motion.div
                                key={`${activeTab}-${project.id}`}
                                className={`${styles.projectCard} ${styles[`tier-${project.universityTier}`]}`}
                                variants={cardVariants}
                                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                                onHoverStart={() => setHoveredCard(idx)}
                                onHoverEnd={() => setHoveredCard(null)}
                            >
                                <div className={styles.projectImage}>
                                    <div className={styles.imagePlaceholder}>
                                        {project.image ? (
                                            <img src={project.image} alt={project.title} />
                                        ) : (
                                            <div className={styles.imageIcon}>
                                                <GraduationCap size={40} />
                                            </div>
                                        )}
                                    </div>
                                    <div className={`${styles.projectOverlay} ${hoveredCard === idx ? styles.visible : ''}`}>
                                        <div className={styles.projectLinks}>
                                            {project.demoVideo && (
                                                <motion.button
                                                    onClick={() => handleVideoOpen(project.demoVideo!)}
                                                    className={styles.projectLink}
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    ▶️ Demo
                                                </motion.button>
                                            )}
                                            {project.liveLink && (
                                                <motion.a
                                                    href={project.liveLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={styles.projectLink}
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    🌐 Live
                                                </motion.a>
                                            )}
                                            {project.githubLink && (
                                                <motion.a
                                                    href={project.githubLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={styles.projectLink}
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    📁 Code
                                                </motion.a>
                                            )}
                                        </div>
                                    </div>
                                    <div className={styles.universityTier}>
                                        <span className={styles.tierBadge}>
                                            {project.universityTier === 'top' && '🏆 Top-Ranked'}
                                            {project.universityTier === 'mid' && '⭐ Mid-Tier'}
                                            {project.universityTier === 'specialized' && '🎯 Specialized'}
                                        </span>
                                    </div>
                                </div>
                                <div className={styles.projectContent}>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <div className={styles.projectDescription}>
                                        {project.description.map((line, i) => (
                                            <p key={i} className={styles.descriptionLine}>
                                                • {line}
                                            </p>
                                        ))}
                                    </div>
                                    <div className={styles.projectTechnologies}>
                                        {project.tech.map((tech, i) => (
                                            <span key={i} className={styles.technologyTag}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                <motion.div className={styles.ctaContainer} variants={itemVariants}>
                    <motion.a href="#contact" className="btn btn-primary btn-lg btn-animated" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <span className={styles.buttonText}>START YOUR JOURNEY</span>
                    </motion.a>
                </motion.div>
            </div>

            {videoModal.open && (
                <motion.div className={styles.modalOverlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleVideoClose}>
                    <motion.div className={styles.modalContent} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.modalClose} onClick={handleVideoClose}>
                            ✕
                        </button>
                        <iframe
                            src={videoModal.videoUrl.replace('/view', '/preview')}
                            title="Project Demo Video"
                            className={styles.videoFrame}
                            frameBorder="0"
                            allowFullScreen
                        />
                    </motion.div>
                </motion.div>
            )}
        </motion.section>
    );
};

export default Projects;
