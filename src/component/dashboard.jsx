import React,{useState,useEffect} from 'react'
import axios from 'axios';

function Dashboard() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [stocks, setStocks] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchdata =  async ()=>{
            try{
                const cat_result = await axios.get("http://localhost/react_shop/api/categories.php");
                setCategories(cat_result.data);
                console.log(cat_result.data);
                const p_result = await axios.get("http://localhost/react_shop/api/products.php");
                setProducts(p_result.data);
                console.log(p_result.data);
                const s_result = await axios.get("http://localhost/react_shop/api/stock.php");
                setStocks (s_result.data);
                console.log(s_result.data);
            }catch(error){
                console.error("Error fetch data",error);
                setError(error.message || "unknow error");
            }finally{
                setLoading(false);
            }
        }
        fetchdata();

    }, []);

    if(loading) return "<div>loading</div>";
    if(error) return "<div>error</div>";

    const excat = [
        {"id": 1,"name":"electronics"},{"id": 2,"name":"book"}
    ]
    const exproduct = [
        {"id": 1,"name":"Wireless Mouse","price": "245.25","cat_id":1}
    ]
    const exstock =[
        {"id":1,"product_id":"1","quantity":"200"}
    ]

    // const cateMap ={};
    // excat.forEach(c => {
    //     cateMap[c.id]=c.name;
    // });
    // const pMap= exproduct.map(p=>(
    //     {
    //         ...p, cat_name: cateMap[p.cat_id] || 'Unknown'
    //     }
    // ))
    // console.log(pMap)

    const cateMap2 ={};
    categories.forEach(c => {
        cateMap2[c.id]=c.name;
    });
    const pMap= products.map(p=>(
        {
            ...p, cat_name: cateMap2[p.id] || 'Unknown'
        }
    ))
    console.log(pMap)

    const stockMap = {};
        stocks.forEach(s => {
        stockMap[s.product_id]=s.quantity;
    });

    const pMap2 = pMap.map(p=>(
        {
            ...p, qty: stockMap[p.id] || 'Unknown'
        }
    ))
    console.log(stockMap)
    
    return (
        <>
            <div>Dashboard</div>
            <h2>Category</h2>
            <table>
                <thead>
                    <tr>
                        <th>Category id</th>
                        <th>Category name</th>
                    </tr>
                    
                </thead>
                <tbody>
                {
                    categories.map(c=>(
                        <tr>
                            <td key={c.id}>{c.id}</td>
                            <td>{c.name}</td>
                        </tr>
                    ))
                    
                }
                </tbody>
            </table>

            <h2>Product</h2>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>Description</th>
                        <th>Category id</th>
                        <th>Price</th>
                        <th>Create date</th>
                    </tr>
                    
                </thead>
                <tbody>
                {
                    products.map(p=>(
                        <tr>
                            <td key={p.id}>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.description}</td>
                            <td>{p.category_id}</td>
                            <td>{p.price}</td>
                            <td>{p.created_at}</td>
                        </tr>
                    ))
                    
                }
                </tbody>
            </table>

            <h2>Stock</h2>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>Product id</th>
                        <th>quantity</th>
                        <th>Update time</th>
                    </tr>
                    
                </thead>
                <tbody>
                {
                    stocks.map(s=>(
                        <tr>
                            <td key={s.id}>{s.id}</td>
                            <td>{s.product_id}</td>
                            <td>{s.quantity}</td>
                            <td>{s.updated_at}</td>
                        </tr>
                    ))
                    
                }
                </tbody>
            </table>

            <h2>Infomation</h2>
            <table>
                <thead>
                    <tr>
                        <th>product id</th>
                        <th>product name</th>
                        <th>price</th>
                        <th>cat_name</th>
                        <th>quantity</th>
                    </tr>
                    
                </thead>
                <tbody>
                {
                    pMap2.map(s=>(
                        <tr>
                            <td key={s.id}>{s.id}</td>
                            <td>{s.name}</td>
                            <td>{s.price}</td>
                            <td>{s.cat_name}</td>
                            <td>{s.qty}</td>
                            
                        </tr>
                    ))
                    
                }
                </tbody>
            </table>
        </>
        
    )
}

export default Dashboard