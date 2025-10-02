import './Card.css'
const Card = ({name, img, title, text}) => {
    return ( 
        <div className="Card w-[70vw] border-1 md:w-[500px] lg:w-[550px]  shrink-0 rounded-[10px] flex md:flex-nowrap flex-wrap  justify-center sm:justify-around  ">
            <div className="user-info w-[200px] sm:w-[250px] text-[12px] sm:text-[16px] text-center shrink-0 px-2 py-2 flex flex-col  ">
                <img className="rounded" src={img} alt="image" />
                <p >{name}</p>
                <p >{title}</p>
            </div>
            <div className="text text-[12px] sm:text-[16px] pl-2 pr-4 py-2">
                <p>
                    {text}
                </p>
            </div>

        </div>
     );
}
 
export default Card;