import UserForm from "../components/UserForm";
import useUsers from "../hooks/useUsers";

export default function Users(){
    const {addUser , removeUser} = useUsers();
    return (
        <div>
            <h1>User Management</h1>
            <UserForm onSubmit={addUser} />
        </div>
    )
}
// jmeter:to check req count
//authorise:rbac role based access control
//vulnerabilities : version mismatch
// browserrouter provides environment
//fronteend url for navigation
//backend url for api call

//protected routes imple in frontend
//http only cookie
//default loading :useEffect

//partial copy :shallow copy :rest operator
//deep copy :original :spread operatot

//developers.google.com
//o-auth library (simple-auth)

// roter-level 
//built-in        //express.json
//third-part  //database,cors
//application-layer //protect,validate,authorise
//error-handling