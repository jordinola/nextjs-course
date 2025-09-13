const getPost = async (id) => {
    const response = await fetch(`http://localhost:3000/api/posts/${id}`);
    const data = await response.json();
    return data;
}

const PostEdit = async ({params}) => {
    const {id} = await params;
    const post = await getPost(id);
    return(
        <div>
            <div className="bg-red-200 p-2 m-2">
                <h2 className="text-xl text-black">{post.title}</h2>
                <p className="text-sm text-black">{post.description}</p>
            </div>
        </div>
    )
}

export default PostEdit