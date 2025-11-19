
function UserGreetings(props){

return(props.isLoggedIn ? <h2>Welcome {props.userName}</h2> :
     <h2>Please Log in to continue</h2> );
}
export default UserGreetings