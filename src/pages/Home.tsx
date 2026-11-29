import { useState } from "react"
import Card from "../components/Card"
import Pill from "../components/Pill"
import { dummyBookmarks } from "../utils/data"

const Home = () => {
    const categories = [...new Set(dummyBookmarks.map(db => db.category))]
    const finalCategories = ['all', 'favorites', ...categories]

    const [activeCategory, setActiveCategory] = useState('all')

    const handlePillClick = (c: string) => {
        setActiveCategory(c)
    }

    return (
        <>
            <div className="flex mb-6 gap-2 overflow-auto max-w-full">
                {finalCategories.map(c => <Pill key={c} category={c} getActive={activeCategory} getActionFn={() => handlePillClick(c)} />)}
            </div>
            <div className="flex flex-col gap-4 mb-6">
                {dummyBookmarks.map(db => <Card key={db.id} data={db} />)}
            </div>
        </>
    )
}

export default Home