export default function Header() {
    return (
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4 border-b">
            <h1 className="text-xl font-bold">Pizza Heist</h1>
            <input
                placeholder="Search for products..."
                className="border px-4 py-1 rounded w-1/3"
            />
            <div className="flex gap-4">
                <span>Categories</span>
                <span>Cart</span>
                <span>Account</span>
            </div>
        </div>
    );
}
