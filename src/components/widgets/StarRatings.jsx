import React from 'react';
import { Star, StarBorder } from '@mui/icons-material';
import { Box } from '@mui/material';

const StarRatings = ({ rating = 0 }) => {
  return (
    <div className='flex mb-1'>
      {[...Array(5)].map((_, i) => (
        <Box
          key={i}
          display="flex"
          alignItems="center"
          justifyContent="center"
          sx={{
            width: 22,
            height: 22,
            marginRight: i < 4 ? '2px' : 0, // evenly space stars
          }}
        >
          {i < rating ? (
            <Star sx={{ color: '#0f5d57', fontSize: 20 }} />
          ) : (
            <StarBorder sx={{ color: '#0f5d57', fontSize: 20 }} />
          )}
        </Box>
      ))}
    </div>
  );
};

export default StarRatings;
