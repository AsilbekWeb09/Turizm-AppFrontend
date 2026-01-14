import { CSSProperties, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

const Header = () => {
    const [openLang, setOpenLang] = useState(false);
    const [currentLang, setCurrentLang] = useState("uz");
    const langRef = useRef<HTMLDivElement>(null);

    const languages = [
        { code: "uz", flag: "🇺🇿", label: "O‘zbek" },
        { code: "ru", flag: "🇷🇺", label: "Русский" },
        { code: "en", flag: "🇬🇧", label: "English" },
        { code: "tr", flag: "🇹🇷", label: "Türkçe" },
        { code: "kz", flag: "🇰🇿", label: "Қазақша" },
        { code: "tj", flag: "🇹🇯", label: "Тоҷикӣ" },
        { code: "az", flag: "🇦🇿", label: "Azərbaycan" },
        { code: "ar", flag: "🇸🇦", label: "العربية" },
        { code: "zh", flag: "🇨🇳", label: "中文" },
    ];

    const activeLang = languages.find(l => l.code === currentLang)!;

    /* CLICK OUTSIDE */
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(e.target as Node)) {
                setOpenLang(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <header style={styles.wrapper}>
            {/* TOP BAR */}
            <div style={styles.topBar}>
                <div style={styles.topBarCenter}>
                    <span>📞 +998-(93)-967-60-08</span>
                    <span>|</span>
                    <span>✉️ info@email.com</span>
                    <span>|</span>
                    <span>📍 Termiz, Uzun</span>
                </div>
            </div>

            {/* MAIN HEADER */}
            <div style={styles.header}>
                <div style={styles.container}>
                    {/* LOGO */}
                    <div style={styles.logoBox}>
                        <div style={styles.logoText}>Turizm</div>
                        <div style={styles.logoSub}>Bizning mijoz bo‘ling</div>
                    </div>

                    {/* MENU */}
                    <ul style={styles.menu}>
                        {[
                            { to: "/", label: "Bosh sahifa" },
                            { to: "/paketlar", label: "Paketlar" },
                            { to: "/shartnomalar", label: "Shartnomalar" },
                            { to: "/litsenziyalar", label: "Litsenziyalar" },
                        ].map(item => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    style={({ isActive }) => ({
                                        ...styles.link,
                                        ...(isActive ? styles.linkActive : {}),
                                    })}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* RIGHT */}
                    <div style={styles.right}>
                        {/* LANG */}
                        <div ref={langRef} style={styles.langWrapper}>
                            <div
                                style={styles.langButton}
                                onClick={e => {
                                    e.stopPropagation();
                                    setOpenLang(!openLang);
                                }}
                            >
                                <span>{activeLang.flag}</span>
                                <span>{activeLang.label}</span>
                                <span>▾</span>
                            </div>

                            {openLang && (
                                <div style={styles.langDropdown}>
                                    {languages.map(lang => (
                                        <div
                                            key={lang.code}
                                            style={{
                                                ...styles.langItem,
                                                ...(lang.code === currentLang ? styles.langActive : {}),
                                            }}
                                            onClick={() => {
                                                setCurrentLang(lang.code);
                                                setOpenLang(false);
                                            }}
                                        >
                                            <span>{lang.flag}</span>
                                            <span>{lang.label}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <Link to="/register">
                        <button style={styles.btn}>Ro‘yxatdan o‘tish</button>
                        </Link>

                    </div>
                </div>
            </div>
        </header>
    );
};

/* ================= STYLES ================= */

const styles: { [key: string]: CSSProperties } = {
    wrapper: {
        width: "100%",
        overflowX: "hidden",
        fontFamily: "Inter, system-ui, sans-serif",
    },

    topBar: {
        position: "fixed",
        top: 0,
        width: "100%",
        height: 44,
        background: "#0b1c2d",
        color: "#e5e7eb",
        display: "flex",
        alignItems: "center",
        zIndex: 1200,
        fontSize: 13,
    },

    topBarCenter: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        gap: 10,
        padding: "0 16px",
        whiteSpace: "nowrap",
    },

    header: {
        position: "fixed",
        top: 44,
        width: "100%",
        minHeight: 96,
        background:
            "linear-gradient(135deg, rgba(180,200,215,0.95), rgba(220, 220, 220, 0.04))",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.4)",
        zIndex: 1100,
    },

    container: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
    },

    logoBox: {
        minWidth: 140,
        marginTop: 15,
    },

    logoText: {
        fontSize: 22,
        fontWeight: 700,
        color: "#e11d48",
    },

    logoSub: {
        fontSize: 12,
        color: "#374151",
    },

    menu: {
        display: "flex",
        marginTop: 15,
        gap: 24,
        listStyle: "none",
        padding: 0,
        margin: 0,
        flex: 1,
        justifyContent: "center",
        flexWrap: "wrap",
    },

    link: {
        textDecoration: "none",
        color: "#1f2937",
        fontWeight: 500,
        fontSize: 15,
        paddingBottom: 4,
    },

    linkActive: {
        color: "#e11d48",
        borderBottom: "2px solid #e11d48",
    },

    right: {
        display: "flex",
        gap: 12,
        alignItems: "center",
        flexWrap: "wrap",
    },

    langWrapper: {
        position: "relative",
    },

    langButton: {
        marginTop: 15,
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        background: "#fff",
        borderRadius: 999,
        cursor: "pointer",
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
        fontSize: 14,
        whiteSpace: "nowrap",
    },

    langDropdown: {
        position: "absolute",
        top: 44,
        right: 0,
        background: "#fff",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        zIndex: 2000,
    },

    langItem: {
        padding: "10px 14px",
        display: "flex",
        gap: 10,
        cursor: "pointer",
        fontSize: 14,
    },

    langActive: {
        background: "#e6f0ff",
    },

    btn: {
        marginTop: 15,
        background: "#facc15",
        border: "none",
        padding: "8px 20px",
        borderRadius: 999,
        fontWeight: 600,
        cursor: "pointer",
        whiteSpace: "nowrap",
    },
};

export default Header;
