import { BaseClient } from './BaseClient';
import { APIRequestContext } from '@playwright/test';


export class AuthClient extends BaseClient {
  createToken() {
    return this.send('post', 'https://conduit-api.bondaracademy.com/api/users/login', {    
       data:  {
        
        user: { email: 'testabc66@test.com', password: 'strong123' } 
       }
      
      });
  }




// export class AuthClient extends BaseClient {
//   constructor(private request: APIRequestContext) {}

//   async createToken() {
//     const loginResponse = await this.request.post('https://conduit-api.bondaracademy.com/api/users/login', {
//       data: {
//         user: { email: 'testabc66@test.com', password: 'strong123' }
//       }
//     });
//     return loginResponse;
//   }
}



