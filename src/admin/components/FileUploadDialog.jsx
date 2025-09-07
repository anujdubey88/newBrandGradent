import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  LinearProgress,
  Alert,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { CloudUpload, CheckCircle, Error } from '@mui/icons-material';

const FileUploadDialog = ({ open, onClose, onUpload, acceptedTypes, maxSize, multiple = true }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState(null);

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    
    // Validate files
    const validFiles = selectedFiles.filter(file => {
      const isValidType = acceptedTypes ? acceptedTypes.includes(file.type) : true;
      const isValidSize = maxSize ? file.size <= maxSize : true;
      return isValidType && isValidSize;
    });

    setFiles(validFiles);
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploadStatus('success');
            setTimeout(() => {
              onUpload(files);
              handleClose();
            }, 1000);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    } catch (error) {
      setUploadStatus('error');
      setUploading(false);
    }
  };

  const handleClose = () => {
    setFiles([]);
    setUploading(false);
    setUploadProgress(0);
    setUploadStatus(null);
    onClose();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Upload Files</DialogTitle>
      <DialogContent>
        {!uploading && !uploadStatus && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <input
              type="file"
              multiple={multiple}
              accept={acceptedTypes?.join(',')}
              onChange={handleFileSelect}
              style={{ display: 'none' }}
              id="file-upload-input"
            />
            <label htmlFor="file-upload-input">
              <Button
                component="span"
                variant="outlined"
                size="large"
                startIcon={<CloudUpload />}
              >
                Select Files
              </Button>
            </label>
            
            {acceptedTypes && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Accepted formats: {acceptedTypes.join(', ')}
              </Typography>
            )}
            
            {maxSize && (
              <Typography variant="body2" color="text.secondary">
                Maximum file size: {formatFileSize(maxSize)}
              </Typography>
            )}
          </Box>
        )}

        {files.length > 0 && !uploading && !uploadStatus && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Selected Files ({files.length})
            </Typography>
            <List>
              {files.map((file, index) => (
                <ListItem key={index}>
                  <ListItemText
                    primary={file.name}
                    secondary={formatFileSize(file.size)}
                  />
                  <Chip label={file.type.split('/')[1]} size="small" />
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        {uploading && (
          <Box sx={{ py: 4 }}>
            <Typography variant="h6" gutterBottom align="center">
              Uploading Files...
            </Typography>
            <LinearProgress variant="determinate" value={uploadProgress} />
            <Typography variant="body2" align="center" sx={{ mt: 1 }}>
              {uploadProgress}% complete
            </Typography>
          </Box>
        )}

        {uploadStatus === 'success' && (
          <Alert severity="success" sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <CheckCircle sx={{ mr: 1 }} />
              Files uploaded successfully!
            </Box>
          </Alert>
        )}

        {uploadStatus === 'error' && (
          <Alert severity="error" sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Error sx={{ mr: 1 }} />
              Upload failed. Please try again.
            </Box>
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={uploading}>
          Cancel
        </Button>
        {files.length > 0 && !uploading && !uploadStatus && (
          <Button onClick={handleUpload} variant="contained">
            Upload {files.length} File{files.length > 1 ? 's' : ''}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default FileUploadDialog;
