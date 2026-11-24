import { test, expect , request} from '@playwright/test';

test('test PATCH API',{tag : ['@API', '@PATCH']}, async ({ request , page}) => {
  
  const payload = {
    "additionalneeds" : "Lunch"
};

  
  const response = await request.patch('/booking/1', {
    headers : {
      'Content-Type': 'application/json',
      'Accept' : 'application/json',
      // 'Authorization' : 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
    },
    data : payload,
  }
  );
  //Assertion
  const bodyResponse = await response.json();
  await expect(response).toBeOK(); //Check if it is 2xx
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  expect(bodyResponse.additionalneeds).toEqual(payload.additionalneeds);
  //Assert by calling GET
  const getResponse = await request.get(`/booking/1`);
  await expect(getResponse).toBeOK();
  console.log('Get response: ', await getResponse.json());
  expect(await getResponse.json()).toHaveProperty("additionalneeds" , "Lunch");
});

