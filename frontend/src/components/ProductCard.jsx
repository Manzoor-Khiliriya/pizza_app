export default function ProductCard({ product }) {
    return (
        <div className=" p-3 flex gap-3 items-center">
            <img
                src={product.image}
                className="w-30 h-30 object-contain rounded"
            />

            <div className="flex-1 flex flex-col gap-3">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <div className="text-md">
                    ₹{product.price}
                    <span className="line-through text-gray-400 ml-1">
                        ₹{product.oldPrice}
                    </span>
                </div>
            </div>

            <button className="
        cursor-pointer
        border border-green-600
        text-green-600
        px-3
        py-[4px]
        leading-none
        rounded
        hover:bg-green-600
        hover:text-white
        transition
      ">
                ADD +
            </button>
        </div>
    );
}
