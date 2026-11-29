
interface PillProps {
    category: string
    getActionFn: () => void
    getActive: string
}

const Pill = ({ category, getActionFn, getActive }: PillProps) => {
    return (
        <p
            key={category}
            onClick={getActionFn}
            className={`text-gray-500 border rounded-2xl px-3 py-1 capitalize text-sm cursor-pointer ${getActive === category ? 'bg-gray-300 font-semibold' : ''}`}
        >
            {category}
        </p>
    )
}

export default Pill