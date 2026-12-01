import React from 'react';
import { ClaudeCodeTerminal } from '../../../../../../src/motion-library/terminals/ClaudeCodeTerminal';

export const Scene4ClaudeInstall: React.FC = () => {
  return (
    <div
      style={{
        width: 860,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ClaudeCodeTerminal
        title="Claude Code v2.0.0"
        userName="developer"
        model="Claude 3.7 Sonnet • Max 20x"
        cwd="~/my-app"
        whatsNewTitle="Installed Marketplace Skills"
        whatsNew={[
          '✓ /plugin marketplace add Jakeschincariol/replica-skill',
          '✓ /plugin install replica-skill · 11 skills loaded',
        ]}
        placeholder='Try "/replica-skill:replica-recon <app>"'
        prompt="/replica-skill:replica-recon calendly.com"
        accentColor="#FF6B00"
        width={860}
        height={560}
      />
    </div>
  );
};

