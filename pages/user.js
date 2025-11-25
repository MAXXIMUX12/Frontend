import "../styles/user.css";

export default function User() {
  return (
    <div className="container">

      <header>
        <h2>Profile</h2>
        <div className="header-icons">
          <img src="/imgs/notificaciones.png" className="icon-header" alt="notificaciones" />
          <img src="/imgs/ajustes.png" className="icon-header" alt="ajustes" />
        </div>
      </header>

      <div className="profile-box">
        <img src="/imgs/perfil2.png" className="profile-img" alt="profile" />
        <div className="profile-text">
          <h3>Juan Manuel</h3>
          <p>Edit profile.</p>
        </div>
      </div>

      <hr />

      <div className="option">
        <img src="/imgs/settings.png" className="option-icon" alt="settings" />
        <p>Settings</p>
        <span className="arrow">{">"}</span>
      </div>

      <div className="option">
        <img src="/imgs/security.png" className="option-icon" alt="security" />
        <p>Security</p>
        <span className="arrow">{">"}</span>
      </div>

      <div className="option">
        <img src="/imgs/blocked.png" className="option-icon" alt="blocked" />
        <p>Blocked</p>
        <span className="arrow">{">"}</span>
      </div>

      <hr />

      <div className="danger-option">
        <img src="/imgs/salida.png" className="danger-icon" alt="logout" />
        <p>Log Out</p>
      </div>

      <div className="danger-option">
        <img src="/imgs/basura.png" className="danger-icon" alt="delete" />
        <p className="delete-text">Delete Account</p>
      </div>

      <nav className="bottom-nav">
        <img src="/imgs/javetinder.png" alt="home" />
        <img src="/imgs/calendario.png" alt="calendar" />
        <img src="/imgs/chat.png" alt="chat" />
        <img src="/imgs/perfil.png" alt="perfil" />
      </nav>

    </div>
  );
}
