'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, ROLES } from '@/lib/auth';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: ROLES.CUSTOMER,
    employeeCode: '',
    employeeType: ROLES.WAITER
  });
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=800&fit=crop',
      title: 'Need some Pizza, yo?',
      description: 'C\'mon and order from nearby Pizza delivery and pickup restaurants'
    },
    {
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=800&fit=crop',
      title: 'Craving Pasta?',
      description: 'Delicious Italian pasta dishes delivered to your door'
    },
    {
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=800&fit=crop',
      title: 'Best Steaks in Town',
      description: 'Premium quality steaks cooked to perfection'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if employee code is required
    if (formData.role !== ROLES.CUSTOMER && !formData.employeeCode) {
      alert('Please enter your employee code');
      return;
    }

    // Mock login - pass employeeType if role is EMPLOYEE
    const success = login(
      formData.email, 
      formData.password, 
      formData.role,
      formData.role === ROLES.EMPLOYEE ? formData.employeeType : null
    );
    
    if (success) {
      // Redirect directly to the correct page based on role
      const actualRole = formData.role === ROLES.EMPLOYEE ? formData.employeeType : formData.role;
      
      if (actualRole === ROLES.ADMIN) {
        router.replace('/admin');
      } else if (actualRole === ROLES.MANAGER) {
        router.replace('/manager');
      } else if ([ROLES.CHEF, ROLES.WAITER, ROLES.DELIVERY, ROLES.SECURITY].includes(actualRole)) {
        router.replace('/employee');
      } else if (actualRole === ROLES.CUSTOMER) {
        router.replace('/customer');
      } else {
        router.replace('/dashboard');
      }
    } else {
      alert('Invalid credentials');
    }
  };

  const handleRoleChange = (role) => {
    setFormData({ ...formData, role, employeeCode: '', employeeType: ROLES.WAITER });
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
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Login to your account</p>

          {/* Role Selection */}
          <div className={styles.roleSelection}>
            <button
              className={`${styles.roleBtn} ${formData.role === ROLES.CUSTOMER ? styles.activeRole : ''}`}
              onClick={() => handleRoleChange(ROLES.CUSTOMER)}
            >
              Customer
            </button>
            <button
              className={`${styles.roleBtn} ${formData.role === ROLES.ADMIN ? styles.activeRole : ''}`}
              onClick={() => handleRoleChange(ROLES.ADMIN)}
            >
              Admin
            </button>
            <button
              className={`${styles.roleBtn} ${formData.role === ROLES.MANAGER ? styles.activeRole : ''}`}
              onClick={() => handleRoleChange(ROLES.MANAGER)}
            >
              Manager
            </button>
            <button
              className={`${styles.roleBtn} ${formData.role === ROLES.EMPLOYEE ? styles.activeRole : ''}`}
              onClick={() => handleRoleChange(ROLES.EMPLOYEE)}
            >
              Employee
            </button>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email"
                required
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Enter your password"
                required
                className={styles.input}
              />
            </div>

            {/* Employee Code Field - Only show for non-customers */}
            {formData.role !== ROLES.CUSTOMER && (
              <>
                <div className={styles.inputGroup}>
                  <label>Employee Code</label>
                  <input
                    type="text"
                    value={formData.employeeCode}
                    onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value })}
                    placeholder="Enter your employee code"
                    required
                    className={styles.input}
                  />
                  <p className={styles.helpText}>Required for staff members</p>
                </div>

                {/* Employee Type - Only show for Employee role */}
                {formData.role === ROLES.EMPLOYEE && (
                  <div className={styles.inputGroup}>
                    <label>Employee Type</label>
                    <select
                      value={formData.employeeType}
                      onChange={(e) => setFormData({ ...formData, employeeType: e.target.value })}
                      required
                      className={styles.select}
                    >
                      <option value={ROLES.WAITER}>Waiter</option>
                      <option value={ROLES.CHEF}>Chef</option>
                      <option value={ROLES.DELIVERY}>Delivery</option>
                      <option value={ROLES.SECURITY}>Security</option>
                    </select>
                    <p className={styles.helpText}>Select your job position</p>
                  </div>
                )}
              </>
            )}

            <div className={styles.options}>
              <label className={styles.checkbox}>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="/auth/forgot-password" className={styles.forgotLink}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" className={styles.loginBtn}>
              Sign In
            </button>

            <p className={styles.signupText}>
              Don't have an account? 
              <a href="/auth/register" className={styles.signupLink}> Sign Up</a>
            </p>
          </form>
        </div>
      </div>

      <button className={styles.fullscreenBtn}>
        ⤢
      </button>
    </div>
  );
}
