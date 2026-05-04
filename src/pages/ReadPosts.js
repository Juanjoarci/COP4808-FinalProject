import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { supabase } from '../client'
import './ReadPosts.css'

const ReadPosts = ({props, searchTerm}) => {
    const [posts, setPosts] = useState([]);
    const [orderBy, setOrderBy] = useState('newest'); // default order

    const handleOrderChange = async (newOrder) => {
        setOrderBy(newOrder);
        let orderColumn = 'created_at';
        let orderDirection = { ascending: false };
    
        if (newOrder === 'popular') {
            orderColumn = 'likeCount';
            orderDirection = { ascending: false };
        }
    
        const { data } = await supabase
            .from('Posts')
            .select()
            .filter('title', 'ilike', `%${searchTerm}%`)
            .order(orderColumn, orderDirection)
    
        setPosts(data);
    };
    
    useEffect(() => {
        handleOrderChange(orderBy);
    }, [searchTerm, orderBy]);

    useEffect(() => {
        const fetchPosts = async () => {
            const { data } = await supabase
                .from('Posts')
                .select()
                .order('created_at', { ascending: false })

            setPosts(data);
        }
        fetchPosts();
    }, [props]);

    return (
        <div className="containerRead">
            <div className='orderby'>
                <h4>Order by:
                <button onClick={() => handleOrderChange('newest')}>Newest</button>
                <button onClick={() => handleOrderChange('popular')}>Most Popular</button>
                </h4>
            </div>
            {
                posts && posts.length > 0 ?
                    <div className="ReadPosts">
                        {posts.map((post, index) =>
                            <Card id={post.id} title={post.title} created_at={post.created_at} />
                        )}
                    </div>
                    :
                    <div className="center-content">
                        <h4>{"There is no posts yet"}</h4>
                    </div>
            }
        </div>
    )
}

export default ReadPosts;