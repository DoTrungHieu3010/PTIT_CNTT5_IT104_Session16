import { Component } from "react";

interface State {
  isDarkMode: boolean;
}

class ThemeSwitcher extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState({ isDarkMode: !this.state.isDarkMode });
  };

  render() {
    const { isDarkMode } = this.state;

    const themeStyle = {backgroundColor: isDarkMode ? "#0000" : "#ffff", color: isDarkMode ? "#ffff" : "#0000"};

    return (
      <div style={themeStyle}>
        <h2>
          {isDarkMode ? "Dark mode: On" : "Light mode: On"}
        </h2>
        <button onClick={this.toggleTheme}>Switch theme</button>
      </div>
    );
  }
}

export default ThemeSwitcher;
