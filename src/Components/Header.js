import { Link } from 'react-router-dom';

function Header(props) {
    return(
        <nav>
            <Link to='/'>
                <div className='header'>
                    <h1>Home</h1>
                </div>
            </Link>
            <Link to='/people/:id'>
                <div className='header'>
                    <h1>People</h1>
                </div>
            </Link>
        </nav>
    )
};

export default Header;