import React from 'react';

export default function UserDatail({ params }: { params: { userId: string } }) {
  
    return <h1>Usuario {params.userId}</h1>;
}
