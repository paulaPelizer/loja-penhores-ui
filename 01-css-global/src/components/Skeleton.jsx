import React from 'react'
export default function Skeleton(){
  return (
    <div className="skel" role="status" aria-label="Carregando…">
      <div className="ph" />
      <div className="lines">
        <div className="line" style={{width:'60%'}} />
        <div className="line" style={{width:'80%'}} />
        <div className="line" style={{width:'40%'}} />
      </div>
    </div>
  )
}
