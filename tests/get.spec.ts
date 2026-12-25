import {test,expect} from '@playwright/test';
test.skip('api get method-posts/1 ',async({request})=>{
const response=await request.get('https://jsonplaceholder.typicode.com/posts/1'); 
console.log(response.status());
await expect(response.status()).toBe(200);
await expect (response.ok()).toBeTruthy(); 
const body=await response.json();
console.log(body)
expect(body.userId).toBe(1)
expect(body).toHaveProperty('title');
expect(typeof body.title).toBe('string')
//posts/1-returns single object so directly access that perticular object
//posts-returns array of objects so need to specify the index of object
  //while accessing its content
})


test.skip('api get method -posts',async({request})=>{
const response=await request.get('https://jsonplaceholder.typicode.com/posts'); 
console.log(response.status());
await expect(response.status()).toBe(200);
await expect (response.ok()).toBeTruthy(); 
const body=await response.json();
console.log(body)
expect(body[0].userId).toBe(1)
expect(body[0]).toHaveProperty('title');
})


test('get method using querry param',async({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/posts',{params:{userId: 1}});
  await  expect (response.status()).toBe(200);
  const body=await response.json();
  expect(body.length).toBe(10);
  for(const eacgResponse of response){
    expect(eachResponse.userId).toBe(1);
  }
  //from all post we take each post and check for userId to be 1
})