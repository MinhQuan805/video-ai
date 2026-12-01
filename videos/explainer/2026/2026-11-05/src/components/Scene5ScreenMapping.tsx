import React from 'react';
import { ScreenFlowDiagram } from '../../../../../../src/motion-library/cards/ScreenFlowDiagram';

export const Scene5ScreenMapping: React.FC = () => {
  return (
    <div
      style={{
        width: 860,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ScreenFlowDiagram
        headerLogo="icon/calendly.png"
        headerDomain="calendly.com"
        footerDoc="replica/recon.md"
        width={860}
        height={600}
        delay={0}
        ledColor="#FF6B00"
      />
    </div>
  );
};

