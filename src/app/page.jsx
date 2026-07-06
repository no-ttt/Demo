'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Nav } from '../sections/marketing/Nav.jsx';
import { Hero } from '../sections/marketing/Hero.jsx';
import { Stats } from '../sections/marketing/Stats.jsx';
import { Features } from '../sections/marketing/Features.jsx';
import { HowItWorks } from '../sections/marketing/HowItWorks.jsx';
import { Pricing } from '../sections/marketing/Pricing.jsx';
import { FAQ } from '../sections/marketing/FAQ.jsx';
import { Quote } from '../sections/marketing/Quote.jsx';
import { FinalCTA } from '../sections/marketing/FinalCTA.jsx';
import { Footer } from '../sections/marketing/Footer.jsx';
import { useRevealAndIcons } from '../hooks/useRevealAndIcons.js';
import { isLoggedIn, setLoggedIn, savePendingIntent, getSubscription } from '../lib/auth.js';

export default function MarketingPage() {
  const router = useRouter();
  const [loggedIn, setLoggedInState] = React.useState(false);
  const [subscription, setSubscriptionState] = React.useState(null);
  useRevealAndIcons();

  React.useEffect(() => {
    setLoggedInState(isLoggedIn());
    setSubscriptionState(getSubscription());
  }, []);

  const goSubscribe = (planName) => {
    if (isLoggedIn()) {
      router.push('/subscribe?plan=' + encodeURIComponent(planName));
      return;
    }
    savePendingIntent({ type: 'subscribe', plan: planName });
    router.push('/login');
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setLoggedInState(false);
  };

  return (
    <React.Fragment>
      <Nav
        loggedIn={loggedIn}
        subscription={subscription}
        onLogin={() => router.push('/login')}
        onSignup={() => router.push('/signup')}
        onSubscribe={() => router.push('/subscribe')}
        onLogout={handleLogout}
      />
      <Hero onSubscribe={goSubscribe} />
      <Stats />
      <Features />
      <HowItWorks />
      <Pricing onSubscribe={goSubscribe} />
      <FAQ />
      <Quote />
      <FinalCTA onSubscribe={goSubscribe} />
      <Footer />
    </React.Fragment>
  );
}
