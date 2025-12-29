import { cardData } from "../../../data/cardData";
import styles from "./Home.module.css";
import Card from "../../components/Card/Card";
import { useParams } from "react-router";

export default function Home({ user }) {
  let urlParams = useParams();
  
  let filteredCard = cardData.filter(card => {
    if (urlParams?.user) return card?.user?.name === urlParams?.user
    if (user) return card?.user?.name === user
    return true
  })


  return (
    <main className={styles["masonry-grid"]}>
      {filteredCard.map((card) => {
                return (
          <div className={styles["masonry-item"]}>
            <Card
              description={card?.description}
              imageUrl={card?.imageUrl}
              avatar={card?.user?.avatar}
              name={card?.user?.name}
              key={card?.id}
            />
          </div>
        );
      })}
    </main>
  );
}
