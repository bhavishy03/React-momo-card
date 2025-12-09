import Momo from "./componet/Momo";

function App() {

  const Food = [
  {
    id: 1,
    name: "Veg Steamed Momo",
    price: 120,
    oldPrice: 160,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9tb3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 2,
    name: "Fried Chicken Momo",
    price: 180,
    oldPrice: 220,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1738608084602-f9543952188e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9tb3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 3,
    name: "Tandoori Momo",
    price: 200,
    oldPrice: 260,
    discount: "22% OFF",
    image: "https://images.unsplash.com/photo-1726082788670-c60006875dfd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RnJpZWQlMjBDaGlja2VuJTIwTW9tb3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 4,
    name: "Cheese Corn Momo",
    price: 150,
    oldPrice: 190,
    discount: "18% OFF",
    image: "https://media.istockphoto.com/id/1264339254/photo/momo-jhol-find.webp?a=1&b=1&s=612x612&w=0&k=20&c=EVuKrm9_tRiIlCUHeEsZDoS-EBmzC9azx8FeLAMkxQQ="
  },
  {
    id: 5,
    name: "Paneer Momo",
    price: 170,
    oldPrice: 210,
    discount: "19% OFF",
    image: "https://images.unsplash.com/photo-1694850184798-320a8e10bb5e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fG1vbW98ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 6,
    name: "Chicken Spicy Momo",
    price: 190,
    oldPrice: 240,
    discount: "21% OFF",
    image: "https://media.istockphoto.com/id/1748107051/photo/veg-steamed-momo-nepalese-traditional-dish-momo-stuffed-with-vegetables-and-then-cooked-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=zs9jYhHHgYAkqHFFOxWxCLG5Pn_N_2u6ap5IFoTYr4s="
  },
  {
    id: 7,
    name: "Kurkure Momo",
    price: 220,
    oldPrice: 270,
    discount: "26% OFF",
    image: "https://media.istockphoto.com/id/1347713671/photo/kurkure-momos.webp?a=1&b=1&s=612x612&w=0&k=20&c=kFofkmuNpwM_Z2vHtoRhk6rDPryXxN8sRKuw9ZNAldA="
  },
  {
    id: 8,
    name: "Butter Garlic Momo",
    price: 160,
    oldPrice: 200,
    discount: "20% OFF",
    image: "https://plus.unsplash.com/premium_photo-1661600634073-37f7378d6190?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fG1vbW9zfGVufDB8fDB8fHww"
  },
  {
    id: 9,
    name: "Chocolate Momo",
    price: 140,
    oldPrice: 180,
    discount: "22% OFF",
    image: "https://imgs.search.brave.com/mUoW1yUxh3OlQFGKpLPoDaHYyzjOib0-a5fBzSt9qtA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzRjL2Iz/L2Y4LzRjYjNmODBh/N2JlYjZhYjkwZGQ1/MDY0MTk4YTM5NjNk/LmpwZw"
  },
  {
    id: 10,
    name: "BBQ Chicken Momo",
    price: 210,
    oldPrice: 260,
    discount: "19% OFF",
    image: "https://imgs.search.brave.com/R_QCITSBgc0QT2ApU5fU2sVmIxiq-7g5700z-yaAYyo/rs:fit:860:0:0:0/g:ce/aHR0cDovL2ZpcmFu/Z2lidXJnZXJzLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAx/OS8wMy9TaW1wbHkt/Q2hpY2tlbi1tb21v/LnBuZw"
  }
];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
    {Food.map((item) => (
      <Momo
        key={item.id}
        name={item.name}
        price={item.price}
        oldPrice={item.oldPrice}
        image={item.image}
        discount={item.discount}
      />
    ))}
     
    </div>
  );
}

export default App;
