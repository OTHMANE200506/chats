
import React from 'react';

export interface Cat {
  id: number;
  name: string;
  breed: string;
  age: string;
  price: number;
  imageUrl: string;
  description: string;
}

export interface CareTip {
  id: number;
  title: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}
