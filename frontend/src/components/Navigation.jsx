import { NavLink, useLocation } from "react-router";

export default function Navigation() {
    const location = useLocation();

    const linkStyle = (path) => ({
        padding: "10px 20px",
        marginRight: "12px",
        borderRadius: "8px",
        textDecoration: "none",
        color: location.pathname.includes(path) ? "#ffffff" : "#e0e0e0",
        background: location.pathname.includes(path) ? "#0a84ff" : "rgba(255,255,255,0.12)",
        fontWeight: "600",
        transition: "0.25s",
        backdropFilter: "blur(6px)",
        boxShadow: location.pathname.includes(path)
            ? "0 0 15px rgba(10,132,255,0.5)"
            : "0 0 8px rgba(255,255,255,0.08)",
    });

    return (
        <nav className="nav-bar">
            <NavLink
                to="/home"
                style={() => linkStyle("home")}
            >
                Головна
            </NavLink>

            <NavLink
                to="/cluster-visualization"
                style={() => linkStyle("cluster-visualization")}
            >
                Візуалізація кластерів
            </NavLink>

            <NavLink
                to="/desicion-boundary"
                style={() => linkStyle("desicion-boundary")}
            >
                Границя рішення
            </NavLink>
        </nav>
    );
}
