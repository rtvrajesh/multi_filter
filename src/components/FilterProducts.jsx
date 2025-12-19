import { useState } from "react";

const data = [
  {
    id: "1",
    name: "Prada",
    category: "Bags",
    price: "₹4999",
    img: "https://www.galleriaworldwide.com/cdn/shop/files/1_05fbd983-0d04-46a0-9192-254998f38163.jpg?v=1698226767&width=1920"
  },
  {
    id: "2",
    name: "Gucci",
    category: "Bags",
    price: "₹5499",
    img: "https://media.gucci.com/style/HEXFBFBFB_South_0_160_640x640/1760379333/860845_FAFYU_1155_001_075_0054_Light.jpg"
  },
  // {
  //   id: "3",
  //   name: "Guess",
  //   category: "Bags",
  //   price: "₹7700",
  //   img: "https://media-uk.landmarkshops.in/cdn-cgi/image/h=550,w=550,q=85,fit=cover/lifestyle/1000013152778-1000013152776_01-2100.jpg"
  // },
  {
    id: "4",
    name: "Rolex",
    category: "Watches",
    price: "₹2249",
    img: "https://media.rolex.com/image/upload/q_auto:eco/f_auto/t_v7-grid/c_limit,w_1920/v1/catalogue/2025/upright-bba-with-shadow/m126234-0051.jpg"
  },
  {
    id: "5",
    name: "Timex",
    category: "Watches",
    price: "₹3147",
    img: "https://shop.timexindia.com/cdn/shop/products/tw2v00700.jpg?v=1690228964"
  },
  {
    id: "6",
    name: "Nike",
    category: "Sports",
    price: "₹1495",
    img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/47b7945e-a379-4c24-b9df-98f4eef178e5/NIKE+AIR+MAX+PLUS.png"
  },
  {
    id: "7",
    name: "Adidas",
    category: "Sports",
    price: "₹2160",
    img: "https://images-static.nykaa.com/media/catalog/product/3/7/372a209ADIDA00075295_2.jpg?tr=w-500"
  },
  // {
  //   id: "8",
  //   name: "Fila",
  //   category: "Sports",
  //   price: "₹6999",
  //   img: "https://rukminim2.flixcart.com/image/480/580/xif0q/shoe/n/c/y/-original-imahg2t556xhsxpf.jpeg?q=90"
  // },
  {
    id: "9",
    name: "Ray Ban",
    category: "Sunglasses",
    price: "₹8389",
    img: "https://images-cdn.ubuy.co.in/690c201cbd4ca81ff3011a39-ray-ban-meta-wayfarer-gen-1-with.jpg"
  },
  {
    id: "10",
    name: "Aldo",
    category: "Sunglasses",
    price: "₹2099",
    img: "https://sc04.alicdn.com/kf/H5a9bea3cf85344fbb8432d14b4883a3dP.jpg"
  },
  // {
  //   id: "11",
  //   name: "Polaroid",
  //   category: "Sunglasses",
  //   price: "₹1294",
  //   img: "https://image.the-woggles.com/cache/catalog/products/woggles_new_image_9_12_2022/coy_crisp_polarized_rectangle_sunglasses_base_13_05_2024_400x400.jpg"
  // }
];



function FilterProducts() {
  const [filter, setFilter] = useState("all");

  const handleClick = (category) => {
        setFilter(category);
  }

  const filteredData = filter === "all" ? data : data.filter(item => item.category === filter);

  return (
    <>
        <div className="flex flex-row justify-center items-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-6 mt-10">Multi Filter</h1>
        </div>

        <div>
            <div className="flex justify-center items-center gap-8 py-5">
                <button onClick={() => handleClick("all")} className="bg-blue-500 hover:bg-gray-500 text-white py-2 px-4 rounded-2xl cursor-pointer">All</button>
                <button onClick={() => handleClick("Bags")} className="bg-blue-500 hover:bg-gray-500 text-white py-2 px-4 rounded-2xl cursor-pointer">Bags</button>
                <button onClick={() => handleClick("Watches")} className="bg-blue-500 hover:bg-gray-500 text-white py-2 px-4 rounded-2xl cursor-pointer">Watches</button>
                <button onClick={() => handleClick("Sports")} className="bg-blue-500 hover:bg-gray-500 text-white py-2 px-4 rounded-2xl cursor-pointer">Sports</button>
                <button onClick={() => handleClick("Sunglasses")} className="bg-blue-500 hover:bg-gray-500 text-white py-2 px-4 rounded-2xl cursor-pointer">Sunglasses</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-center place-items-center">
                {
                    filteredData.map((item) => (
                        <div key={item.id} className="mx-12 my-3 py-3 border rounded-lg shadow-lg">
                            <img src={item.img} alt={item.name} className="w-70 h-50 object-cover mb-4 rounded mx-auto"/>
                            <h2 className="text-xl font-bold mb-2 text-center">{item.name}</h2>
                            <p className="mb-2 text-center">{item.price}</p>
                            <p className="text-center">{item.category}</p>
                        </div>
                    ))
                }
            </div>
      </div>
    </>
    
  )
}

export default FilterProducts