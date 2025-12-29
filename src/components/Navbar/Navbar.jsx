import styles from "./Navbar.module.css"
import { NavLink, Link } from "react-router"
import Dropdown from "./Dropdown/Dropdown"
import AddPicForm from "../Forms/AddPicForm/AddPicForm"
export default function Navbar() {
    return(
        <nav>
            <div className="logo">
                <i className={"fa fa-pied-piper " + styles["pied-piper-logo"]} aria-hidden="true"></i>
            </div>
            <div className={styles["btn-container"]}>
                <NavLink to="/" className={styles["nav-item"]} style={({ isActive }) => ({
                    backgroundColor: isActive ?  'var(--color-secondary)': 'var(--color-primary)',
                })}>
                    All
                </NavLink>
                <NavLink to ="/mypics" className={styles["nav-item"]} style={({ isActive }) => ({
                    backgroundColor: isActive ?  'var(--color-secondary)': 'var(--color-primary)',
                })}>
                    My Pics
                </NavLink>
                <NavLink className={styles["nav-item"]}>
                    <Dropdown>
                        <Dropdown.Button>Add a pic</Dropdown.Button>
                        <Dropdown.Content>
                            <AddPicForm />
                        </Dropdown.Content>
                    </Dropdown>
                </NavLink>
            </div>
            <button className={styles["github-btn"]}>
                <i className="fa fa-github" aria-hidden="true"></i> Login
            </button>
        </nav>
    )
}