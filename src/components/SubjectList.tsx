import { PureComponent } from "react";

interface State {
  subjectList: string[];
}

class SubjectList extends PureComponent<object, State> {
  constructor(props: object) {
    super(props);

    this.state = {
      subjectList: ["toan", "van", "anh", "Hoa", "Sinh"],
    };
  }

  render() {
    return (
      <>
        <h1>Danh sach mon hoc</h1>
        <ul>
            {this.state.subjectList.map((sub, index) => (
                <li key={index}>
                    {sub}
                </li>
            ))}
        </ul>
      </>
    );
  }
}

export default SubjectList;
