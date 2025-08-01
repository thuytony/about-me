import React from 'react';
import { Button, ButtonGroup } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <ButtonGroup 
      variant="text"
      sx={{
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 1,
      }}
    >
      <Button
        sx={{
          color: 'white',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          },
          ...(isActive('/') && {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          }),
        }}
        onClick={() => handleNavigation('/')}
      >
        Home
      </Button>
      <Button
        sx={{
          color: 'white',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          },
          ...(isActive('/projects') && {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          }),
        }}
        onClick={() => handleNavigation('/projects')}
      >
        Projects
      </Button>
      <Button
        sx={{
          color: 'white',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          },
          ...(isActive('/about') && {
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          }),
        }}
        onClick={() => handleNavigation('/about')}
      >
        About
      </Button>
    </ButtonGroup>
  );
};

export default Navigation; 