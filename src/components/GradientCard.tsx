import React from 'react';
import { Paper, PaperProps } from '@mui/material';

interface GradientCardProps extends PaperProps {
  gradient?: string;
  hoverEffect?: boolean;
  children: React.ReactNode;
}

const GradientCard: React.FC<GradientCardProps> = ({ 
  children, 
  gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  hoverEffect = true,
  sx,
  ...props 
}) => {
  return (
    <Paper
      elevation={4}
      sx={{
        background: gradient,
        borderRadius: 2,
        overflow: 'hidden',
        position: 'relative',
        transition: 'all 0.3s ease-in-out',
        ...(hoverEffect && {
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 24px rgba(0,0,0,0.2)',
          },
        }),
        ...sx,
      }}
      {...props}
    >
      {children}
    </Paper>
  );
};

export default GradientCard; 