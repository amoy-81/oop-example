import { Component } from "react";

class BaseButton extends Component {
  logClick() {
    console.log("Button clicked!");
  }
}

export class DangerButton extends BaseButton {
  render() {
    return <button onClick={() => this.logClick()}>Danger</button>;
  }
}
