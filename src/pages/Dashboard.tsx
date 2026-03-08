import Navbar from "../components/Navbar";

export default function Dashboard() {
    return (
        <>
            <Navbar />
            <div className="p-6">
                <h2 className="text-xl font-semibold">
                    Chào mừng bạn đến hệ thống kế toán
                </h2>
                <p className="text-gray-500 mt-2">
                    Vui lòng chọn chức năng ở menu.
                </p>
            </div>
        </>
    );
}
