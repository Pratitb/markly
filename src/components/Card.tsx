import { ArrowUpRight, Heart } from "lucide-react"
import type { CardType } from "../utils/types"

interface CardProps {
    data: CardType
    getFavFn: () => void
    getArrFn: () => void
}

const Card = ({ data, getFavFn, getArrFn }: CardProps) => {
    return (
        <div className="border border-gray-500 rounded-2xl p-5">
            {/* <img src="" alt="" /> */}
            <div className="flex items-center justify-between gap-6">
                <div>
                    <p className="text-gray-300 font-semibold leading-5 mb-2">{data.title}</p>
                    <p className="text-gray-500 text-sm">{data.description}</p>
                </div>
                <div className="flex gap-4 items-center cursor-pointer">
                    <Heart size={24} onClick={getFavFn} className={`text-gray-400 ${data.isFavorite ? 'fill-gray-300' : ''}`} />
                    <button onClick={getArrFn} className="cursor-pointer">
                        <ArrowUpRight size={28} className="text-gray-500 border border-gray-500 rounded-full p-1" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card