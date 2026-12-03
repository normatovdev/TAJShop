import { products } from "../data/Products.js";
import ProductCards from "../components/ProductCards.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

const Favorites = () => {
    const { favorites } = useFavorites();

    const favProducts = products.filter((p) => favorites.includes(p.id));

    const pluralize = (n) => {
        const last = n % 10
        const lastTwo = n % 100

        if (last === 1 && lastTwo !== 11) return "товар"
        if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return "товара"
        return "товаров"
    }

    return (
        <div className="pl-[10%] m-auto bg-[#f3fbf4]">
            <div className="">
                <p className="">Главная   /   Избранное</p>
                <h1 className="text-[40px] font-[500] mt-5">Избранные товары</h1>
                <p className="mb-9">
                    {favProducts.length} {pluralize(favProducts.length)} &middot; Всё, что вам понравилось, в одном месте
                </p>
                <p className="mb-5  ">Сохранено для вас</p>
            </div>
            {favProducts.length === 0 ? (
                <p>В избранном пока пусто</p>
            ) : (
                <div className="flex flex-wrap gap-6">
                    {favProducts.map((p) => (
                        <ProductCards key={p.id} product={p} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;