import { test, expect , request} from '@playwright/test';

test('test Get API',{tag : ['@API', '@GET']}, async ({ request , page}) => {
  const response = await request.get('/booking/1', {
    headers : {
      'Content-Type': 'application/json',
      'Accept' : 'application/json'
    }
  }
  );
  //Assertion
  expect(response).toBeOK(); //Check if it is 2xx
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  expect(response.headers()['server']).toContain('Heroku');
});

