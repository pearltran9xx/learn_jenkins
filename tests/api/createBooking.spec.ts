import { test, expect , request} from '@playwright/test';

test('test POST API',{tag : ['@API', '@POST']}, async ({ request , page}) => {
  
  const payload = {
      "firstname" : "Jim",
      "lastname" : "Brown",
      "totalprice" : 111,
      "depositpaid" : true,
      "bookingdates" : {
          "checkin" : "2018-01-01",
          "checkout" : "2019-01-01"
      },
      "additionalneeds" : "Breakfast"
    };
  
  const response = await request.post('/booking', {
    headers : {
      'Content-Type': 'application/json',
      'Accept' : 'application/json'
    },
    data : payload,
  }
  );
  //Assertion
  const bodyResponse = await response.json();
  expect(response).toBeOK(); //Check if it is 2xx
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  expect(bodyResponse).toMatchObject({
    bookingid: expect.any(Number),
    booking: payload,
  });
  //Assert by calling GET
  const getResponse = await request.get(`/booking/${bodyResponse.bookingid}`);
  await expect(getResponse).toBeOK();
  expect(await getResponse.json()).toMatchObject(payload);
});

