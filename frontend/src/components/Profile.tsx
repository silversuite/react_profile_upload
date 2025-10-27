import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Avatar,
  Alert,
} from '@mui/material';
import { getProfile, updateProfile, uploadProfilePicture } from '../services/api';
import { User } from '../types';

const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const userData = await getProfile();
      setUser(userData);
      setFormData({
        username: userData.username,
        email: userData.email,
        bio: userData.bio || '',
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load profile');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updatedUser = await updateProfile(formData);
      setUser(updatedUser);
      setIsEditing(false);
      setSuccess('Profile updated successfully');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleProfilePicture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const response = await uploadProfilePicture(e.target.files[0]);
        setUser(prev => prev ? { ...prev, profilePicture: response.path } : null);
        setSuccess('Profile picture updated successfully');
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to upload profile picture');
      }
    }
  };

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
          <Box sx={{ flex: { xs: '1', md: '0 0 33.333%' }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar
              src={user.profilePicture ? `http://localhost:5000/${user.profilePicture}` : undefined}
              sx={{ width: 200, height: 200, mb: 2 }}
            />
            <Button
              variant="contained"
              component="label"
              sx={{ mb: 2 }}
            >
              Upload Picture
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleProfilePicture}
              />
            </Button>
          </Box>
          <Box sx={{ flex: { xs: '1', md: '0 0 66.666%' } }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}
            {isEditing ? (
              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="username"
                  label="Username"
                  value={formData.username}
                  onChange={handleChange}
                />
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="email"
                  label="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
                <TextField
                  margin="normal"
                  fullWidth
                  name="bio"
                  label="Bio"
                  multiline
                  rows={4}
                  value={formData.bio}
                  onChange={handleChange}
                />
                <Box sx={{ mt: 2 }}>
                  <Button type="submit" variant="contained" sx={{ mr: 1 }}>
                    Save
                  </Button>
                  <Button onClick={() => setIsEditing(false)}>Cancel</Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Username: {user.username}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  Email: {user.email}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  Bio: {user.bio || 'No bio added yet'}
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => setIsEditing(true)}
                  sx={{ mt: 2 }}
                >
                  Edit Profile
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Profile;