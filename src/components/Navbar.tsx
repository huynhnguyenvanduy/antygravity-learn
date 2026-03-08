import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { logout } = useAuth();

    return (
        <div className="flex justify-between items-center px-6 py-4 border-b">
            <h1 className="font-semibold text-lg">Phần mềm Tính Thuế TNCN</h1>
            <div className="flex gap-4">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/employees">Nhân viên</Link>
                <button onClick={logout} className="text-red-500">
                    Đăng xuất
                </button>
            </div>
        </div>
    );
}
