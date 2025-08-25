import { PureComponent} from 'react'

interface State {
    isLoggedIn: boolean
}

class LoginStatus extends PureComponent<object, State> {
    constructor(props: object) {
        super(props)

        this.state = {
            isLoggedIn: false
        }
    }

    toggleChange = () => {
        this.setState(prev => ({
            isLoggedIn : !prev.isLoggedIn
        }))
    }

    render(){
        return (
            <>
                {this.state.isLoggedIn ? <h1>Xin chao user</h1> : <h1>Vui long dang nhap lai</h1>} 
                <button onClick={this.toggleChange}> {this.state.isLoggedIn ? "Dang nhap" : "Dang xuat"}</button>
            </>
        )
    }
}

export default LoginStatus
