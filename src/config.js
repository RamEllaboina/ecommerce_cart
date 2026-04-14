const config = {
  apiUrl: process.env.REACT_APP_API_URL || 'https://api.estore.com',
  appName: process.env.REACT_APP_APP_NAME || 'E-Store',
  version: process.env.REACT_APP_VERSION || '1.0.0',
  enableAnalytics: process.env.REACT_APP_ENABLE_ANALYTICS === 'true',
  enableErrorReporting: process.env.REACT_APP_ENABLE_ERROR_REPORTING === 'true',
  environment: process.env.REACT_APP_ENV || 'production',
};

export default config;
