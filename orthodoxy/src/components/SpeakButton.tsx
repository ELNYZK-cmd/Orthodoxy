import { useState } from 'react';
import type { Lang } from '../i18n';

/** قراءة صوتية عبر المتصفح (Web Speech). تتوقف على توفر صوت للغة في جهاز المستخدم. */
export default function SpeakButton({ text, lang }: { text: string; lang: Lang }) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [on, setOn] = useState(false);
  if (!supported) return null;

  const toggle = () => {
    const s = window.speechSynthesis;
    if (on) {
      s.cancel();
      setOn(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ar' ? 'ar-SA' : 'en-GB';
    u.onend = () => setOn(false);
    u.onerror = () => setOn(false);
    s.cancel();
    s.speak(u);
    setOn(true);
  };

  return (
    <button type="button" className="btn small" onClick={toggle} aria-pressed={on}>
      {on ? (lang === 'ar' ? '■ إيقاف' : '■ Stop') : lang === 'ar' ? '▶ استمع' : '▶ Listen'}
    </button>
  );
}
