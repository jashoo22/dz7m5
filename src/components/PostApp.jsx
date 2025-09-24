import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PostApp = () => {
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        try {
            const response = await axios.get('https://dummyjson.com/posts');
            setPosts(response.data.posts);
        } catch (err) {
            console.error('Ошибка при получении постов:', err);
            setError('Не удалось загрузить посты.');
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);


    const createPost = async (e) => {
        e.preventDefault();
        if (!title || !body) {
            alert('Пожалуйста, заполните все поля.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post('https://dummyjson.com/posts/add', {
                title,
                body,
            });
            setPosts([...posts, response.data]);
            setTitle('');
            setBody('');
            alert('Пост успешно добавлен!');
        } catch (err) {
            console.error('Ошибка при добавлении поста:', err);
            setError('Не удалось добавить пост.');
        } finally {
            setLoading(false);
        }
    };


    const deletePost = (id) => {
        setPosts(posts.filter(post => post.id !== id));
    };

    return (
        <div>
            <h1>Список постов</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                        <button onClick={() => deletePost(post.id)}>Удалить</button>
                    </li>
                ))}
            </ul>

            <h2>Создать новый пост</h2>
            <form onSubmit={createPost}>
                <div>
                    <label>Заголовок:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Текст поста:</label>
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Отправка...' : 'Отправить'}
                </button>
            </form>
        </div>
    );
};

export default PostApp;
