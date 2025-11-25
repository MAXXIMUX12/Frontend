import "../styles/home.css";

export default function Home() {
  return (
    <div className="page-bg">
      <div className="app-shell">
        <header className="app-header">
          <img src="/imgs/javetinder.png" alt="JaveTinder logo" className="logo" />
          <div className="header-controls">
            <img src="/imgs/settings.png" alt="settings" className="small-icon" />
          </div>
        </header>

        <main className="main-content">
          <section className="card">
            <div className="card-left">
              <img src="/imgs/Usuario.jpg" alt="Usuario" className="profile-photo" />
            </div>

            <div className="card-center">
              <h2 className="name">Juan Manuel Ramirez</h2>
              <p className="subtitle">Software Engineering and Computing</p>

              <div className="bio">
                <p>
                  I like girls, go partying every weekend and also drinking every weekend. I also like football.
                </p>
                <ul className="meta">
                  <li><strong>Age:</strong> 19</li>
                  <li><strong>Semester:</strong> 4th</li>
                  <li><strong>Relationship:</strong> Short Term</li>
                </ul>
                <a className="show-more" href="#">Show more...</a>
              </div>
            </div>

            <div className="card-right">
              <div className="right-icons">
                <button className="icon-btn"><img src="/imgs/notificaciones.png" alt="notificaciones" /></button>
                <button className="icon-btn"><img src="/imgs/calendario.png" alt="calendario" /></button>
                <button className="icon-btn"><img src="/imgs/chat.png" alt="chat" /></button>
                <button className="icon-btn"><img src="/imgs/perfil.png" alt="perfil" /></button>
              </div>
            </div>
          </section>

          <div className="swipe-hint">
            <span className="down-arrow">⌄</span>
            <p>Swipe down for more</p>
          </div>
        </main>
      </div>
    </div>
  );
}
