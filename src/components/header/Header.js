import './style.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__wrapper">
        <h1 className="header__title">
          <strong>
            Hi, my name is <em>Matvey</em>
          </strong>
          a frontend developer
        </h1>
        <br />
        <div className="header__text">
          <p>with passion for learning and creating.</p>
        </div>
        <a href="/Resume_Matvey_Filatov_Junior_Developer.pdf" download className="btn">
          Download CV
        </a>
      </div>
    </header>
  );
};

export default Header;