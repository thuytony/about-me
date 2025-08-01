import React from 'react';
import { Chip, ChipProps } from '@mui/material';

interface SkillChipProps extends ChipProps {
  skill: string;
}

const SkillChip: React.FC<SkillChipProps> = ({ skill, sx, ...props }) => {
  return (
    <Chip
      label={skill}
      sx={{ 
        margin: 0.5,
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-2px) scale(1.05)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          backgroundColor: 'primary.main',
          color: 'white',
        },
        ...sx,
      }}
      color="primary"
      variant="outlined"
      {...props}
    />
  );
};

export default SkillChip; 