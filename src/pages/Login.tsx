import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) return alert(error.message);
        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-full max-w-md border p-6 rounded">
                <h2 className="text-xl font-semibold mb-4">Đăng nhập</h2>

                <input
                    className="input"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    className="input mt-2"
                    placeholder="Mật khẩu"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin} className="btn-primary mt-4 w-full">
                    Đăng nhập
                </button>

                <p className="text-sm mt-2">
                    Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
                </p>
            </div>
        </div>
    );
}
