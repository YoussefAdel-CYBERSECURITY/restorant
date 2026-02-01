'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ROLES } from '@/lib/auth';
import styles from './register.module.css';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: ROLES.CUSTOMER,
    employeeCode: '',
    employeeType: ROLES.WAITER
  });
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=800&fit=crop',
      title: 'Join Our Family',
      description: 'Create an account and enjoy exclusive offers and rewards'
    },
    {
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=800&fit=crop',
      title: 'Fresh & Delicious',
      description: 'Experience the finest quality ingredients in every dish'
    },
    {
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=800&fit=crop',
      title: 'Fast Delivery',
      description: 'Get your favorite meals delivered hot and fresh to your door'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    // Check if employee code is required
    if (formData.role !== ROLES.CUSTOMER && !formData.employeeCode) {
      alert('Please enter your employee code');
      return;
    }

    // Mock registration
    console.log('Registration data:', {
      ...formData,
      actualRole: formData.role === ROLES.EMPLOYEE ? formData.employeeType : formData.role
    });
    alert('Account created successfully!');
    router.push('/auth/login');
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
          <h1 className={styles.title}>Create Account</h1>
          <p className={styles.subtitle}>Sign up to get started</p>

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
              <label>Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                required
                className={styles.input}
              />
            </div>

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
              <label>Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter your phone number"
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
                placeholder="Create a password"
                required
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Confirm Password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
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

            <div className={styles.terms}>
              <label className={styles.checkbox}>
                <input type="checkbox" required />
                <span>I agree to the <a href="#">Terms & Conditions</a></span>
              </label>
            </div>

            <button type="submit" className={styles.signupBtn}>
              Create Account
            </button>

            <p className={styles.loginText}>
              Already have an account? 
              <a href="/auth/login" className={styles.loginLink}> Sign In</a>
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
