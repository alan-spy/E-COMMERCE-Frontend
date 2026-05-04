const Footer = () => {
    return (
        <footer style={style.footer}>
            <div style={style.container}>

                {/* About */}
                <div>
                    <h3>EasyShop</h3>
                    <p>your one-stop for all products.</p>
                </div>

                {/* Links */}
                <div>
                    <h4>Quick Links</h4>
                    <p>Home</p>
                    <p>Cart</p>
                    <p>Login</p>
                </div>

                {/* Contact */}
                <div>
                    <h4>Contact</h4>
                    <p>Email: support@easyshope.com</p>
                    <p>phone: +91 9864787456</p>
                </div>

            </div>

            {/* Copy right*/}
            <p style={style.copy}>
                © {new Date().getFullYear()} EasyShop. All rights reserved.
            </p>
        </footer>
    );
};
export default Footer;


// styling
const style = {
    footer: {
        background: "#172337",
        color: "#fff",
        padding: "30px 20px",
        marginTop: "40px",
    },
    container: {
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "20px",
    },

    copy: {
        textAlign: "center",
        marginTop: "20px",
        fontSize: "14px",
    },
};