import { Component } from "react";

interface State {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
}

class UserForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      ...this.state,
      [name]: value,
    });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const {name, email, age } = this.state;

    if (!email.includes("@")) {
      this.setState({ error: "Email khong hop le", submitted: false });
      return;
    }

    if (parseInt(age) < 0) {
      this.setState({ error: "tuoi khong duoc am", submitted: false });
      return;
    }

    this.setState({ error: "", submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    });
  };

  render() {
    const { name, email, age, error, submitted } = this.state;

    return (
      <div>
        <h2>User Form</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Name: </label>
            <input type="text" name="name" value={name} onChange={this.handleChange} />
          </div>

          <div>
            <label>Email: </label>
            <input type="text" name="email" value={email} onChange={this.handleChange} />
          </div>

          <div>
            <label>Age: </label>
            <input type="number" name="age" value={age} onChange={this.handleChange} />
          </div>

          <button type="submit">Gửi</button>
          <button type="button" onClick={this.handleReset}>
            Xóa tất cả
          </button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {submitted && !error && (
          <div>
            <h3>Thông tin đã nhập:</h3>
            <p>Name: {name}</p>
            <p>Email: {email}</p>
            <p>Age: {age}</p>
          </div>
        )}
      </div>
    );
  }
}

export default UserForm;
