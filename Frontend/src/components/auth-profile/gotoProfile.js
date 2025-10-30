import { selectUserStatus } from '../../features/counter/userLoginSlice'
import { selectEmail } from '../../features/counter/userEmailSlice'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import ProfilePage from './profile';
import UserLogin from './userLogin';

export default function GotoProfile() {
    const isUserLoggedIn = useSelector(selectUserStatus);
    const Email = useSelector(selectEmail);
    const userState = localStorage.getItem('userLogin');


    return (
        <>
            {/* {!isUserLoggedIn ? ( */}
            { !userState ?(
                <div>
                    <UserLogin/>
                </div>) : (
                <div>
                    <ProfilePage/>
                </div>
            )}
        </>
    )
}