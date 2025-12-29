import { createContext, useContext, useState, useRef, useEffect } from "react";
import styles from "./Dropdown.module.css"

const DropdownContext = createContext({
    open: false,
    setOpen: () => {}, 
})

export default function Dropdown({ children }) {
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef()

    // Close the dropdown if clicked outside
    
    useEffect((() => {
        console.log(dropdownRef.current, "whats in this")
    }), [open])
     
    return (
        <DropdownContext.Provider value = {{open, setOpen}}>
            <div className="dropdown" ref={dropdownRef}>
                {children}
            </div>
        </DropdownContext.Provider>
    )
}

// Drodown button child component 
function DropdownButton({ children }) {
    const {open, setOpen} = useContext(DropdownContext)

    function toggleOpen() {
        setOpen(!open)
    }

    return (
        <button onClick={toggleOpen} className={styles["dropdown-btn"]}>
            {children}
            {
                open ? <i class={`fa fa-angle-up  ${styles["padding-left"]}`} aria-hidden="true"></i>: <i class={`fa fa-angle-down ${styles["padding-left"]}`} aria-hidden="true"></i>
            }
        </button>
    )
}

//dropdown content child component
function DropdownContent({ children }) {
    const { open } = useContext(DropdownContext)
    return (
        <div className = {`${open ? styles.show : styles.hide} ${styles.absolute} ${styles.content}`}>
            {children}
        </div>
    )
}

Dropdown.Button = DropdownButton
Dropdown.Content = DropdownContent
