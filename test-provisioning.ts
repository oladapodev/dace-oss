/**
 * DACE tenant provisioning smoke test for local development.
 *
 * Run this against the local Nuxt dev server with `LOCAL_MOCK_PROVISIONING=true`.
 */

async function testProvisioning() {
  const origin = process.env.DACE_DEV_ORIGIN || 'http://localhost:5173';
  const hostHeader = new URL(origin).host;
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
    const response = await fetch(`${origin}/api/control-plane/provision`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'Content-Type': 'application/json',
        'x-dace-debug-bypass': 'true',
        'x-forwarded-host': hostHeader,
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (response.ok) {
      console.log('✅ Provisioning SUCCESS!');
      console.log('Result:', JSON.stringify(result, null, 2));
      console.log(`\nNext Step: Visit http://${subdomain}.localhost:5173 to test the new tenant.`);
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
