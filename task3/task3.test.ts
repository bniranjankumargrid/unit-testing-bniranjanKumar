import { getUtcStringDate } from "tasks/task3";
import { setupMockDate, MockDateSetup } from "./testUtils";

describe("task3", () => {
  let mockDate: MockDateSetup;

  beforeEach(() => {
    mockDate = setupMockDate();
  });

  afterEach(() => {
    mockDate.reset();
  });

  // write your tests here
  describe("Without arguments", () => {
    it("returns current date in UTC format when no argument is provided", () => {
      mockDate.set({ isoDate: "2007-01-31T23:15:00Z" });
      const result = getUtcStringDate();
      expect(result).toBe("2007-01-31T23:15:00Z");
    });
  });
  describe("With arguments", () => {
    it("returns UTC date when no offset", () => {
      mockDate.set({ offset: 0 });
      const date = new Date("2007-01-31T23:15:00");
      const result = getUtcStringDate(date);
      expect(result).toBe("2007-01-31T23:15:00Z");
    });
    it("returns UTC date when positive offset timezone is given", () => {
      mockDate.set({ offset: 180 });
      const date = new Date("2007-02-01T23:15:00");
      const result = getUtcStringDate(date);
      expect(result).toBe("2007-01-31T23:15:00Z");
    });
    it("returns UTC date when negative offset timezone is given", () => {
      mockDate.set({ offset: -300 });
      const date = new Date("2007-02-01T04:15:00");
      const result = getUtcStringDate(date);
      expect(result).toBe("2007-02-01T09:15:00Z");
    });
    it("returns UTC date when positive half-hour offset timezone is given", () => {
      mockDate.set({ offset: 330 });
      const date = new Date("2007-02-01T04:45:00");
      const result = getUtcStringDate(date);
      expect(result).toBe("2007-01-31T23:15:00Z");
    });
    it("returns UTC date when negative half-hour offset timezone is given", () => {
      mockDate.set({ offset: -330 });
      const date = new Date("2007-02-01T04:45:00");
      const result = getUtcStringDate(date);
      expect(result).toBe("2007-02-01T10:15:00Z");
    });
  });
});
