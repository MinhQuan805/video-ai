import React from 'react';
import { TerminalSimulator } from '../../../../../../src/motion-library/code-terminal/TerminalSimulator';

export const Scene8BackendTesting: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TerminalSimulator
        title="claude — replica test suite"
        shell="zsh"
        prompt="~/my-app"
        command="/replica-skill:replica-backend && /replica-skill:replica-test"
        steps={[
          { text: 'Sign up & authentication APIs', tone: 'success', duration: '142ms', work: 0.18 },
          { text: 'Google Calendar sync webhooks', tone: 'success', duration: '210ms', work: 0.2 },
          { text: 'Stripe checkout & subscription billing', tone: 'success', duration: '320ms', work: 0.22 },
          { text: 'guest books meeting flow', tone: 'success', duration: '185ms', work: 0.18 },
          { text: 'host availability & timezone logic', tone: 'success', duration: '240ms', work: 0.2 },
          { text: 'guest cancel & automated refund flow', tone: 'success', duration: '195ms', work: 0.2 },
        ]}
        summary="✓ All 12 backend APIs & test suites passed cleanly"
        accentColor="#FF6B00"
        backgroundColor="transparent"
        speed={1.6}
        width={940}
        height={560}
      />
    </div>
  );
};

