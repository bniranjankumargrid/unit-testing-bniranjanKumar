import { ApiService, UserService, User } from './index';

/** Manual stub class for ApiService */
class StubApiService implements Partial<ApiService> {
  async fetchUser(userId: string):Promise<User> {
    // TODO: implement this stub method
    try{
      return {
        id: userId,
        firstName: 'John',
        lastName: 'Doe'
      };
    }
    catch(e){
      throw new Error('Method not implemented.');
    }
    
  }
}

describe('UserService - getUserName', () => {
  it('should return full name from stubbed ApiService', async () => {
    // TODO: implement test
    const stubApiService = new StubApiService();
    const userService = new UserService(stubApiService);
    const result =  await userService.getUserName('123');
    expect(result).toBe('John Doe')
  });

  it('should handle different userIds correctly', async () => {
    // TODO: implement test
    const stubApiService = new StubApiService();
    const userService = new UserService(stubApiService);
    const result1 =  await userService.getUserName('1234');
    const result2 =  await userService.getUserName('1111');
    const result3 =  await userService.getUserName('5467');
    expect(result1).toBe('John Doe')
    expect(result2).toBe('John Doe')
    expect(result3).toBe('John Doe')
  });
});
