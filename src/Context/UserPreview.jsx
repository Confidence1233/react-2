import { useContext, useEffect } from "react";
import { UserContext } from "./UserContext";

function UserPreview () {
    const { FetchUserData } = useContext (UserContext);

    useEffect (() => {
        FetchUserData ();

    }, []);

    return <div></div>
}

export default UserPreview;