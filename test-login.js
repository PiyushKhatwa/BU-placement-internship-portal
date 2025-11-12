const axios = require('axios');

async function testLogin() {
  try {
    console.log('Testing admin login...');
    
    const response = await axios.post('http://localhost/api/auth/login', {
      email: 'admin@buportal.com',
      password: 'admin123'
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Login successful!');
    console.log('Status:', response.status);
    console.log('User:', response.data.data.user);
    console.log('Role:', response.data.data.user.role);
    
  } catch (error) {
    console.log('❌ Login failed!');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data?.message || error.message);
  }
}

testLogin();
