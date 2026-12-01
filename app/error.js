"use client";
export default function Error({error,reset}){return <div className="container empty-state"><h2>Something went wrong</h2><p>{error?.message||"An unexpected error occurred."}</p><button className="btn btn-primary" onClick={()=>reset()}>Try again</button></div>}
