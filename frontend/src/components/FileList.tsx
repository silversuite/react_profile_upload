import React, { useState, useEffect } from 'react';
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
  Box,
  IconButton,
  Link,
} from '@mui/material';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import DownloadIcon from '@mui/icons-material/Download';
import { getUserFiles } from '../services/api';
import { UserFile } from '../types';

const FileList: React.FC = () => {
  const [files, setFiles] = useState<UserFile[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const response = await getUserFiles();
      setFiles(response);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load files');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (error) {
    return (
      <Typography color="error">
        {error}
      </Typography>
    );
  }

  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Your Files
      </Typography>
      {files.length === 0 ? (
        <Typography variant="body1">
          No files uploaded yet
        </Typography>
      ) : (
        <List>
          {files.map((file) => (
            <ListItem
              key={file._id}
              sx={{
                border: '1px solid #e0e0e0',
                borderRadius: 1,
                mb: 1,
                '&:last-child': { mb: 0 },
              }}
            >
              <ListItemIcon>
                <InsertDriveFileIcon />
              </ListItemIcon>
              <ListItemText
                primary={file.originalname}
                secondary={
                  <Box component="span" sx={{ display: 'block' }}>
                    <Typography variant="body2" component="span">
                      Size: {formatFileSize(file.size)}
                    </Typography>
                    <br />
                    <Typography variant="body2" component="span">
                      Uploaded: {formatDate(file.uploadDate)}
                    </Typography>
                  </Box>
                }
              />
              <IconButton
                component={Link}
                href={`http://localhost:5000/${file.path}`}
                target="_blank"
                download
              >
                <DownloadIcon />
              </IconButton>
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default FileList;