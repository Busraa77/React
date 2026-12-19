import React from 'react'
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { getAllUsers } from './redux/userSlice';
import './css/UserList.css'
function UserList() {
    const dispatch = useDispatch();

    // Redux Store'dan kullanıcıları alma
    const { users, loading } = useSelector((store) => store.user);

    useEffect(() => {
        dispatch(getAllUsers());
    }, [dispatch]);

    if (loading) {
        return <div>Yükleniyor...</div>;
    }

    return (
        <div className='liste'>
            <h2>Kullanıcı Listesi</h2>

            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}
export default UserList