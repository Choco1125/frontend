export async function fetchPosts() {
    try {
        const response = await fetch('http://localhost:3000/api/posts')
        const data = await response.json()

        return data;
    } catch (error) {
        console.error('Error fetching posts:', error);

        return [];
    }
}