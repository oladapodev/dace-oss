/**
 * DACE Tenant Provisioning Test Script
 *
 * This script allows you to test the tenant provisioning flow from your local environment.
 * It bypasses Google OAuth using the local debug header.
 */

import { fetch } from 'undici';

async function testProvisioning() {
  const subdomain = `test-couple-${Math.floor(Math.random() * 1000)}`;
  const payload = {
    subdomain,
    firstName: 'David',
    firstPin: '1234',
    secondName: 'Grace',
    secondPin: '5678',
  };

  console.log(`🚀 Starting provisioning test for subdomain: ${subdomain}...`);

  try {
    // Note: This expects Wrangler/Nuxt to be running on http://localhost:3000.
    const response = await fetch('http://localhost:3000/api/control-plane/provision', {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'Content-Type': 'application/json',
        'x-dace-debug-bypass': 'true',
        'x-forwarded-host': 'localhost:3000',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (response.ok) {
      console.log('✅ Provisioning SUCCESS!');
      console.log('Result:', JSON.stringify(result, null, 2));
      console.log(`\nNext Step: Visit http://${subdomain}.localhost:3000 to test the new tenant.`);
    } else {
      console.error('❌ Provisioning FAILED');
      console.error('Status:', response.status);
      console.error('Response URL:', response.url);
      console.error('Location Header:', response.headers.get('location'));
      console.error('Error:', JSON.stringify(result, null, 2));
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('❌ Network Error:', message);
  }
}

testProvisioning();
