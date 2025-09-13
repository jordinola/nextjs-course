'use client'
import { useRouter } from 'next/navigation';

const Add = () => {
    const router = useRouter();

    const submit = async (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const description = e.target.description.value;

        try {
            const response = await fetch('api/posts', {
                method: 'POST',
                body: JSON.stringify({title, description})
            });
            const data = await response.json();

            router.push('/posts');
        } catch (e) {
            console.error(e);
        }
    }

    return (
        <>
            <h1 className="text-2xl font-bold m-5 text-center">Add New Post</h1>

            <div className="flex justify-center">
                <form className="p-5 bg-red-300 w1/4" onSubmit={submit}>
                    <input id="title" type="text" className="w-full mb-3 bg-white text-black" placeholder="Title" />
                    <textarea id="description" className="w-full bg-white text-black" rows={3} placeholder='Description' />
                    <input type="submit" className="bg-pink-700 text-white rounded p-2 hover:bg-rose-400" value={'Add'} />
                </form>
            </div>
        </>
    )
}

export default Add