import styles from "./AddPicForm.module.css"

export default function AddPicForm() {
    function handleSubmit() {
        console.log("inside handle submit")
    }

    return (
        <form action={handleSubmit} className={styles["add-form"]}>
            <input type="text" placeholder="Pic URL..."/>
            <input type="text" placeholder="Pic Description..." />
            <button type="submit" className={styles["add-btn"]}>Send</button>
        </form>
    )
}