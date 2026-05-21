function ListOfArticles(props){
    return (
        <>
            <div className="bg-white rounded-md overflow-hidden sm:max-w-[270px]">
                <div className="w-full h-[205px] overflow-hidden"><img src={props.img} className="w-full h-full object-cover" alt="" /></div>
                <div className="flex flex-col gap-2 pt-6 p-8 sm:p-5 sm:pt-6 sm:pb-7">
                    <div className="text-[10px] text-grey600 pb-2">By {props.author}</div>
                    <div className="leading-[1.15] hover:text-green500 cursor-pointer">{props.title}</div>
                    <div className="text-sm text-grey600 leading-[1.15]">{props.desc}</div>
                </div>
            </div>
        </>
    )
}

export default ListOfArticles;