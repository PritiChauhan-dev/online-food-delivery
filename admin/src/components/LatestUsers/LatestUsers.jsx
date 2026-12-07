import "./LatestUsers.css";

const LatestUsers = ({ data }) => {

    return (

        <div className="latest-users">

            <h3>👥 Latest Users</h3>

            {data && data.length > 0 ? (

                data.map((user) => (

                    <div
                        className="user-card"
                        key={user._id}
                    >

                        <div className="avatar">

                            {user.name?.charAt(0).toUpperCase()}

                        </div>

                        <div className="user-info">

                            <h4>{user.name}</h4>

                            <p>{user.email}</p>

                        </div>

                        <span className="join-date">

                            {new Date(user.createdAt).toLocaleDateString()}

                        </span>

                    </div>

                ))

            ) : (

                <p>No Users Found</p>

            )}

        </div>

    );

};

export default LatestUsers;