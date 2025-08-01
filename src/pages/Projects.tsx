import React from 'react';
import {
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Box,
} from '@mui/material';
import {
  GitHub,
  Launch,
  Code,
  School,
  Work,
} from '@mui/icons-material';
import GradientTitle from '../components/GradientTitle';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: 'work' | 'personal' | 'academic';
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

const Projects: React.FC = () => {

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
      category: 'work',
      githubUrl: 'https://github.com/yourusername/ecommerce-platform',
      liveUrl: 'https://ecommerce-demo.com',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      technologies: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
      category: 'personal',
      githubUrl: 'https://github.com/yourusername/task-manager',
      liveUrl: 'https://task-manager-demo.com',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop',
    },
    {
      id: 3,
      title: 'Machine Learning Research',
      description: 'Research project on implementing and optimizing machine learning algorithms for image recognition using Python and TensorFlow.',
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'NumPy', 'Pandas'],
      category: 'academic',
      githubUrl: 'https://github.com/yourusername/ml-research',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop',
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'A weather dashboard that displays current weather conditions and forecasts using external APIs and interactive charts.',
      technologies: ['React', 'Chart.js', 'OpenWeather API', 'CSS3'],
      category: 'personal',
      githubUrl: 'https://github.com/yourusername/weather-dashboard',
      liveUrl: 'https://weather-demo.com',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=400&h=200&fit=crop',
    },
    {
      id: 5,
      title: 'Inventory Management System',
      description: 'Enterprise-level inventory management system with barcode scanning, reporting, and analytics features.',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Angular', 'Docker'],
      category: 'work',
      githubUrl: 'https://github.com/yourusername/inventory-system',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop',
    },
    {
      id: 6,
      title: 'Mobile Fitness App',
      description: 'Cross-platform mobile application for tracking workouts, nutrition, and fitness goals with social features.',
      technologies: ['React Native', 'Firebase', 'Redux', 'Expo'],
      category: 'personal',
      githubUrl: 'https://github.com/yourusername/fitness-app',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop',
    },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'work':
        return <Work />;
      case 'personal':
        return <Code />;
      case 'academic':
        return <School />;
      default:
        return <Code />;
    }
  };

  return (
    <Box sx={{ padding: 3 }}>
      <GradientTitle variant="h1" gutterBottom sx={{ marginBottom: 2 }}>
        Past Projects
      </GradientTitle>
      <Typography variant="body1" sx={{ marginBottom: 4, textAlign: 'center', color: 'text.secondary' }}>
        Here are some of the projects I've worked on, including academic work and personal projects.
      </Typography>

      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
        gap: 3 
      }}>
        {projects.map((project) => (
          <Card 
            key={project.id} 
            sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              transition: 'all 0.3s ease-in-out',
              cursor: 'pointer',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                '& .project-image': {
                  transform: 'scale(1.05)',
                }
              }
            }}
          >
              <Box sx={{
                height: 200,
                overflow: 'hidden',
                position: 'relative',
              }}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease-in-out'
                    }}
                  />
                ) : (
                  <Box sx={{
                    height: '100%',
                    backgroundColor: 'grey.200',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'grey.500',
                  }}>
                    <Typography variant="h6" color="textSecondary">
                      {project.title}
                    </Typography>
                  </Box>
                )}
                <Box sx={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  zIndex: 1,
                }}>
                  <Chip
                    label={project.category}
                    color={'primary'}
                    size="small"
                    icon={getCategoryIcon(project.category)}
                    sx={{
                      backgroundColor: 'rgba(136, 103, 212, 0.9)',
                      backdropFilter: 'blur(10px)',
                    }}
                  />
                </Box>
              </Box>
              
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h4" gutterBottom>
                  {project.title}
                </Typography>
                
                <Typography variant="body2" color="textSecondary" paragraph>
                  {project.description}
                </Typography>
                
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {project.technologies.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      variant="outlined"
                      sx={{ 
                        fontSize: '0.75rem',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          backgroundColor: 'primary.main',
                          color: 'white',
                          transform: 'scale(1.05)',
                        }
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
              
              <CardActions sx={{ padding: 2, justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {project.githubUrl && (
                    <Button
                      size="small"
                      startIcon={<GitHub />}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      sx={{
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                        }
                      }}
                    >
                      Code
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      size="small"
                      startIcon={<Launch />}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      sx={{
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                        }
                      }}
                    >
                      Live Demo
                    </Button>
                  )}
                </Box>
              </CardActions>
            </Card>
          ))}
      </Box>
    </Box>
  );
};

export default Projects; 