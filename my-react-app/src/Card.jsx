import wildDog from './assets/wildDog.jpg'

function Card(){
    return(
        <div className="card">
            <img className="card-image" alt="wild dog" src={wildDog}></img>
            <h2 className="card-title">Wild Dog</h2>
            <p className="card-text">African Wild Dogs are highly intelligent and sociable animals that gather in packs of generally between 10 and 30 individuals. There is a strict ranking system within the pack, led by the dominant breeding pair. They are the world’s most sociable dogs and do everything as a group, from hunting for and sharing food, to helping sick members and assisting in raising young. African Wild Dogs communicate between one another through touch, movement and sound. Pack members are incredibly close, gathering together before a hunt to nose and lick each other, whilst wagging their tails and making high-pitched noises. African Wild Dogs lead a crepuscular lifestyle meaning that they are most active during dawn and dusk.</p>
        </div>
    );
}
export default Card