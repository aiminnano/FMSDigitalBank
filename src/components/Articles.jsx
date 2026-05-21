import articlelist from "../articleslist";
import ListOfArticles from "./ListOfArticles";

function CreateArticles(info){
    return(
        <>
            <ListOfArticles
                key={info.id}
                img={info.image}
                author={info.author}
                title={info.title}
                desc={info.description}
            />
        </>
    )
}

function Articles(){
    return (
        <>
            <div className="grid place-items-center bg-gray50 font-publicSans pt-15 pb-15 sm:pt-18 sm:pb-18">
                <div className="flex flex-col items-center gap-5 sm:items-start sm:gap-10 sm:pl-5 sm:pr-5">
                    <h1 className="text-[30px] text-blue950 sm:text-[42px] sm:font-light">Latest Articles</h1>
                    <div className="flex flex-col items-center gap-4 p-6 sm:flex-row sm:items-start sm:p-0 sm:gap-8 ">
                        {articlelist.map(CreateArticles)}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Articles;