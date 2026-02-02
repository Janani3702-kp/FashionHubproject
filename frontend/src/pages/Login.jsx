import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();
  const { login, user } = useAuth(); // Use context

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/home");
    }
  }, [user, navigate]);

  const handleLogin = () => {
    // Hardcoded credentials for demo
    if (email === "admin@fashionhub.com" && password === "janani37") {
      setError(false);
      login({ email, name: "Admin User", role: "admin" }); // Save to context
      navigate("/home");
    } else {
      setError(true);
    }
  };

  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Poppins',sans-serif;
        }

        body{
          height:100vh;
          background:linear-gradient(120deg, rgba(255,77,109,0.7), rgba(0,0,0,0.85)),
          url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d");
          background-size:cover;
          display:flex;
          justify-content:center;
          align-items:center;
        }

        .container{
          width:900px;
          display:flex;
          border-radius:22px;
          overflow:hidden;
          box-shadow:0 30px 60px rgba(0,0,0,.6);
          animation:fadeIn 1.2s ease;
        }

        .brand{
          flex:1;
          background:linear-gradient(135deg,#ff4d6d,#ff758f);
          color:#fff;
          padding:60px 40px;
          display:flex;
          flex-direction:column;
          justify-content:center;
        }

        .brand h1{font-size:42px;}
        .brand p{margin-top:20px;line-height:1.6;}
        .brand span{margin-top:30px;font-size:14px;opacity:.9;}

        .login{
          flex:1;
          background:rgba(255,255,255,.15);
          backdrop-filter:blur(15px);
          padding:60px 45px;
          color:#fff;
        }

        .login h2{font-size:28px;margin-bottom:10px;}
        .login p{font-size:14px;margin-bottom:25px;color:#eee;}

        .field{
          position:relative;
          margin-bottom:25px;
        }

        .field input{
          width:100%;
          padding:12px;
          border:none;
          border-radius:10px;
          outline:none;
        }

        .field label{
          position:absolute;
          top:50%;
          left:12px;
          transform:translateY(-50%);
          font-size:13px;
          color:#666;
          transition:.3s;
        }

        .field input:focus + label,
        .field input:not(:placeholder-shown) + label{
          top:-8px;
          background:#ff4d6d;
          color:#fff;
          padding:2px 8px;
          border-radius:6px;
          font-size:11px;
        }

        button{
          width:100%;
          padding:12px;
          border:none;
          border-radius:12px;
          background:linear-gradient(135deg,#ff4d6d,#ff758f);
          color:#fff;
          font-size:16px;
          cursor:pointer;
          box-shadow:0 8px 20px rgba(255,77,109,.6);
        }

        button:hover{
          transform:translateY(-2px);
        }

        .error{
          margin-top:15px;
          color:#ffb3c1;
          text-align:center;
          animation:shake .4s;
        }

        @keyframes fadeIn{
          from{opacity:0;transform:translateY(30px);}
          to{opacity:1;transform:translateY(0);}
        }

        @keyframes shake{
          0%,100%{transform:translateX(0);}
          25%{transform:translateX(-6px);}
          75%{transform:translateX(6px);}
        }

        @media(max-width:900px){
          .container{
            flex-direction:column;
            width:90%;
          }
        }
      `}</style>

      <div className="container">
        <div className="brand">
          <h1>FashionHub</h1>
          <p>
            Discover trends. Express style.
            <br />
            Experience premium fashion.
          </p>
          <span>Modern • Stylish • Affordable</span>
        </div>

        <div className="login">
          <h2>Welcome Back</h2>
          <p>Login to continue</p>

          <div className="field">
            <input
              type="email"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email</label>
          </div>

          <div className="field">
            <input
              type="password"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <button onClick={handleLogin}>Login</button>

          {error && <div className="error">❌ Invalid email or password</div>}
        </div>
      </div>
    </>
  );
};

export default Login;
