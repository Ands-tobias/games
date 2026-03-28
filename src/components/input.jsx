export default function Input() {
    return (
        <div className=" w-50 h-8 flex items-center  pl-4 pr-3 bg-black border-gray-800 rounded-md ">
            
            <input type="text" placeholder="BUSCAR GAMES..." className="w-full h-full outline-none text-zinc-50 text-xs" />
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 30 30" fill="#6B7280">
                <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"/>
            </svg>
        </div>
    );
};