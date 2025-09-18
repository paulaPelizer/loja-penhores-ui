import React from 'react'
import styled, { keyframes } from 'styled-components'

const shimmer = keyframes` 0%{background-position:-200% 0;} 100%{background-position:200% 0;} `
const Skel = styled.div`
  border:1px solid ${({theme})=>theme.colors.border}; border-radius:${({theme})=>theme.radius};
  overflow:clip; background:${({theme})=>theme.colors.card};
`
const Ph = styled.div`
  aspect-ratio:1/1; width:100%;
  background: linear-gradient(90deg, transparent, color-mix(in oklab, ${({theme})=>theme.colors.fg}, transparent 90%), transparent);
  animation: ${shimmer} 1.2s linear infinite;
`
const Lines = styled.div` padding:12px; `
const Line = styled.div`
  height:12px; margin-bottom:8px; border-radius:6px;
  background: color-mix(in oklab, ${({theme})=>theme.colors.fg}, transparent 90%);
`

export default function Skeleton(){
  return (
    <Skel role="status" aria-label="Carregando…">
      <Ph />
      <Lines>
        <Line style={{width:'60%'}} />
        <Line style={{width:'80%'}} />
        <Line style={{width:'40%'}} />
      </Lines>
    </Skel>
  )
}
