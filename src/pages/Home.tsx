import { useState } from "react"
import Card from "../components/Card"
import Pill from "../components/Pill"
import { dummyBookmarks } from "../utils/data"
import type { CardType } from "../utils/types"

const Home = () => {
    const [bookmarks, setBookmarks] = useState(dummyBookmarks)
    const [activeCategory, setActiveCategory] = useState('all')
    const [query, setQuery] = useState('')

    const categories = [...new Set(bookmarks.map(db => db.category))]
    const finalCategories = ['all', 'favorites', ...categories]

    const handlePillClick = (c: string) => {
        setActiveCategory(c)
    }

    const filteredCards = bookmarks.filter((b) => {
        const matchesCategory = activeCategory === 'all' ? b : activeCategory === 'favorites' ? b.isFavorite : b.category.toLowerCase() === activeCategory.toLowerCase();
        const matchesQuery = b.title.toLowerCase().includes(query.toLowerCase());

        return matchesCategory && matchesQuery;
    });


    const toggleFavorite = (c: CardType) => {
        setBookmarks(prev => prev.map(p => p.id === c.id ? { ...p, isFavorite: !p.isFavorite } : p))
    }

    const handleArrFn = (c: CardType) => {
        window.open(c.url, '_blank')
    }


    return (
        <>
            <div className="flex mb-6 gap-2 overflow-auto max-w-full">
                {finalCategories.map(c => <Pill key={c} category={c} getActive={activeCategory} getActionFn={() => handlePillClick(c)} />)}
            </div>
            <div className="mb-6">
                <input type="text" name="search" id="search" placeholder="search title..." value={query} onChange={(s) => setQuery(s.target.value)} className="text-gray-300 border border-gray-400 rounded-xl w-full px-3 py-2 focus:outline-none" />
            </div>
            <div className="flex flex-col gap-4 mb-6">
                {filteredCards.map(c => <Card key={c.id} data={c} getFavFn={() => toggleFavorite(c)} getArrFn={() => handleArrFn(c)} />)}
            </div>
        </>
    )
}

export default Home