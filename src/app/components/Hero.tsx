'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
    type: 'dot' | 'star';
    color: string;
    pulse: number;
    pulseSpeed: number;
}

interface Snowflake {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    rotation: number;
    rotationSpeed: number;
    opacity: number;
    pulse: number;
    pulseSpeed: number;
}

const Hero: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        let isActive = true;

        const resizeCanvas = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            canvas.style.width = rect.width + 'px';
            canvas.style.height = rect.height + 'px';
            ctx.scale(dpr, dpr);
        };

        resizeCanvas();

        const handleResize = () => {
            if (isActive) {
                resizeCanvas();
            }
        };

        window.addEventListener('resize', handleResize);

        // Create different types of particles
        const createParticle = (): Particle => {
            const types = ['dot', 'star'] as const;
            const type = types[Math.floor(Math.random() * types.length)];

            let color: string;
            switch (type) {
                case 'star':
                    color = `hsl(${200 + Math.random() * 40}, 70%, 80%)`; // Blue-white
                    break;
                default:
                    color = `hsl(${220 + Math.random() * 40}, 80%, 90%)`; // Light blue
            }

            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.6 + 0.3,
                type,
                color,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.05 + 0.02,
            };
        };

        // Increase particle count and add variety
        const particles = Array.from({ length: 200 }, createParticle);

        // Create giant snowflake
        const createSnowflake = (): Snowflake => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.min(canvas.width, canvas.height) * 0.15, // Responsive size
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            opacity: 0.3,
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.01 + 0.005,
        });

        const snowflake = createSnowflake();

        // Draw snowflake function
        const drawSnowflake = (s: Snowflake) => {
            ctx.save();

            // Update rotation and pulse
            s.rotation += s.rotationSpeed;
            s.pulse += s.pulseSpeed;

            // Pulse effect for opacity
            const pulseOpacity = s.opacity * (0.7 + Math.sin(s.pulse) * 0.3);
            ctx.globalAlpha = pulseOpacity;

            ctx.translate(s.x, s.y);
            ctx.rotate(s.rotation);

            // Draw snowflake
            const size = s.size * (0.8 + Math.sin(s.pulse) * 0.2);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.lineWidth = 2;

            // Draw 6 main branches
            for (let i = 0; i < 6; i++) {
                const angle = (i * Math.PI) / 3;

                // Main branch
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
                ctx.stroke();

                // Side branches on each main branch
                const branchLength = size * 0.4;
                const sideAngle1 = angle + Math.PI / 6;
                const sideAngle2 = angle - Math.PI / 6;

                // First side branch
                ctx.beginPath();
                ctx.moveTo(Math.cos(angle) * size * 0.3, Math.sin(angle) * size * 0.3);
                ctx.lineTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle1) * branchLength,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle1) * branchLength
                );
                ctx.stroke();

                // Second side branch
                ctx.beginPath();
                ctx.moveTo(Math.cos(angle) * size * 0.3, Math.sin(angle) * size * 0.3);
                ctx.lineTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle2) * branchLength,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle2) * branchLength
                );
                ctx.stroke();

                // Small decorative branches
                const smallBranchLength = size * 0.2;
                const smallAngle1 = sideAngle1 + Math.PI / 8;
                const smallAngle2 = sideAngle1 - Math.PI / 8;
                const smallAngle3 = sideAngle2 + Math.PI / 8;
                const smallAngle4 = sideAngle2 - Math.PI / 8;

                // Small branches on first side branch
                ctx.beginPath();
                ctx.moveTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle1) * branchLength * 0.5,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle1) * branchLength * 0.5
                );
                ctx.lineTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle1) * branchLength * 0.5 + Math.cos(smallAngle1) * smallBranchLength,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle1) * branchLength * 0.5 + Math.sin(smallAngle1) * smallBranchLength
                );
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle1) * branchLength * 0.5,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle1) * branchLength * 0.5
                );
                ctx.lineTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle1) * branchLength * 0.5 + Math.cos(smallAngle2) * smallBranchLength,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle1) * branchLength * 0.5 + Math.sin(smallAngle2) * smallBranchLength
                );
                ctx.stroke();

                // Small branches on second side branch
                ctx.beginPath();
                ctx.moveTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle2) * branchLength * 0.5,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle2) * branchLength * 0.5
                );
                ctx.lineTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle2) * branchLength * 0.5 + Math.cos(smallAngle3) * smallBranchLength,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle2) * branchLength * 0.5 + Math.sin(smallAngle3) * smallBranchLength
                );
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle2) * branchLength * 0.5,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle2) * branchLength * 0.5
                );
                ctx.lineTo(
                    Math.cos(angle) * size * 0.3 + Math.cos(sideAngle2) * branchLength * 0.5 + Math.cos(smallAngle4) * smallBranchLength,
                    Math.sin(angle) * size * 0.3 + Math.sin(sideAngle2) * branchLength * 0.5 + Math.sin(smallAngle4) * smallBranchLength
                );
                ctx.stroke();
            }

            // Draw center circle
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.1, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fill();

            ctx.restore();
        };

        // Draw different particle types
        const drawParticle = (p: Particle) => {
            ctx.save();

            // Pulse effect
            p.pulse += p.pulseSpeed;
            const pulseScale = 1 + Math.sin(p.pulse) * 0.3;

            ctx.globalAlpha = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3);

            switch (p.type) {
                case 'star':
                    drawStar(ctx, p.x, p.y, p.size * pulseScale, p.color);
                    break;
                default:
                    drawDot(ctx, p.x, p.y, p.size * pulseScale, p.color);
            }

            ctx.restore();
        };

        const drawDot = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        };

        const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
            const spikes = 5;
            const outerRadius = size;
            const innerRadius = size * 0.5;

            ctx.beginPath();
            for (let i = 0; i < spikes * 2; i++) {
                const radius = i % 2 === 0 ? outerRadius : innerRadius;
                const angle = (i * Math.PI) / spikes;
                const px = x + Math.cos(angle) * radius;
                const py = y + Math.sin(angle) * radius;

                if (i === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            }
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
        };

        const draw = () => {
            if (!isActive) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw particles
            particles.forEach(drawParticle);

            // Draw connections with different line styles
            particles.forEach((p, i) => {
                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // Multiple connection ranges for different effects
                    if (dist < 80) {
                        // Close connections - solid lines
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 80) * 0.4})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    } else if (dist < 150) {
                        // Medium connections - dashed lines
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - dist / 150) * 0.2})`;
                        ctx.lineWidth = 0.5;
                        ctx.setLineDash([3, 3]);
                        ctx.stroke();
                        ctx.setLineDash([]);
                    } else if (dist < 200) {
                        // Far connections - dotted lines
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 200) * 0.1})`;
                        ctx.lineWidth = 0.3;
                        ctx.setLineDash([1, 2]);
                        ctx.stroke();
                        ctx.setLineDash([]);
                    }
                }
            });

            // Update particle positions
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;

                // Bounce off edges with some randomness
                if (p.x < 0 || p.x > canvas.width) {
                    p.vx *= -1;
                    p.x = Math.max(0, Math.min(canvas.width, p.x));
                }
                if (p.y < 0 || p.y > canvas.height) {
                    p.vy *= -1;
                    p.y = Math.max(0, Math.min(canvas.height, p.y));
                }

                // Add slight random movement
                p.vx += (Math.random() - 0.5) * 0.1;
                p.vy += (Math.random() - 0.5) * 0.1;

                // Limit velocity
                p.vx = Math.max(-3, Math.min(3, p.vx));
                p.vy = Math.max(-3, Math.min(3, p.vy));
            });

            animationId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            isActive = false;
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
        };
    }, [isClient]);

    return (
        <section id="home" className={styles.heroSection}>
            <div className={styles.animatedGradient}></div>

            <div className={styles.particleWrapper}>
                {isClient && <canvas ref={canvasRef} className={styles.particleCanvas} />}
            </div>

            <div className={styles.backgroundOverlay}></div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.welcomeDivider}>
                        <div className={styles.divider}>
                            <span className={styles.dividerText}>
                                Welcome to BK Consultant
                            </span>
                        </div>
                    </div>

                    <div className={styles.headingContainer}>
                        <h1 className={styles.mainHeading}>
                            Your Gateway to
                            <span className={styles.highlight}> International Education</span>
                        </h1>
                    </div>

                    <p className={styles.description}>
                        Expert guidance for students pursuing higher education in the USA and Europe.
                        From university selection to visa applications, we're here to make your dreams a reality.
                    </p>

                    <div className={styles.buttonContainer}>
                        <Link href="#services" className="btn btn-primary btn-lg btn-animated">
                            <span className={styles.buttonText}>OUR SERVICES</span>
                        </Link>
                        <Link href="#contact" className="btn btn-secondary btn-lg btn-animated">
                            <span className={styles.buttonText}>FREE CONSULTATION</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero; 