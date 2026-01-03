import { GlobalCounter } from './index';

describe('GlobalCounter', () => {
  it('has initial value "0"', () => {
    // write isolated test
    jest.isolateModules(()=>{
      const { GlobalCounter } = require('./index');
      expect(GlobalCounter.getValue()).toBe(0);
    });
  });

  it('increments counter', () => {
    // write another isolated test
    jest.isolateModules(()=>{
      const { GlobalCounter } = require('./index');
     GlobalCounter.increment();
     expect(GlobalCounter.getValue()).toBe(1);
    });
  });

  it('decrements value', () => {
    // your tests could be here
    jest.isolateModules(()=>{
      const { GlobalCounter } = require('./index');
      GlobalCounter.decrement();
      expect(GlobalCounter.getValue()).toBe(-1);
     });
  });

  it('multiplies counter', () => {
    // you won't believe :)
    jest.isolateModules(()=>{
      const { GlobalCounter } = require('./index');
      GlobalCounter.multiply(10);
      expect(GlobalCounter.getValue()).toBe(0);
     });
  });
});
