import React from 'react';export default function ProtectedRoute({user,children}){return user?children:<p>Please log in.</p>}
