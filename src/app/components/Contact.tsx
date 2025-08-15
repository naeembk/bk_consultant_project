'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Phone,
    Globe,
    MessageCircle,
    Facebook,
    Twitter,
    Linkedin,
    Instagram
} from 'lucide-react';
import styles from './Contact.module.css';

interface ContactForm {
    name: string;
    email: string;
    phone: string;
    country: string;
    targetCountry: string;
    program: string;
    message: string;
}

const Contact: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState<ContactForm>({
        name: '',
        email: '',
        phone: '',
        country: '',
        targetCountry: '',
        program: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1, rootMargin: '50px' }
        );

        const section = document.querySelector(`.${styles.contactSection}`);
        if (section) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setSubmitStatus('success');
            setIsSubmitting(false);
            setFormData({
                name: '',
                email: '',
                phone: '',
                country: '',
                targetCountry: '',
                program: '',
                message: ''
            });

            // Reset status after 3 seconds
            setTimeout(() => setSubmitStatus('idle'), 3000);
        }, 1500);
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

    const formVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                delay: 0.2
            }
        }
    };

    const infoVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                delay: 0.4
            }
        }
    };

    return (
        <motion.section
            id="contact"
            className={styles.contactSection}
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
                        Ready to Start Your <span className={styles.highlight}>Journey</span>?
                    </h2>
                    <p className={styles.description}>
                        Get in touch with us for a free consultation and take the first step towards
                        your international education dreams in the USA and Europe.
                    </p>
                </motion.div>

                <div className={styles.content}>
                    {/* Contact Form */}
                    <motion.div
                        className={styles.formContainer}
                        variants={formVariants}
                    >
                        <h3 className={styles.formTitle}>Free Consultation Request</h3>

                        {submitStatus === 'success' && (
                            <motion.div
                                className={styles.successMessage}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                ✅ Thank you! We'll get back to you within 24 hours.
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className={styles.contactForm}>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="country">Your Country *</label>
                                    <input
                                        type="text"
                                        id="country"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your country"
                                    />
                                </div>
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="targetCountry">Target Country *</label>
                                    <select
                                        id="targetCountry"
                                        name="targetCountry"
                                        value={formData.targetCountry}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select target country</option>
                                        <option value="usa">United States</option>
                                        <option value="uk">United Kingdom</option>
                                        <option value="germany">Germany</option>
                                        <option value="france">France</option>
                                        <option value="netherlands">Netherlands</option>
                                        <option value="switzerland">Switzerland</option>
                                        <option value="canada">Canada</option>
                                        <option value="australia">Australia</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="program">Program Type</label>
                                    <select
                                        id="program"
                                        name="program"
                                        value={formData.program}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">Select program type</option>
                                        <option value="bachelors">Bachelor's Degree</option>
                                        <option value="masters">Master's Degree</option>
                                        <option value="phd">PhD/Doctorate</option>
                                        <option value="diploma">Diploma/Certificate</option>
                                        <option value="exchange">Exchange Program</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="message">Additional Information</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    placeholder="Tell us about your academic goals, preferred universities, or any specific questions..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className={`${styles.submitButton} btn btn-primary btn-lg btn-animated`}
                                disabled={isSubmitting}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className={styles.buttonText}>
                                    {isSubmitting ? 'Sending...' : 'Send Consultation Request'}
                                </span>
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div
                        className={styles.infoContainer}
                        variants={infoVariants}
                    >
                        <h3 className={styles.infoTitle}>Get in Touch</h3>

                        <div className={styles.contactInfo}>
                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <Mail size={24} />
                                </div>
                                <div className={styles.infoContent}>
                                    <h4>Email</h4>
                                    <p>info@bkconsultant.com</p>
                                    <p>support@bkconsultant.com</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <Phone size={24} />
                                </div>
                                <div className={styles.infoContent}>
                                    <h4>Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                    <p>+44 (0) 20 1234 5678</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <Globe size={24} />
                                </div>
                                <div className={styles.infoContent}>
                                    <h4>Office Hours</h4>
                                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                                    <p>Saturday: 10:00 AM - 2:00 PM</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>
                                    <MessageCircle size={24} />
                                </div>
                                <div className={styles.infoContent}>
                                    <h4>WhatsApp</h4>
                                    <p>+1 (555) 123-4567</p>
                                    <p>Available 24/7 for urgent queries</p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.socialLinks}>
                            <h4>Follow Us</h4>
                            <div className={styles.socialIcons}>
                                <a href="#" className={styles.socialIcon} aria-label="Facebook">
                                    <Facebook size={24} />
                                </a>
                                <a href="#" className={styles.socialIcon} aria-label="Twitter">
                                    <Twitter size={24} />
                                </a>
                                <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                                    <Linkedin size={24} />
                                </a>
                                <a href="#" className={styles.socialIcon} aria-label="Instagram">
                                    <Instagram size={24} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default Contact;
