import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Programs from '../components/Programs';
import SystemConsole from '../components/SystemConsole';
import Pricing from '../components/Pricing';
import ScheduleAndBmi from '../components/ScheduleAndBmi';
import Trainers from '../components/Trainers';
import Testimonials from '../components/Testimonials';
import CtaBanner from '../components/CtaBanner';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import TrialModal from '../components/TrialModal';

export default function LandingPage({ showToast }) {
  const [loginState, setLoginState] = useState({ open: false, role: 'member' });
  const [trialState, setTrialState] = useState({ open: false, plan: 'Pro Performance', note: '' });

  function openLogin(role = 'member') {
    setLoginState({ open: true, role });
  }

  function openTrial({ plan = 'Pro Performance', note = '' } = {}) {
    setTrialState({ open: true, plan, note });
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar onOpenLogin={openLogin} onOpenTrial={openTrial} />

      <main id="main-content">
        <Hero onOpenTrial={openTrial} />
        <Marquee />
        <Programs onOpenTrial={openTrial} />
        <SystemConsole onOpenLogin={openLogin} showToast={showToast} />
        <Pricing onOpenTrial={openTrial} />
        <ScheduleAndBmi onOpenTrial={openTrial} showToast={showToast} />
        <Trainers onOpenTrial={openTrial} />
        <Testimonials />
        <CtaBanner showToast={showToast} />
      </main>

      <Footer onOpenLogin={openLogin} />

      <LoginModal
        open={loginState.open}
        initialRole={loginState.role}
        onClose={() => setLoginState((s) => ({ ...s, open: false }))}
        showToast={showToast}
      />

      <TrialModal
        open={trialState.open}
        initialPlan={trialState.plan}
        note={trialState.note}
        onClose={() => setTrialState((s) => ({ ...s, open: false }))}
        showToast={showToast}
      />
    </>
  );
}
