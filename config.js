require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3001,
  CLOUDINARY: {
    cloud_name: 'dbsttwgzk',
    api_key: '775938465614364',
    api_secret: 'W__gOf_wyEDsBipgy1tJDji2SF4'
  },
  NODE_ENV: process.env.NODE_ENV || 'development'
}; 