import axios from "axios";

export function createCommentApi(commentContent, postId) {
    return axios.post('https://linked-posts.routemisr.com/comments', {
        content: commentContent,
        post: postId
    }, {
        headers: { token: localStorage.getItem('token') }
    })

}
export async function deleteCommentApi(commentId) {
    try {
        const { data } = await axios.delete('https://linked-posts.routemisr.com/comments/' + commentId, {
            headers: { token: localStorage.getItem('token') }
        })
        console.log(data);
        return data;
    } catch (err) {
        console.log(err);
    }
}
export async function updateCommentApi(commentId, updatedContent) {
    try {
        const { data } = await axios.put('https://linked-posts.routemisr.com/comments/' + commentId, {
            content: updatedContent
        }, {
            headers: { token: localStorage.getItem('token') }
        })
        console.log(data);
        return data;
    } catch (err) {
        console.log(err);
    }
}