import { test, expect , request} from '@playwright/test';
import jsonFile from '../../src/data/booking.json'
test('test PUT API',{tag : ['@API', '@PUT']}, async ({ request , page}) => {
  
  const payload = {
    "firstname" : "James C",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
};

  
  const response = await request.put('/booking/5', {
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
  expect(bodyResponse).toMatchObject(payload);
  //Assert by calling GET
  const getResponse = await request.get(`/booking/5`);
  await expect(getResponse).toBeOK();
  expect(await getResponse.json()).toMatchObject(payload);

  console.log(process.env.API_BASE_URL);
});

