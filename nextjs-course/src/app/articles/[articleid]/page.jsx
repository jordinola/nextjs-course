import { Suspense } from "react";
import Articles from "../page";

const restRequest = async (id) => {
    try {
        const request = await fetch('https://fakestoreapi.com/products/' + id);
        const data = await request.json();
        
        return data;
    } catch (e) {
        console.error(e);
    }
};

const Article = async ({ params }) => {
    const article = await restRequest(params.articleid);

    return (
        <>
            <div>Article - {params.articleid}</div>

            <div className="flex">
                <div className="mx-5 my-6 p-5 bg-amber-200 rounded-lg hover:bg-amber-100" key={article.id}>
                    <h2 className="font-bold text0center">{article.title}</h2>
                    <div className="flex p-5 gap-7">
                        <p className="text-xs">{article.description}</p>
                        <img className="opacity-90 rounded-3xl" width={80} height={50} src={article.image} alt={article.title} />
                    </div>
                </div>
            </div>

            <Suspense fallback={<div>Loading...</div>}>
                <Articles />
            </Suspense>
        </>
    )
}

export default Article