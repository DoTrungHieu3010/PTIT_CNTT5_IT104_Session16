import { PureComponent } from "react";
import '../Button.css'

interface State {
  ButtonList: string[];
}

class Button extends PureComponent<object, State> {
  constructor(props: object) {
    super(props);

    this.state = {
      ButtonList: [
        "Primary",
        "Secondary",
        "Success",
        "Warning",
        "Danger",
        "Info",
        "Light",
        "Dark",
      ],
    };
  }

  render() {
    return (
      <>
        {this.state.ButtonList.map((sub, index) => {
          return <button key={index} id={sub}>{sub}</button>;
        })}
        <a href="" id="link">Link</a>
      </>
    );
  }
}

export default Button;
