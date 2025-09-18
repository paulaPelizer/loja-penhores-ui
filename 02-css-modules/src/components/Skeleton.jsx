import React from 'react'
import s from './skeleton.module.css'
export default function Skeleton(){
  return (
    <div className={s.skel} role="status" aria-label="Carregando…">
      <div className={s.ph} />
      <div className={s.lines}>
        <div className={s.line} style={{width:'60%'}} />
        <div className={s.line} style={{width:'80%'}} />
        <div className={s.line} style={{width:'40%'}} />
      </div>
    </div>
  )
}
