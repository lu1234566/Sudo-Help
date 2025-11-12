import React from 'react';
import { NarrativeTone } from '../types';

interface AtmosphereDisplayProps {
  tone: NarrativeTone;
}

export const AtmosphereDisplay: React.FC<AtmosphereDisplayProps> = ({ tone }) => {
  const getAtmosphereClass = () => {
    switch (tone) {
      case NarrativeTone.Poetic:
      case NarrativeTone.Mythological:
        return 'atmosphere-stars';
      case NarrativeTone.Somber:
      case NarrativeTone.Intimate:
        return 'atmosphere-fog';
      case NarrativeTone.Epic:
        return 'atmosphere-embers';
      case NarrativeTone.Cinematic:
        return 'atmosphere-grain';
      default:
        return '';
    }
  };

  return <div className={`atmosphere-container ${getAtmosphereClass()}`}></div>;
};
