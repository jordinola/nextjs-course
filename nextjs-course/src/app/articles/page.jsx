import Link from "next/link";


const restRequest = async () => {
    try {
        const request = await fetch('https://fakestoreapi.com/products');
        const data = await request.json();
        await new Promise((resolve) => setTimeout(resolve, 4000));
        return data;
    } catch (e) {
        console.error(e);
    }
};

const Articles = async () => {
    const articles = await restRequest();
    return (        
        <>
            <div>Article page</div>

            <div className="mx-4 my-2 grid grid-cols-3 gap-7">
                {articles.map((article) => {
                    return (
                        <Link href={`/articles/${article.id}`} key={article.id} >

                            <div className="my-4 bg-amber-200 rounded-lg hover:bg-amber-100" key={article.id}>
                                <h2 className="font-bold text0center">{article.title}</h2>
                                <div className="flex p-2">
                                    <p className="text-xs">{article.description}</p>
                                    <img className="opacity-90 rounded-3xl" width={80} height={50} src={article.image} alt={article.title} />
                                </div>
                            </div>
                        </Link>
                    )
                })}

            </div>
        </>
    )
}

export default Articles