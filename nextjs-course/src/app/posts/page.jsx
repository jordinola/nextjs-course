import Link from "next/link";

const getPosts = async () => {
    const response = await fetch('http://localhost:3000/api/posts');
    const data = await response.json();
    return data;
}

const Posts = async () => {
    const posts = await getPosts();
    return (
        <div>
            <h1>Posts</h1>

            <ul>
                {posts.map(post => (
                    <Link href={`/posts/${post.id}`} key={post.id}>
                        <li key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{post.description}</p>
                        </li>
                    </Link>
                ))}
            </ul>
        </div>
    )
}

export default Posts