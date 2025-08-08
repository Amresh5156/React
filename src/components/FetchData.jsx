import React, { useEffect, useState } from 'react'

function dataFetcher(){
    const [datas, setDatas] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(data => {
            setDatas(data);
            setLoading(false);
        })
    },[])
// it will run only on first render

// cleanup function = jab taske ho jaye to ye chalta hai, as the name indicates
    return (
        <div>
            {loading ? (
                <h1>Loading...</h1>
            ) : (
                <ul>
                    {datas.map(post =>{
                        <li key={post.id}>{post.title}</li>
                    })}
                </ul>
            )}
        </div>
    )
}

export default dataFetcher