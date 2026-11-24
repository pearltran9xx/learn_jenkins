import { test, expect } from '@playwright/test';

test('test Delete API',{tag : ['@API', '@DELETE']}, async ({ request }) => {
  const response = await request.delete('/booking/6', {
    headers : {
      'Content-Type': 'application/json',
      'Accept' : 'application/json',
      // 'Authorization' : 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
    }
  }
  );
  //Assertion
  await expect(response).toBeOK(); //Check if it is 2xx
  expect(response.status()).toBe(201);
  //Verify as if the record is deleted
  const getResponse = await request.get(`/booking/6`);
  expect(getResponse.status()).toBe(404);
  expect(await response.text()).toBe('Created');
});

