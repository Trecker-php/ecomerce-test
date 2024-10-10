import { useEffect, useState } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

interface RecaptchaProps {
  action: string;
  onVerify: (token: string) => void;
}

const Recaptcha: React.FC<RecaptchaProps> = ({ action, onVerify }) => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [shouldExecute, setShouldExecute] = useState(false);

  useEffect(() => {
    if (!executeRecaptcha || !shouldExecute) {
      return;
    }

    const handleReCaptchaVerify = async () => {
      try {
        const token = await executeRecaptcha(action);
        onVerify(token);
      } catch (error) {
        console.error('Error executing reCAPTCHA:', error);
      } finally {
        setShouldExecute(false);
      }
    };

    handleReCaptchaVerify();
  }, [executeRecaptcha, action, onVerify, shouldExecute]);

  const startRecaptcha = () => {
    setShouldExecute(true);
  };

  return (
    <button id="recaptcha-button" onClick={startRecaptcha} type="button" className="hidden">
      Verificar reCAPTCHA
    </button>
  );
};

export default Recaptcha;