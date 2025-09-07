import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../image/Logo.png';
import Avatar from '../../image/Avatar.png';

const Header = ({ type }) => {
    return (
        <header className="header">
            <img src={Logo} alt="Logo" />
            {type === 'home' && (
                <nav className="header-nav">
                    <Link to="/kategori" className="header-link">Kategori</Link>
                    <div className="profile-avatar">
                        <img src={Avatar} alt="Avatar" />
                    </div>
                </nav>
            )}
        </header>
    );
};

export default Header;