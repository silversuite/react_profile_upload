import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  LinearProgress,
  Paper,
  Alert,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { uploadFile } from '../services/api';

interface FileUploadProps {
  onUploadSuccess: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUploadSuccess }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    try {
      await uploadFile(selectedFile);
      setSelectedFile(null);
      onUploadSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        sx={{ cursor: 'pointer' }}
      >
        {error && (
          <Alert severity="error" sx={{ mb: 2, width: '100%' }}>
            {error}
          </Alert>
        )}
        
        <CloudUploadIcon sx={{ fontSize: 48, mb: 2 }} color="primary" />
        <Typography variant="h6" gutterBottom>
          Upload File
        </Typography>
        
        <Button
          variant="contained"
          component="label"
          sx={{ mb: 2 }}
        >
          Select File
          <input
            type="file"
            hidden
            onChange={handleFileSelect}
          />
        </Button>

        {selectedFile && (
          <Typography variant="body2" gutterBottom>
            Selected: {selectedFile.name}
          </Typography>
        )}

        {uploading && (
          <Box sx={{ width: '100%', mt: 2 }}>
            <LinearProgress />
          </Box>
        )}

        <Button
          variant="contained"
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
          sx={{ mt: 2 }}
        >
          Upload
        </Button>
      </Box>
    </Paper>
  );
};

export default FileUpload;