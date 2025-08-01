import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import Navigation from './Navigation';

const CustomAppBar: React.FC = () => {
  return (
    <AppBar 
      position="static" 
      sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Toolbar 
        sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '12px 24px',
          minHeight: '70px',
        }}
      >
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: 700,
            color: 'white',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            letterSpacing: '0.5px',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          About Me
        </Typography>
        <Navigation />
      </Toolbar>
    </AppBar>
  );
};

export default CustomAppBar; 