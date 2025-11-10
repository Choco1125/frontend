import { useState, useEffect } from 'react';

import { fetchPosts } from './../services/posts'


export function usePosts({ search }) {
    const [posts, setPosts] = useState([]);
    
    useEffect(() => {
        const getPosts = async () => {
            const postsData = await fetchPosts();
            setPosts(postsData);

            if (search) {
                const filteredPosts = postsData.filter(post => post.title.toLowerCase().includes(search.toLowerCase()) || post.content.toLowerCase().includes(search.toLowerCase()));
                setPosts(filteredPosts);
            }
        
        }

        getPosts();
    }, [search]);

    return posts;
}