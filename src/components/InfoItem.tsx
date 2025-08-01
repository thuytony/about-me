import React from 'react';
import { Box, Typography } from '@mui/material';

interface InfoItemProps {
  icon: React.ReactNode;
  text: string;
  backgroundColor?: string;
  iconBackgroundColor?: string;
  textColor?: string;
  iconSize?: number;
}

const InfoItem: React.FC<InfoItemProps> = ({ 
  icon, 
  text, 
  backgroundColor = 'rgba(255,255,255,0.08)',
  iconBackgroundColor = 'rgba(255,255,255,0.15)',
  textColor = 'white',
  iconSize = 32
}) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        padding: 1.5,
        backgroundColor,
        borderRadius: 1.5,
        transition: 'all 0.2s ease',
        '&:hover': {
          backgroundColor: backgroundColor.replace('0.08', '0.15').replace('0.3', '0.4'),
          transform: 'scale(1.01)',
        }
      }}
    >
      <Box sx={{ 
        marginRight: 1.5, 
        color: textColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: iconSize,
        height: iconSize,
        borderRadius: '50%',
        backgroundColor: iconBackgroundColor,
      }}>
        {icon}
      </Box>
      <Typography 
        variant="body2" 
        sx={{ 
          color: textColor,
          fontWeight: 500,
          fontSize: '1rem'
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

export default InfoItem; 