function createDarkModeToggle(initialState = false) {
  let isDarkMode = initialState;

  function toggle() {
    isDarkMode = !isDarkMode;
    return isDarkMode;
  }

  function enable() {
    isDarkMode = true;
    return isDarkMode;
  }

  function disable() {
    isDarkMode = false;
    return isDarkMode;
  }

  function getState() {
    return isDarkMode;
  }

  return { toggle, enable, disable, getState };
}

export default {
    createDarkModeToggle
}