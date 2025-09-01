import darkModeToggle from "../utils/dark-modeToggle";

describe('createDarkModeToggle', () => {
  let toggle;

  beforeEach(() => {
    toggle = darkModeToggle.createDarkModeToggle(); // default is false (light mode)
  });

  test('initial state is false', () => {
    expect(toggle.getState()).toBe(false);
  });

  test('toggle switches state', () => {
    expect(toggle.toggle()).toBe(true);
    expect(toggle.toggle()).toBe(false);
  });

  test('enable sets state to true', () => {
    toggle.enable();
    expect(toggle.getState()).toBe(true);
  });

  test('disable sets state to false', () => {
    toggle.enable(); // turn it on first
    toggle.disable();
    expect(toggle.getState()).toBe(false);
  });

  test('can initialize with true', () => {
    const customToggle = createDarkModeToggle(true);
    expect(customToggle.getState()).toBe(true);
  });
});