import React, { useState } from 'react';
import { supabase } from '../client'
import './CommentForm.css';

const CommentForm = ({ post_id, fetchComments }) => {
    const [comment, setComment] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();

        await supabase
            .from('Comments')
            .insert({ comment: comment, post_id: post_id });

        setComment('');
        fetchComments();
    }

    return (
        <form className='comment' onSubmit={handleSubmit}>
            <input type="text" placeholder="Leave a comment..." value={comment} onChange={e => setComment(e.target.value)} />
            <button type="submit">Submit</button>
        </form>
    );
}

export default CommentForm;