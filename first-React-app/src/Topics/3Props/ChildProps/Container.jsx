import React from 'react'

const Container = ({children}) => {
  console.log(children);

  return (
    <div>
        <h1> Component Page </h1>
        <div>{children}</div>
    </div>
  )
}

export default Container;