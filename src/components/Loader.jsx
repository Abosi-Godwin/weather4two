const Loader = () => {
    return (
        <div className="h-screjen min-w-screen bg-bhama-blue-50 flex flex-col items-center justify-between py-4 gap-4">
            <div
                className="w-4/5 grid grid-rows-3 grid-cols-1 gap-1 py-4 items-center
            justify-center bg-bahama-blue-100 rounded-md"
            >
                <LoadingDiv
                    style="w-28 h-12 rounded-md bg-bahama-blue-500
                place-self-center animate-pulse"
                />
                <LoadingDiv style="w-48 h-24 rounded-md bg-bahama-blue-400
                animate-pulse place-self-center" />

                <LoadingDiv style="w-64 h-12 rounded-md bg-bahama-blue-300 animate-pulse place-self-center" />
            </div>

            <div className="w-4/5 bg-bahama-blue-100 grid grid-cols-3 gap-2 p-2 rounded-md">
                {Array.from({ length: 6 }, (_, i) => (
                    <LoadingDiv
                        key={i}
                        style="h-28 rounded-md bg-bahama-blue-300 animate-pulse"
                    />
                ))}
            </div>
        </div>
    );
};
export default Loader;

const LoadingDiv = ({ style }) => {
    return <div className={style}></div>;
};
