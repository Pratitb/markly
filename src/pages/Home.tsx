import Card from "../components/Card"
import { dummyBookmarks } from "../utils/data"

const Home = () => {
    return (
        <div className="flex flex-col gap-4 mb-6">
            {dummyBookmarks.map(db => <Card key={db.id} data={db} />)}
        </div>
    )
}

export default Home