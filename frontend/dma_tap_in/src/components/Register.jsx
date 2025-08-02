import { useNavigate ,Link } from 'react-router-dom';

export default function Register () {

    return (

        <>
            <h1>Register Page</h1>
            <Link to="/login"><button>Login</button></Link>
        </>

    )

}