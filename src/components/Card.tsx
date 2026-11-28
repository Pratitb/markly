import { ArrowUpRight, Heart } from "lucide-react"
import type { CardType } from "../utils/types"

interface CardProps {
    data: CardType
}

const Card = ({ data }: CardProps) => {
    return (
        <div className="border border-gray-500 rounded-lg p-3">
            <img src="" alt="" />
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-gray-300 font-semibold">{data.title}</p>
                    <p className="text-gray-500 text-sm">{data.description}</p>
                </div>
                <div className="flex gap-4 items-center">
                    <Heart size={24} className={`text-gray-400 ${data.isFavorite ? 'fill-gray-300' : ''}`} />
                    <ArrowUpRight className="text-gray-500" />
                </div>
            </div>
        </div>
    )
}

export default Card