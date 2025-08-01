import React from 'react';
import { Typography, TypographyProps } from '@mui/material';

interface GradientTitleProps extends TypographyProps {
  children: React.ReactNode;
  gradient?: string;
}

const GradientTitle: React.FC<GradientTitleProps> = ({ 
  children, 
  gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  sx,
  ...props 
}) => {
  return (
    <Typography
      sx={{
        background: gradient,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 700,
        textAlign: 'center',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Typography>
  );
};

export default GradientTitle; 