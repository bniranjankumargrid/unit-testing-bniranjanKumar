import { QuantityValidator } from 'tasks/task2';

describe('QuantityValidator', () => {
  it('it should throw error if threshold is negative', () => {
    // write your first test here :)
    expect(() => new QuantityValidator(-1,5)).toThrow();
  });
  it('should throw error if package size is not greater than 0',()=>{
    expect(() => new QuantityValidator(10,0)).toThrow();
    expect(() => new QuantityValidator(10,-6)).toThrow();
  })
});

describe('the quantity exceeds the threshold and does not exceed',()=>{
  it('returns isValid true when quantity exceeds threshold and gets divided by packageSize',()=>{
      const validator = new QuantityValidator(10,5);
      const result = validator.validate(20);

      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();

  });
  it('returns isValid false when quantity exceeds threshold and doesnt get divided by packageSize',()=>{
      const validator = new QuantityValidator(10,5);
      const result = validator.validate(23);

      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Quantity should be divisible by 5');

  });

  describe('quantity does not exceed threshold', () => {
    it('returns isValid true when quantity does not exceed threshold', () => {
      const validator = new QuantityValidator(10, 5);
      const result = validator.validate(5);
      
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('returns isValid true when quantity does not exceed threshold and is not divisible by packageSize', () => {
      const validator = new QuantityValidator(10, 5);
      const result = validator.validate(7);
      
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });
  });

  describe('quantity is zero or negative', () => {
    it('returns isValid false when quantity is zero', () => {
      const validator = new QuantityValidator(10, 5);
      const result = validator.validate(0);
      
      expect(result.isValid).toBe(false);
    });

    it('returns isValid false when quantity is negative', () => {
      const validator = new QuantityValidator(10, 5);
      const result = validator.validate(-5);
      
      expect(result.isValid).toBe(false);
    });
  });
})
