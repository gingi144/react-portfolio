// src/components/Iridescence.d.ts
import React from 'react';

declare interface IridescenceProps {
  color?: [number, number, number];
  speed?: number;
  amplitude?: number;
  mouseReact?: boolean;
  className?: string;
}

declare const Iridescence: React.FC<IridescenceProps>;

export default Iridescence;