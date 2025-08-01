import React from 'react';
import {
  Typography,
  CardContent,
  Avatar,
  Box,
} from '@mui/material';
import {
  Code,
  School,
  Work,
  LocationOn,
  Email,
  GitHub,
  LinkedIn,
} from '@mui/icons-material';
import GradientCard from '../components/GradientCard';
import InfoItem from '../components/InfoItem';
import SkillChip from '../components/SkillChip';

const Landing: React.FC = () => {

  const skills = [
    'React',
    'React Native',
    'Android',
    'IOS',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Java',
    'Kotlin',
    'Git',
    'MongoDB',
    'MySQL',
  ];

  const contactInfo = [
    { icon: <Email />, text: 'tony@s5tech.co' },
    { icon: <LocationOn />, text: 'Ha Noi, Vietnam' },
    { icon: <GitHub />, text: 'github.com/tony' },
    { icon: <LinkedIn />, text: 'linkedin.com/in/tony' },
  ];

  return (
    <Box sx={{ padding: 3 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', marginBottom: 4 }}>
        <Avatar
          src="https://img.freepik.com/premium-vector/cute-boy-smiling-cartoon-kawaii-boy-illustration-boy-avatar-happy-kid_1001605-3446.jpg"
          alt="Profile"
          sx={{ width: 160, height: 160, margin: '0 auto', marginBottom: 2 }}
        />
        <Typography variant="h2" sx={{ marginBottom: 1, color: 'primary.main' }}>
          Nguyen Van Thuy
        </Typography>
        <Typography variant="h3" sx={{ marginBottom: 2, color: 'text.secondary' }}>
          Front End Developer
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 600, margin: '0 auto', marginBottom: 3 }}>
          Passionate developer with experience in building modern web applications.
          I love creating user-friendly interfaces.
          Always eager to learn new technologies and contribute to meaningful projects.
        </Typography>
      </Box>

      {/* Skills Section */}
      <Box sx={{ marginBottom: 4, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom>
          Skills & Technologies
        </Typography>
        <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'center',
          gap: 1.5,
          maxWidth: 800,
          margin: '0 auto'
        }}>
          {skills.map((skill) => (
            <SkillChip key={skill} skill={skill} />
          ))}
        </Box>
      </Box>

      {/* Contact & Info Section */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        gap: 3 
      }}>
        {/* Contact Information Card */}
        <GradientCard>
          <CardContent sx={{ padding: 2.5 }}>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                color: 'white',
                fontWeight: 600,
                marginBottom: 2,
                textAlign: 'center',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)'
              }}
            >
              Contact Information
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {contactInfo.map((contact, index) => (
                <InfoItem 
                  key={index}
                  icon={contact.icon}
                  text={contact.text}
                />
              ))}
            </Box>
          </CardContent>
        </GradientCard>

        {/* Quick Facts Card */}
        <GradientCard gradient="linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)">
          <CardContent sx={{ padding: 2.5 }}>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                color: '#2c3e50',
                fontWeight: 600,
                marginBottom: 2,
                textAlign: 'center',
              }}
            >
              Quick Facts
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <InfoItem 
                icon={<School />}
                text="Study in Information Technology Field"
                backgroundColor="rgba(255,255,255,0.3)"
                iconBackgroundColor="rgba(255,255,255,0.6)"
                textColor="#2c3e50"
              />
              
              <InfoItem 
                icon={<Work />}
                text="6+ years of experience in development"
                backgroundColor="rgba(255,255,255,0.3)"
                iconBackgroundColor="rgba(255,255,255,0.6)"
                textColor="#2c3e50"
              />
              
              <InfoItem 
                icon={<Code />}
                text="Love to learn new technologies"
                backgroundColor="rgba(255,255,255,0.3)"
                iconBackgroundColor="rgba(255,255,255,0.6)"
                textColor="#2c3e50"
              />
            </Box>
          </CardContent>
        </GradientCard>

      </Box>
    </Box>
  );
};

export default Landing; 