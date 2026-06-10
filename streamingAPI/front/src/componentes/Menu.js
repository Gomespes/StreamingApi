function Menu() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <a className="navbar-brand" href="/">
                    Streaming</a>

                <button className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#menu">
                            
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="menu">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a className="nav-link" href="/planos">
                                Planos</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="/assinaturas">
                                Assinaturas</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Menu;