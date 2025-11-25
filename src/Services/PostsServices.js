import axios from "axios";

export function getAllPostsFromApi() {
    return axios.get('https://linked-posts.routemisr.com/posts', {
        headers: {
            token: localStorage.getItem('token'),
        }, params: {
            sort: '-createdAt'
        }
    })

}
export async function getUserPostsFromApi(userId) {
    try {
        const { data } = await axios.get('https://linked-posts.routemisr.com/users/' + userId + '/posts', {
            headers: {
                token: localStorage.getItem('token'),
            }
        })
        console.log(data);

        return data
    } catch (err) {
        console.log(err);
    }
}
export async function getSinglePostFromApi(postId) {
    try {
        const { data } = await axios.get('https://linked-posts.routemisr.com/posts/' + postId, {
            headers: {
                token: localStorage.getItem('token'),
            }
        })
        return data
    } catch (err) {
        console.log(err);
    }
}
export async function deletePostApi(postId) {
    try {
        const { data } = await axios.delete('https://linked-posts.routemisr.com/posts/' + postId, {
            headers: {
                token: localStorage.getItem('token'),
            }
        })
        console.log(data);
        return data
    } catch (err) {
        console.log(err);
    }
}
export async function createPostApi(formData) {
    try {
        const { data } = await axios.post('https://linked-posts.routemisr.com/posts', formData, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
        return data
    } catch (err) {
        console.log(err);
    }
}
export function getPostCommentsApi(postId) {

    return axios.get('https://linked-posts.routemisr.com/posts/' + postId + '/comments', {
        headers: {
            token: localStorage.getItem('token'),
        }
    })

}
export async function updatePostApi(formData, postId) {
    try {
        const { data } = await axios.put('https://linked-posts.routemisr.com/posts/' + postId, formData, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
        console.log(data);

        return data
    } catch (err) {
        console.log(err);
    }
}