import React, { useState } from 'react';
import { supabase } from '../client'
import './CreatePost.css'

const CreatePost = ({ assigned_id }) => {
    
    const [post, setPost] = useState({ title: "", description: "", imageurl: "" })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setPost((prev) => {
            return {
                ...prev,
                [name]: value,
            }
        })
    }

    const createPost = async (event) => {
        event.preventDefault();

        await supabase
            .from('Posts')
            .insert({ title: post.title, description: post.description, imageurl: post.imageurl, assigned_id: assigned_id })
            .select();

        window.location = "/";
    }

    return (
        <div>
            <form className='form-container'>
                <p>Your assigned ID is: {assigned_id}</p>
                <br />
                <input type="text" id="title" name="title" placeholder="Title" onChange={handleChange} /><br />
                <br />
                <textarea rows="5" cols="50" id="description" name="description" placeholder='Content (Optional)' onChange={handleChange}>
                </textarea>
                <br />
                <input type="text" id="imageurl" name="imageurl" placeholder='Image URL (Optional)' onChange={handleChange} /><br />
                <input type="submit" value="Submit" onClick={createPost} />
            </form>
        </div>
    )
}

export default CreatePost