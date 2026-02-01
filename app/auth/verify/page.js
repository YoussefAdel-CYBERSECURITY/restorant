'use client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/UI/Button';
import styles from '../auth.module.css';

export default function VerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError('');
    
    // Auto-focus next input
    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      document.getElementById(`code-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;
    
    const newCode = pastedData.split('').concat(Array(6).fill('')).slice(0, 6);
    setCode(newCode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const verificationCode = code.join('');
    if (verificationCode.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Mock verification - accept any 6-digit code
      router.push('/auth/login?verified=true');
    }, 1500);
  };

  const handleResend = async () => {
    setResending(true);
    setResendSuccess(false);
    
    // Simulate API call
    setTimeout(() => {
      setResending(false);
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.authBox}>
        <div className={styles.logo}>📧</div>
        <h1 className={styles.title}>Verify Your Account</h1>
        <p className={styles.subtitle}>
          We've sent a 6-digit code to <strong>{email || 'your email'}</strong>
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && (
            <div className={styles.errorAlert}>{error}</div>
          )}
          
          {resendSuccess && (
            <div className={styles.successAlert}>Code resent successfully!</div>
          )}

          <div className={styles.codeInputs}>
            {code.map((digit, index) => (
              <input
                key={index}
                id={`code-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className={`${styles.codeInput} ${error ? styles.inputError : ''}`}
                disabled={loading}
              />
            ))}
          </div>

          <Button 
            type="submit" 
            disabled={loading || code.join('').length !== 6}
            variant="primary"
          >
            {loading ? 'Verifying...' : 'Verify Account'}
          </Button>

          <div className={styles.resendSection}>
            <span className={styles.text}>Didn't receive the code?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className={styles.linkButton}
            >
              {resending ? 'Sending...' : 'Resend Code'}
            </button>
          </div>

          <div className={styles.divider}>
            <span>Wrong email?</span>
          </div>

          <Link href="/auth/register">
            <Button variant="outline" type="button">
              Back to Register
            </Button>
          </Link>
        </form>
      </div>
    </div>
  );
}
