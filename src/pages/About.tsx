import React from 'react';
import {
  Typography,
  CardContent,
  Box,
} from '@mui/material';
import {
  School,
  Favorite,
  SportsEsports,
  MusicNote,
  Book,
  Explore,
  Timeline,
  EmojiEvents,
} from '@mui/icons-material';
import GradientCard from '../components/GradientCard';
import InfoItem from '../components/InfoItem';
import TimelineItem from '../components/TimelineItem';
import GradientTitle from '../components/GradientTitle';

const About: React.FC = () => {
  const timeline = [
    {
      year: '2023',
      title: 'Senior Developer',
      description: 'Leading development team and mentoring junior developers',
    },
    {
      year: '2021',
      title: 'Full Stack Developer',
      description: 'Working on enterprise applications and cloud solutions',
    },
    {
      year: '2019',
      title: 'Junior Developer',
      description: 'Started career in web development and mobile apps',
    },
    {
      year: '2018',
      title: 'Computer Science Graduate',
      description: 'Graduated with honors from University of Technology',
    },
  ];

  const interests = [
    { icon: <SportsEsports />, text: 'Gaming & Esports' },
    { icon: <MusicNote />, text: 'Playing Guitar & Piano' },
    { icon: <Book />, text: 'Reading Tech Books & Sci-Fi' },
    { icon: <Explore />, text: 'Traveling & Photography' },
    { icon: <School />, text: 'Psychology & Human Behavior' },
    { icon: <Timeline />, text: 'Data Science & AI' },
  ];

  const goals = [
    'Master advanced React patterns and state management',
    'Contribute to open source projects',
    'Learn cloud architecture and DevOps',
    'Build a successful startup',
    'Mentor and help other developers grow',
    'Travel to 20+ countries',
  ];

  return (
    <Box sx={{ padding: 3 }}>
      {/* Introduction */}
      <Box sx={{ 
        marginBottom: 4, 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 3,
        padding: 4,
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Typography variant="h1" gutterBottom sx={{ color: 'white', fontWeight: 700 }}>
          About Me
        </Typography>
        <Typography 
          variant="h5" 
          sx={{ 
            fontStyle: 'italic', 
            color: 'rgba(255,255,255,0.9)', 
            marginBottom: 3,
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}
        >
          "Frontend Developer"
        </Typography>
        <Typography variant="body1" sx={{ 
          color: 'rgba(255,255,255,0.95)',
          fontSize: '1.1rem',
          lineHeight: 1.8,
          maxWidth: 800,
          margin: '0 auto'
        }}>
          Hi! I'm a passionate developer who loves creating meaningful solutions that make a difference. 
          I believe in the power of technology to solve real-world problems and improve people's lives.
          When I'm not coding, you can find me exploring new technologies, contributing to open source, 
          or sharing knowledge with the developer community.
        </Typography>
      </Box>

      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        gap: 4 
      }}>
        {/* Timeline */}
        <GradientCard>
          <CardContent sx={{ padding: 3 }}>
            <Typography variant="h3" gutterBottom sx={{ 
              color: 'white', 
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              marginBottom: 3
            }}>
              <Timeline style={{ marginRight: 12, fontSize: '2rem' }} />
              My Journey
            </Typography>
            <Box sx={{
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 24,
                top: 0,
                bottom: 0,
                width: 3,
                background: 'linear-gradient(180deg, #ff6b6b, #4ecdc4)',
                borderRadius: 2,
              },
            }}>
              {timeline.map((item, index) => (
                <TimelineItem 
                  key={index}
                  year={item.year}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </Box>
          </CardContent>
        </GradientCard>

        {/* Interests */}
        <GradientCard gradient="linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)">
          <CardContent sx={{ padding: 3 }}>
            <Typography variant="h3" gutterBottom sx={{ 
              color: '#2c3e50', 
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              marginBottom: 3
            }}>
              <Favorite style={{ marginRight: 12, fontSize: '2rem', color: '#e74c3c' }} />
              Interests & Hobbies
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {interests.map((interest, index) => (
                <InfoItem
                  key={index}
                  icon={interest.icon}
                  text={interest.text}
                  backgroundColor="rgba(255,255,255,0.3)"
                  iconBackgroundColor="rgba(255,255,255,0.6)"
                  textColor="#2c3e50"
                  iconSize={40}
                />
              ))}
            </Box>
          </CardContent>
        </GradientCard>
      </Box>

      {/* Goals */}
      <GradientCard sx={{ marginTop: 4 }}>
        <CardContent sx={{ padding: 3 }}>
          <Typography variant="h3" gutterBottom sx={{ 
            color: 'white', 
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            marginBottom: 3
          }}>
            <EmojiEvents style={{ marginRight: 12, fontSize: '2rem' }} />
            Goals & Aspirations
          </Typography>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2 
          }}>
            {goals.map((goal, index) => (
              <Box
                key={index}
                sx={{
                  padding: 2.5,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: 2,
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    transform: 'translateY(-4px) scale(1.02)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                  }
                }}
              >
                <Typography variant="body1" sx={{ 
                  color: 'white',
                  fontWeight: 500,
                  lineHeight: 1.6,
                  textAlign: 'center'
                }}>
                  {goal}
                </Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </GradientCard>
    </Box>
  );
};

export default About; 