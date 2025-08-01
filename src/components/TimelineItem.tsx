import React from 'react';
import { Box, Typography } from '@mui/material';

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ year, title, description }) => {
  return (
    <Box sx={{
      position: 'relative',
      marginBottom: 3,
      paddingLeft: 8,
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateX(8px)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        left: 16,
        top: 12,
        width: 20,
        height: 20,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
        border: '4px solid white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        zIndex: 2,
      },
    }}>
      <Typography variant="h6" sx={{ 
        color: 'rgba(255,255,255,0.9)',
        fontWeight: 600,
        marginBottom: 1
      }}>
        {year}
      </Typography>
      <Typography variant="h5" gutterBottom sx={{ 
        color: 'white',
        fontWeight: 600,
        marginBottom: 1
      }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ 
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 1.6
      }}>
        {description}
      </Typography>
    </Box>
  );
};

export default TimelineItem; 