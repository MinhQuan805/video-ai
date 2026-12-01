// ========================================================
// COMMAND MATRIX CARD (Aliases for backward-compatibility)
// Re-exported from CommandMatrixCard for generic motion library use.
// ========================================================

import React from 'react';
import {
  CommandMatrixCard,
  CommandMatrixCardProps,
  CommandPillItem,
} from './CommandMatrixCard';

export type SkillItem = CommandPillItem;
export type ElevenSkillsCardProps = CommandMatrixCardProps;

export const DEFAULT_LEFT_SKILLS: SkillItem[] = [
  { prefix: '/replica-', name: 'recon' },
  { prefix: '/replica-', name: 'design' },
  { prefix: '/replica-', name: 'backend' },
  { prefix: '/replica-', name: 'diff' },
  { prefix: '/replica-', name: 'brand' },
  { prefix: '/replica-', name: 'deploy' },
];

export const DEFAULT_RIGHT_SKILLS: SkillItem[] = [
  { prefix: '/replica-', name: 'architect' },
  { prefix: '/replica-', name: 'build' },
  { prefix: '/replica-', name: 'test' },
  { prefix: '/replica-', name: 'entrepreneur' },
  { prefix: '/replica-', name: 'launch' },
];

export const ElevenSkillsCard: React.FC<ElevenSkillsCardProps> = (props) => {
  return (
    <CommandMatrixCard
      repoPath={props.repoPath ?? 'github.com/developer/skills'}
      numberText={props.numberText ?? '11'}
      skillsLabel={props.skillsLabel ?? 'skills'}
      leftSkills={props.leftSkills ?? DEFAULT_LEFT_SKILLS}
      rightSkills={props.rightSkills ?? DEFAULT_RIGHT_SKILLS}
      {...props}
    />
  );
};
