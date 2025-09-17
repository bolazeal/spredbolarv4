export const testSpredAPI = async () => {
  const endpoints = [
    'https://spred.cc/api/Authentication/UserAuthentication/login-user',
    'https://api.spred.cc/Authentication/UserAuthentication/login-user',
    'https://spred.cc/api/auth/login',
    'https://api.spred.cc/auth/login'
  ];

  const results = [];

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'mobileAppByPassIVAndKey': 'a0092a148a0d69715268df9f5bb63b24fca27d344f54df9b',
          'username': 'SpredMediaAdmin',
          'password': 'SpredMediaLoveSpreding@2023',
        },
        body: JSON.stringify({ email: 'test@test.com', password: 'test' }),
      });

      const text = await response.text();
      results.push({
        url: url.split('/').pop(),
        status: response.status,
        response: text.substring(0, 100)
      });
      
    } catch (error) {
      results.push({
        url: url.split('/').pop(),
        status: 'ERROR',
        response: error.message
      });
    }
  }
  
  return results;
};