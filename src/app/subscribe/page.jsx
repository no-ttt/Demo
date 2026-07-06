import { Suspense } from 'react';
import { SubscribePage } from '../../sections/subscribe/SubscribePage.jsx';

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SubscribePage />
    </Suspense>
  );
}
