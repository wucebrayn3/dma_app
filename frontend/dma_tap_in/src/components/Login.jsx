import { useNavigate ,Link } from 'react-router-dom';

export default function Login() {

    return (

        <>
            <h1>Login Page</h1>
            <Link to="/register"><button>Register</button></Link>
        </>

    )

}