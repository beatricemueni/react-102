import React from "react";

const User = ({name}) => {
    return (
        <h2 className="user"><span>Name</span>: {name}</h2>
    );
};

export default User;