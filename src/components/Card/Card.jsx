import styles from "./Card.module.css";
import { useNavigate } from "react-router"

export default function Card({ description, imageUrl, avatar, name }) {
  const navigate = useNavigate()

  function handleUserClick() {
    navigate(`/${name}`)
  }
  return (
    <div className={styles["card"]}>
      <img src={imageUrl} alt={description} className={styles["card-image"]} />
      <div className={styles["card-description"]}>{description}</div>
      <div className={styles["user-data"]}>
        <img src={avatar} alt={name} className={styles["user-image"]} onClick={handleUserClick}/>
        <button className={styles["star-btn"]}>
          <i class={`fa fa-star ${styles["star-icon"]}`} aria-hidden="true">
            {" "}
            <span> 1</span>
          </i>
        </button>
      </div>
    </div>
  );
}
