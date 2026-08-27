'use client';

import Link from 'next/link';
import {
  MessageCircle,
  CalendarCheck,
  Share2,
  Settings2,
  LineChart,
  ShieldCheck,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  Code2,
} from 'lucide-react';
import Robot from '@/components/Robot';
import FeatureCard from '@/components/cards/FeatureCard';
import styles from './landing.module.css';

const FEATURES = [
  {
    icon: MessageCircle,
    iconBg: 'var(--mint-soft)',
    title: 'Easy Interaction',
    description:
      'Interact naturally with BOLT while learning, solving problems and getting personalized coding guidance.',
  },
  {
    icon: CalendarCheck,
    iconBg: 'var(--lavender-soft)',
    title: 'Personal Learning',
    description:
      'Follow a personalized learning journey with goals, lessons, recommendations and coding practice.',
  },
  {
    icon: Share2,
    iconBg: 'var(--mint-soft)',
    title: 'Connectivity',
    description:
      'Connect your learning activities, coding progress and AI assistance in one intelligent platform.',
  },
  {
    icon: Settings2,
    iconBg: 'var(--mint-soft)',
    title: 'Precision Automation',
    description:
      'Automate repetitive learning and coding tasks while keeping your workflow simple and efficient.',
  },
  {
    icon: LineChart,
    iconBg: 'var(--lavender-soft)',
    title: 'Data Analysis',
    description:
      'Understand your coding activity and learning performance through meaningful progress insights.',
  },
  {
    icon: ShieldCheck,
    iconBg: 'var(--mint-soft)',
    title: 'Security',
    description:
      'Keep your learning experience protected with secure data handling and privacy-focused design.',
  },
];

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logoDot}>
            <Code2 size={17} strokeWidth={2.4} />
          </span>
          BOLT
        </Link>
        <nav className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#support">Support</a>
        </nav>
        <Link href="/dashboard" className={styles.loginBtn}>
          Login
        </Link>
      </header>

      <section className={styles.hero}>
        <div>
          <h1 className={styles.heroHeadline}>MEET BOLT</h1>
          <p className={styles.heroSubhead}>Your Friendly, Intuitive Personal Assistant</p>
          <p className={styles.heroDescription}>
            BOLT is an intelligent personal coding mentor that helps you learn DSA, understand
            difficult concepts, solve coding problems, debug your code, track your progress and
            build better coding habits.
          </p>
          <div className={styles.heroActions}>
            <a href="#features" className="pill-btn primary">
              Learn More
            </a>
            <Link href="/dashboard" className="pill-btn outline">
              Get Started
            </Link>
          </div>
        </div>
        <div className={styles.robotStage}>
          <Robot animation="wave" scale={1.5} speech="Hi! I'm BOLT 👋" />
        </div>
      </section>

      <section className={styles.featuresSection} id="features">
        <div className={styles.featureGrid}>
          {FEATURES.slice(0, 3).map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>

        <div className={styles.midRobot}>
          <div className={styles.midRobotStage}>
            <Robot animation="idle" scale={1.1} />
          </div>
        </div>

        <div className={styles.featureGrid}>
          {FEATURES.slice(3).map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span className={styles.footerBrand}>BOLT</span>
        <div className={styles.socialRow}>
          <span className={styles.socialIcon}>
            <Facebook size={16} />
          </span>
          <span className={styles.socialIcon}>
            <Twitter size={16} />
          </span>
          <span className={styles.socialIcon}>
            <Youtube size={16} />
          </span>
          <span className={styles.socialIcon}>
            <Linkedin size={16} />
          </span>
        </div>
      </footer>
    </div>
  );
}
