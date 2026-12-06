import { faker } from '@faker-js/faker';
//import type { Booking } from '../schemas/booking.schema';

/** Builds a valid article with unique data; pass overrides for specific scenarios. */
export function buildArticle(): {  article: any  } 
{  
  return {      
     "article": {
    "title": faker.person.firstName(),
    "description": `Test descriptoin${Date.now()}`, // unique, easy to find in logs
    "body": faker.lorem.sentence(),
    "tagList": [],    
            }
    }

  };


// export const credentials = {
//   valid: { username: process.env.API_USER ?? 'admin', password: process.env.API_PASS ?? 'password123' },
//   invalid: { username: 'admin', password: 'wrong-password' },
// };


