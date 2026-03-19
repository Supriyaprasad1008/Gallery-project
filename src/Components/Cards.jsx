import React from 'react'

const Cards = (props) => {
    return (
        <div>
            <a href={props.elem.url} target='_blank'>
                <div className='h-40 w-56 p-4 rounded-xl font-bold text-xl'>
                    <img className='mt-4 h-full w-full object-cover rounded-xl' src={props.elem.download_url} />
                    <h1>{props.elem.author}</h1>
                </div>
            </a>
        </div>
    )
}

export default Cards
