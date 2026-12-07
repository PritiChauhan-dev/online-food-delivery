import { useState } from "react";

import Header from "../../components/Header/Header";
import SearchBar from "../../components/SearchBar/SearchBar";
import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";


const Home = () => {

    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");

    return (
        <>
            <Header />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <ExploreMenu
                category={category}
                setCategory={setCategory}
            />

            <FoodDisplay
                category={category}
                search={search}
            />

            {/* Testimonials Section */}


        </>
    );
};

export default Home;