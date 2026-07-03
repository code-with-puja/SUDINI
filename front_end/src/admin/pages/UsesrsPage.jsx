import { useEffect, useState } from "react";
import axios from "axios";

const Users = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8800/api/admin/users",
                {
                    withCredentials: true,
                }
            );

            console.log("USERS API:", res.data);

            setUsers(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <table className="w-full">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                </tr>
            </thead>

            <tbody>
                {users.map((user) => (
                    <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default Users;