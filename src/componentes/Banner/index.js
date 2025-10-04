import './Banner.css';
import ROSEhead from '../../assets/ROSE_head.png'; // ajustando caminho relativo

function Banner() {
    return (
        <header className="banner">
            <img src={ROSEhead} alt="Banner do projeto" />
        </header>
    );
}

export default Banner;
