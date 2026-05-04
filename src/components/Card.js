import React from 'react'
import { useState, useEffect } from 'react'
import './Card.css'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import moment from 'moment'


const Card = (props) => {

  const [count, setCount] = useState(0)

  useEffect(() => {
    const getCount = async () => {
      const { data } = await supabase
        .from('Posts')
        .select()
        .eq('id', props.id);

      // Set state of posts
      setCount(data[0].likeCount)
    }
    getCount();
  }, [props]);

  return (
    <div className="Card">
      <p className="date">Posted {moment(props.created_at).fromNow()}</p> 
      <Link to={`/card/${props.id}`}>
        <h2 className="title">{props.title}</h2>
      </Link>
      <p className="count">{count} upvotes</p>
    </div>
  );
};

export default Card;