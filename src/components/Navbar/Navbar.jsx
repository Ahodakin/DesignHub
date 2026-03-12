import { TfiMenu } from "react-icons/tfi";
import "./Navbar.scss"
const Navbar = () => {
    return (
        <div className="navbar">
            <div className="laptop">
                <h2 className="logo">
                    DesignHub
                </h2>
                <div className="navigation">
                    <ul className="links-conteneur">
                        <li className="link">Accueil</li>
                        <li className="link">Nos valeurs</li>
                        <li className="link">Contact</li>
                        <li className="link">C'est partir</li>
                        <li className="link">Louer</li>
                    </ul>
                    <TfiMenu className="menu-icon" />
                </div>
            </div>
            <div className="mobile">

            </div>
        </div>
    );
};

export default Navbar;