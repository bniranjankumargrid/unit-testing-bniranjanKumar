import { validateUserName } from "tasks/task1/index";
import { fetchIsUserNameAvailable } from "./fetchIsUserNameValid";

jest.mock("./fetchIsUserNameValid.ts");

describe("validateUserName", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns false if name has length less than 3 symbols", async () => {
    expect(await validateUserName("ab")).toBe(false);
    expect(await validateUserName("a")).toBe(false);
    expect(await validateUserName("")).toBe(false);
  });

  it("returns false if name contains non-alphanumeric characters", async () => {
    expect(await validateUserName("user_name")).toBe(false);
    expect(await validateUserName("user-name")).toBe(false);
    expect(await validateUserName("user name")).toBe(false);
  });

  it("returns false when user name starts with a number", async () => {
    expect(await validateUserName("1user")).toBe(false);
    expect(await validateUserName("9abc")).toBe(false);
  });

  it("returns true when username is valid and available", async () => {
    (fetchIsUserNameAvailable as jest.Mock).mockResolvedValue(true);
    expect(await validateUserName("validUser")).toBe(true);
    expect(fetchIsUserNameAvailable).toHaveBeenCalledWith("validUser");
  });

  it("returns false when username is valid but not available", async () => {
    (fetchIsUserNameAvailable as jest.Mock).mockResolvedValue(false);
    expect(await validateUserName("takenUser")).toBe(false);
    expect(fetchIsUserNameAvailable).toHaveBeenCalledWith("takenUser");
  });

  it("does not call fetchIsUserNameAvailable when username is invalid", async () => {
    (fetchIsUserNameAvailable as jest.Mock).mockResolvedValue(true);
    
    await validateUserName("ab");
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
    
    jest.clearAllMocks();
    
    await validateUserName("user_name");
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
    
    jest.clearAllMocks();
    
    await validateUserName("1user");
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it("returns false when fetchIsUserNameAvailable throws an error", async () => {
    (fetchIsUserNameAvailable as jest.Mock).mockRejectedValue(new Error("Network error"));
    expect(await validateUserName("validUser")).toBe(false);
  });

  it("returns false when fetchIsUserNameAvailable throws any exception", async () => {
    (fetchIsUserNameAvailable as jest.Mock).mockRejectedValue("Unknown error");
    expect(await validateUserName("anotherUser")).toBe(false);
  });
});