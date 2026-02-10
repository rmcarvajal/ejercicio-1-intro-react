import "./Product.css"

export const Product = ({name, price, desc}) => {
    return(
        <>
        
        <div className="container">
            <h1>{name}</h1>
            <h2>${price}</h2>
            <p>{desc}</p>
            <button>Buy</button>
        </div>
        
        </>
    )
}