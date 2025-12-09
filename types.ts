import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface StaffMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface FeaturePoint {
  title: string;
  description: string;
  icon?: React.ReactNode;
}