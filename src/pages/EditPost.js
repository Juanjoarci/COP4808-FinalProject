import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../client'
import './EditPost.css'
import { Link } from 'react-router-dom'

const EditPost = ({ assigned_id }) => {

    const { id } = useParams();
    const [post, setPost] = useState({ id: null, title: "", description: "", imageurl: "" });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setPost((prev) => {
            return {
                ...prev,
                [name]: value,
            }
        })
    }
    useEffect(() => {
        const fetchPost = async () => {
            const { data } = await supabase
                .from('Posts')
                .select('*')
                .eq('id', id)
                .single();

            setPost(data);
        }

        fetchPost();
    }, [id]);
    const updatePost = async (event) => {
        event.preventDefault();

        await supabase
            .from('Posts')
            .update({ title: post.title, description: post.description, imageurl: post.imageurl })
            .eq('id', id);

        window.alert('Post updated successfully');
        window.location = `/card/${id}`
    }

    const deletePost = async (event) => {
        event.preventDefault();

        await supabase
            .from('Posts')
            .delete()
            .eq('id', id);

        window.location = "http://localhost:3000/";
    }

    return (
        <div>
            <form className='form-container' onSubmit={updatePost}>
                <p>Your assigned ID is: {assigned_id}</p>
                <Link to={`/card/${id}`}>
                    <button>Cancel</button>
                </Link>
                <br />
                <input type="text" id="title" name="title" placeholder="Title" onChange={handleChange} /><br />
                <br />
                <textarea rows="5" cols="50" id="description" name="description" placeholder='Content (Optional)' onChange={handleChange}>
                </textarea>
                <br />
                <input type="text" id="imageurl" name="imageurl" placeholder='Image URL (Optional)' onChange={handleChange} /><br />
                <input type="submit" value="Update"/>
                <button className='deleteButton' onClick={deletePost}>Delete</button>
            </form>
        </div>
    )
}

export default EditPost