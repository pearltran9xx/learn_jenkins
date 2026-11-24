import { test, expect , request} from '@playwright/test';
import bookingData from '../../src/data/booking.json'

test('test PUT API',{tag : ['@API', '@PUT']}, async ({ request , page}) => {
  
  const payload = bookingData;

  
  const response = await request.put('/booking/1', {
    headers : {
      'Content-Type': 'application/json',
      'Accept' : 'application/json',
      'Authorization' : 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
    },
    data : payload,
  }
  );
  //Assertion
  await expect(response).toBeOK(); //Check if it is 2xx
  const bodyResponse = await response.json();
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  expect(bodyResponse).toMatchObject(payload);
  expect(bodyResponse.additionalneeds).toEqual('Breakfast A');
  //Assert by calling GET
  const getResponse = await request.get(`/booking/1`);
  await expect(getResponse).toBeOK();
  expect(await getResponse.json()).toMatchObject(payload);
});

