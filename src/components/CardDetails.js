import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../client';
import { Link } from 'react-router-dom';
import './CardDetails.css';
import moment from 'moment'
import CommentForm from './CommentForm';

const CardDetails = ({assigned_id}) => {
    const { id } = useParams();
    const [posts, setPosts] = useState([]);
    const [count, setCount] = useState(0);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            const { data } = await supabase
                .from('Posts')
                .select('*')
                .eq('id', id)
                .single();

            setPosts(data);
        }

        fetchPosts();
    }, [id]);

    useEffect(() => {
        const getCount = async () => {
            const { data } = await supabase
                .from('Posts')
                .select('likeCount')
                .eq('id', id)
                .single();

            setCount(data.likeCount);
        }

        getCount();
    }, [id]);

    const fetchComments = async () => {
        const { data } = await supabase
            .from('Comments')
            .select('comment')
            .eq('post_id', id);

        setComments(data);
    }

    useEffect(() => {
        fetchComments();
    }, [id]);

    const updateCount = async (event) => {
        event.preventDefault();

        await supabase
            .from('Posts')
            .update({ likeCount: count + 1 })
            .eq('id', id)

        setCount((count) => count + 1);
    }

    const deletePost = async (event) => {
        event.preventDefault();

        await supabase
            .from('Posts')
            .delete()
            .eq('id', id);

        window.location = "/";
    }

    return (
        <div className="card-details">
            <p className="date-details">Posted {moment(posts.created_at).fromNow()}</p>
            <h1>{posts.title}</h1>
            {posts.description && <p>{posts.description}</p>}
            {posts.imageurl && <img src={posts.imageurl} alt="post" />}
            <div className="button-container">
                <button className="likeButton" onClick={updateCount} >👍 {count} upvotes</button>
                <div className="edit-delete-buttons">
                    <Link to={`/edit/${id}`}><button>Edit</button></Link>
                    <button onClick={deletePost}>Delete</button>
                </div>
            </div>
            <div className="comments-section">
                {comments.map((comment, index) => (
                    <li key={index}>{comment.comment}</li>
                ))}
                
            </div>
            <CommentForm post_id={id} fetchComments={fetchComments}/>
        </div>

    );
};

export default CardDetails;