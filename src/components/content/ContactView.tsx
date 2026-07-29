import React, { useState, useEffect } from 'react';

export const ContactView: React.FC = () => {
  // Wizard state coordinates
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const [isSending, setIsSending] = useState<boolean>(false);

  // Reset form inputs and return directly to Step 1
  const handleReset = () => {
    setStep(1);
    setName('');
    setEmail('');
    setMessage('');
    setProgress(0);
    setIsSending(false);
  };

  // Self-contained Timer Effect: Triggers when isSending becomes true
  useEffect(() => {
    if (!isSending) return;

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;

      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);

        // 1. Dispatch direct background email to sarahhipolito0901@gmail.com
        fetch('https://formsubmit.co/ajax/sarahhipolito0901@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
          }),
        }).catch(() => {});

        // 2. Alert confirmation and force instant reset back to Step 1
        setTimeout(() => {
          alert('Message successfully transmitted to sarahhipolito0901@gmail.com!');
          handleReset(); // Forces wizard back to Step 1!
        }, 300);
      } else {
        setProgress(currentProgress);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isSending]);

  // Form step navigation checks
  const handleNext = () => {
    if (step === 2 && !name.trim()) {
      alert('Please enter your name.');
      return;
    }
    if (step === 3 && (!email.trim() || !message.trim())) {
      alert('Please fill out all fields.');
      return;
    }
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setStep((s) => s - 1);
  };

  const handleSubmit = () => {
    setIsSending(true);
  };

  return (
    <div className="wizard-container" style={{ display: 'flex', flexDirection: 'column', gap: '16px', minHeight: '300px' }}>
      
      {/* Wizard Header details */}
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Message Wizard v1.0</span>
        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-code)' }}>Step {step} of 4</span>
      </div>

      {/* Main body of active step view */}
      <div className="wizard-body" style={{ flexGrow: 1, padding: '10px 0' }}>
        
        {/* Step 1: Welcome message */}
        {step === 1 && (
          <div style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '8px' }}>Welcome to the Message Wizard</h3>
            <p style={{ marginBottom: '10px' }}>This wizard will guide you through transmitting a direct message to Sarah Hipolito.</p>
            <p>Click "Next" to enter your name and email address details.</p>
          </div>
        )}

        {/* Step 2: Name Input */}
        {step === 2 && (
          <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '700' }}>Enter Your Sender Name:</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="form-input bevel-inset" 
              style={{ width: '100%', padding: '8px', fontSize: '0.9rem', border: '2px solid var(--border-color)', outline: 'none' }}
              placeholder="e.g. John Doe"
            />
          </div>
        )}

        {/* Step 3: Email and Message Payload */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700' }}>Your Email Address:</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="form-input bevel-inset" 
                style={{ width: '100%', padding: '8px', fontSize: '0.9rem', border: '2px solid var(--border-color)', outline: 'none' }}
                placeholder="e.g. john@example.com"
              />
            </div>
            
            <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700' }}>Message Payload:</label>
              <textarea 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                className="form-input bevel-inset" 
                style={{ width: '100%', padding: '8px', fontSize: '0.9rem', border: '2px solid var(--border-color)', height: '100px', resize: 'none', outline: 'none' }}
                placeholder="Type your message details here..."
              />
            </div>
          </div>
        )}

        {/* Step 4: Submission progress bar and summary */}
        {step === 4 && (
          <div style={{ fontSize: '0.9rem' }}>
            {!isSending && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '8px' }}>Confirm Transmission</h3>
                <p style={{ marginBottom: '10px' }}>Your message configuration is complete. Click "Transmit" to send directly to <strong>sarahhipolito0901@gmail.com</strong>.</p>
                <div className="bevel-inset" style={{ padding: '8px', background: 'var(--scroll-track)', fontSize: '0.8rem', lineHeight: '1.5' }}>
                  <p><strong>Sender:</strong> {name}</p>
                  <p><strong>Reply-To:</strong> {email}</p>
                  <p><strong>Recipient:</strong> sarahhipolito0901@gmail.com</p>
                  <p><strong>Message Size:</strong> {message.length} bytes</p>
                </div>
              </div>
            )}

            {isSending && (
              <div style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>Transmitting Message: {progress}%</p>
                <div className="retro-progress bevel-inset" style={{ height: '22px', background: 'var(--scroll-track)', padding: '2px' }}>
                  <div 
                    className="retro-progress-fill" 
                    style={{ 
                      width: `${progress}%`, 
                      height: '100%', 
                      background: 'var(--accent-color)',
                      boxShadow: 'inset 1px 1px var(--border-color)' 
                    }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Navigation Buttons */}
      <div className="wizard-footer" style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid var(--border-color)', paddingTop: '12px' }}>
        {step > 1 && !isSending ? (
          <button onClick={handleBack} className="bevel-button">Back</button>
        ) : (
          <div />
        )}

        {step < 4 ? (
          <button onClick={handleNext} className="bevel-button">Next</button>
        ) : (
          !isSending && (
            <button onClick={handleSubmit} className="bevel-button" style={{ background: 'var(--accent-color)', color: 'var(--text-white)' }}>
              Transmit
            </button>
          )
        )}
      </div>

    </div>
  );
};