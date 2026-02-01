'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './forgot.module.css';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=800&fit=crop',
      title: 'Don\'t Worry!',
      description: 'We\'ll help you reset your password and get back to enjoying great food'
    },
    {
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=800&fit=crop',
      title: 'Quick & Easy',
      description: 'Reset your password in just a few simple steps'
    },
    {
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=800&fit=crop',
      title: 'Secure Process',
      description: 'Your account security is our top priority'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock password reset
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <div className={styles.slideshow}>
          <img 
            src={slides[currentSlide].image} 
            alt="Food" 
            className={styles.slideImage}
          />
          <div className={styles.slideOverlay}></div>
          <div className={styles.slideContent}>
            <h2>{slides[currentSlide].title}</h2>
            <p>{slides[currentSlide].description}</p>
          </div>
          <div className={styles.dots}>
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`${styles.dot} ${currentSlide === idx ? styles.activeDot : ''}`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>
        </div>
        <button className={styles.visitBtn} onClick={() => router.push('/customer')}>
          ↗ Visit site
        </button>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.formContainer}>
          {!isSubmitted ? (
            <>
              <div className={styles.iconWrapper}>
                <div className={styles.lockIcon}>🔒</div>
              </div>
              <h1 className={styles.title}>Forgot Password?</h1>
              <p className={styles.subtitle}>
                No worries! Enter your email address and we'll send you a link to reset your password.
              </p>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className={styles.input}
                  />
                </div>

                <button type="submit" className={styles.resetBtn}>
                  Send Reset Link
                </button>

                <button 
                  type="button" 
                  onClick={() => router.push('/auth/login')} 
                  className={styles.backBtn}
                >
                  ← Back to Login
                </button>
              </form>
            </>
          ) : (
            <div className={styles.successMessage}>
              <div className={styles.successIcon}>✉️</div>
              <h2 className={styles.successTitle}>Check Your Email!</h2>
              <p className={styles.successText}>
                We've sent a password reset link to <strong>{email}</strong>
              </p>
              <p className={styles.successSubtext}>
                Please check your inbox and click on the link to reset your password. 
                The link will expire in 24 hours.
              </p>
              
              <div className={styles.successActions}>
                <button 
                  onClick={() => router.push('/auth/login')} 
                  className={styles.loginBtn}
                >
                  Back to Login
                </button>
                <button 
                  onClick={() => setIsSubmitted(false)} 
                  className={styles.resendBtn}
                >
                  Resend Email
                </button>
              </div>

              <p className={styles.helpText}>
                Didn't receive the email? Check your spam folder or 
                <button onClick={() => setIsSubmitted(false)} className={styles.linkBtn}>
                  try again
                </button>
              </p>
            </div>
          )}
        </div>
      </div>

      <button className={styles.fullscreenBtn}>
        ⤢
      </button>
    </div>
  );
}
