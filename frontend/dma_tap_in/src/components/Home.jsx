import { useNavigate ,Link } from 'react-router-dom';

export default function Home() {

    return (

        <>
            <h1>Home Page</h1>
            <Link to="/login"><button>Login</button></Link>
            <Link to="/register"><button>Register</button></Link>
        </>

    )

};